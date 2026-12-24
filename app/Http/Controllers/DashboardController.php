<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class DashboardController extends Controller
{
    private const CHART_MONTHS = 6;

    /**
     * Each block is only sent to users who may open the matching page.
     */
    public function index(#[CurrentUser] User $actor): Response
    {
        $canViewUsers = $actor->can('viewAny', User::class);
        $canViewRoles = $actor->can('viewAny', Role::class);
        $canViewPermissions = $actor->can('viewAny', Permission::class);

        return Inertia::render('dashboard', [
            'stats' => [
                'users' => $canViewUsers ? User::query()->count() : null,
                'roles' => $canViewRoles ? Role::query()->count() : null,
                'permissions' => $canViewPermissions ? Permission::query()->count() : null,
            ],
            'recentUsers' => $canViewUsers ? $this->recentUsers() : null,
            'usersByMonth' => $canViewUsers ? $this->usersByMonth() : null,
            'usersPerRole' => $canViewUsers && $canViewRoles ? $this->usersPerRole() : null,
        ]);
    }

    /**
     * @return Collection<int, array{id: int, name: string, email: string, avatar_url: string|null, created_at: Carbon|null}>
     */
    private function recentUsers(): Collection
    {
        return User::query()
            ->latest()
            ->latest('id')
            ->limit(5)
            ->get()
            ->map(fn (User $user): array => $user->only(['id', 'name', 'email', 'avatar_url', 'created_at']));
    }

    /**
     * Counting month by month works on every database and keeps the months without sign-ups.
     *
     * @return Collection<int, array{name: string, users: int}>
     */
    private function usersByMonth(): Collection
    {
        return collect(range(self::CHART_MONTHS - 1, 0))->map(function (int $monthsAgo): array {
            $month = now()->startOfMonth()->subMonths($monthsAgo);

            return [
                'name' => $month->format('M Y'),
                'users' => User::query()
                    ->where('created_at', '>=', $month)
                    ->where('created_at', '<', $month->addMonth())
                    ->count(),
            ];
        });
    }

    /**
     * @return Collection<int, array{name: string, users: int}>
     */
    private function usersPerRole(): Collection
    {
        return Role::query()
            ->withCount('users')
            ->orderByDesc('users_count')
            ->get()
            ->toBase()
            ->map(fn (Role $role): array => [
                'name' => $role->name,
                'users' => (int) $role->getAttribute('users_count'),
            ]);
    }
}
