<?php

namespace App\Http\Controllers;

use App\Http\Requests\Users\StoreUserRequest;
use App\Http\Requests\Users\UpdateUserRequest;
use App\Http\Requests\Users\UserIndexRequest;
use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Attributes\Controllers\Authorize;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Role;

class UserController extends Controller
{
    #[Authorize('viewAny', User::class)]
    public function index(UserIndexRequest $request, #[CurrentUser] User $actor): Response
    {
        $filters = $request->filters();

        $users = User::query()
            ->with(['permissions', 'roles.permissions'])
            ->when($filters['search'], fn (Builder $query, string $search) => $query->where(
                fn (Builder $query) => $query
                    ->whereLike('name', "%{$search}%")
                    ->orWhereLike('email', "%{$search}%"),
            ))
            ->when($filters['role'], fn (Builder $query, string $role) => $query->whereRelation('roles', 'name', $role))
            ->when($filters['date_from'], fn (Builder $query, string $date) => $query->whereDate('created_at', '>=', $date))
            ->when($filters['date_to'], fn (Builder $query, string $date) => $query->whereDate('created_at', '<=', $date))
            ->latest()
            ->latest('id')
            ->paginate(10)
            ->withQueryString()
            ->through(fn (User $user): array => [
                ...$user->only(['id', 'name', 'email', 'avatar_url', 'created_at']),
                'roles' => $user->roles->pluck('name'),
                'can' => [
                    'update' => $actor->can('update', $user),
                    'delete' => $actor->can('delete', $user),
                ],
            ]);

        return Inertia::render('users/index', [
            'users' => $users,
            'filters' => $filters,
            'roles' => Role::query()->orderBy('name')->pluck('name'),
        ]);
    }

    #[Authorize('create', User::class)]
    public function create(#[CurrentUser] User $actor): Response
    {
        return Inertia::render('users/create', [
            'roles' => $this->grantableRoles($actor),
        ]);
    }

    #[Authorize('create', User::class)]
    public function store(StoreUserRequest $request): RedirectResponse
    {
        DB::transaction(function () use ($request): void {
            $user = new User($request->safe(['name', 'email', 'password']));

            // Whoever creates the account vouches for the email address.
            $user->forceFill(['email_verified_at' => now()])->save();
            $user->syncRoles($request->validated('roles', []));

            if ($avatar = $request->file('avatar')) {
                $user->updateAvatar($avatar);
            }
        });

        $this->toast('User created.');

        return to_route('users.index');
    }

    #[Authorize('update', 'user')]
    public function edit(User $user, #[CurrentUser] User $actor): Response
    {
        return Inertia::render('users/edit', [
            'user' => [
                ...$user->only(['id', 'name', 'email', 'avatar_url']),
                'roles' => $user->roles->pluck('name'),
            ],
            'roles' => $this->grantableRoles($actor),
        ]);
    }

    #[Authorize('update', 'user')]
    public function update(UpdateUserRequest $request, User $user): RedirectResponse
    {
        DB::transaction(function () use ($request, $user): void {
            $user->fill($request->safe(['name', 'email']));

            if ($request->filled('password')) {
                $user->password = $request->validated('password');
            }

            $user->save();
            $user->syncRoles($request->validated('roles'));

            if ($avatar = $request->file('avatar')) {
                $user->updateAvatar($avatar);
            } elseif ($request->boolean('remove_avatar')) {
                $user->removeAvatar();
            }
        });

        $this->toast('User updated.');

        return to_route('users.index');
    }

    #[Authorize('delete', 'user')]
    public function destroy(User $user): RedirectResponse
    {
        $user->delete();

        $this->toast('User deleted.');

        // Back to the list with its filters still applied.
        return back(fallback: route('users.index'));
    }

    /**
     * @return Collection<int, string>
     */
    private function grantableRoles(User $actor): Collection
    {
        return Role::query()
            ->with('permissions')
            ->orderBy('name')
            ->get()
            ->filter(fn (Role $role): bool => $actor->canGrantRole($role))
            ->pluck('name')
            ->values();
    }
}
