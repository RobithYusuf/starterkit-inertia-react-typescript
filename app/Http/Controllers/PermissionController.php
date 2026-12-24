<?php

namespace App\Http\Controllers;

use App\Enums\RoleName;
use App\Http\Requests\Permissions\SavePermissionRequest;
use App\Http\Requests\SearchRequest;
use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Attributes\Controllers\Authorize;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class PermissionController extends Controller
{
    #[Authorize('viewAny', Permission::class)]
    public function index(SearchRequest $request, #[CurrentUser] User $actor): Response
    {
        $filters = $request->filters();

        $permissions = Permission::query()
            ->withCount('roles')
            ->when($filters['search'], fn (Builder $query, string $search) => $query->whereLike('name', "%{$search}%"))
            ->orderBy('name')
            ->paginate(15)
            ->withQueryString()
            ->through(fn (Permission $permission): array => [
                ...$permission->only(['id', 'name', 'roles_count']),
                'can' => [
                    'update' => $actor->can('update', $permission),
                    'delete' => $actor->can('delete', $permission),
                ],
            ]);

        return Inertia::render('permissions/index', [
            'permissions' => $permissions,
            'filters' => $filters,
        ]);
    }

    #[Authorize('create', Permission::class)]
    public function create(): Response
    {
        return Inertia::render('permissions/create');
    }

    #[Authorize('create', Permission::class)]
    public function store(SavePermissionRequest $request): RedirectResponse
    {
        DB::transaction(function () use ($request): void {
            $permission = Permission::create(['name' => $request->validated('name')]);

            // The admin role always holds every permission.
            Role::findOrCreate(RoleName::Admin->value)->givePermissionTo($permission);
        });

        $this->toast('Permission created.');

        return to_route('permissions.index');
    }

    #[Authorize('update', 'permission')]
    public function edit(Permission $permission): Response
    {
        return Inertia::render('permissions/edit', [
            'permission' => $permission->only(['id', 'name']),
        ]);
    }

    #[Authorize('update', 'permission')]
    public function update(SavePermissionRequest $request, Permission $permission): RedirectResponse
    {
        $permission->update(['name' => $request->validated('name')]);

        $this->toast('Permission updated.');

        return to_route('permissions.index');
    }

    #[Authorize('delete', 'permission')]
    public function destroy(Permission $permission): RedirectResponse
    {
        if ($permission->roles()->where('name', '!=', RoleName::Admin->value)->exists()) {
            $this->toast('This permission is still assigned to roles.', 'error');

            return back();
        }

        $permission->delete();

        $this->toast('Permission deleted.');

        // Back to the list with its filters still applied.
        return back(fallback: route('permissions.index'));
    }
}
