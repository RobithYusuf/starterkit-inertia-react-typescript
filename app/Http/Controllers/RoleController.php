<?php

namespace App\Http\Controllers;

use App\Enums\RoleName;
use App\Http\Requests\Roles\SaveRoleRequest;
use App\Http\Requests\SearchRequest;
use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Attributes\Controllers\Authorize;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{
    #[Authorize('viewAny', Role::class)]
    public function index(SearchRequest $request, #[CurrentUser] User $actor): Response
    {
        $filters = $request->filters();

        $roles = Role::query()
            ->with('permissions')
            ->withCount('users')
            ->when($filters['search'], fn (Builder $query, string $search) => $query->whereLike('name', "%{$search}%"))
            ->orderBy('name')
            ->paginate(10)
            ->withQueryString()
            ->through(fn (Role $role): array => [
                ...$role->only(['id', 'name', 'users_count']),
                'permissions' => $role->permissions->pluck('name')->sort()->values(),
                'can' => [
                    'update' => $actor->can('update', $role),
                    'delete' => $actor->can('delete', $role),
                ],
            ]);

        return Inertia::render('roles/index', [
            'roles' => $roles,
            'filters' => $filters,
        ]);
    }

    #[Authorize('create', Role::class)]
    public function create(#[CurrentUser] User $actor): Response
    {
        return Inertia::render('roles/create', [
            'permissions' => $this->grantablePermissions($actor),
        ]);
    }

    #[Authorize('create', Role::class)]
    public function store(SaveRoleRequest $request): RedirectResponse
    {
        DB::transaction(function () use ($request): void {
            $role = Role::create(['name' => $request->validated('name')]);
            $role->syncPermissions($request->validated('permissions', []));
        });

        $this->toast('Role created.');

        return to_route('roles.index');
    }

    #[Authorize('update', 'role')]
    public function edit(Role $role, #[CurrentUser] User $actor): Response
    {
        return Inertia::render('roles/edit', [
            'role' => [
                ...$role->only(['id', 'name']),
                'permissions' => $role->permissions->pluck('name'),
                'is_system' => RoleName::tryFrom($role->name) !== null,
            ],
            'permissions' => $this->grantablePermissions($actor),
        ]);
    }

    #[Authorize('update', 'role')]
    public function update(SaveRoleRequest $request, Role $role): RedirectResponse
    {
        DB::transaction(function () use ($request, $role): void {
            $role->update(['name' => $request->validated('name')]);
            $role->syncPermissions($request->validated('permissions', []));
        });

        $this->toast('Role updated.');

        return to_route('roles.index');
    }

    #[Authorize('delete', 'role')]
    public function destroy(Role $role): RedirectResponse
    {
        if ($role->users()->exists()) {
            $this->toast('This role is still assigned to users.', 'error');

            return back();
        }

        $role->delete();

        $this->toast('Role deleted.');

        // Back to the list with its filters still applied.
        return back(fallback: route('roles.index'));
    }

    /**
     * @return Collection<int, string>
     */
    private function grantablePermissions(User $actor): Collection
    {
        return Permission::query()
            ->orderBy('name')
            ->pluck('name')
            ->filter(fn (string $name): bool => $actor->holdsPermissions(collect([$name])))
            ->values();
    }
}
