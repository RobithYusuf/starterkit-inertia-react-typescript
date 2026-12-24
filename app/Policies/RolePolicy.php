<?php

namespace App\Policies;

use App\Enums\PermissionName;
use App\Enums\RoleName;
use App\Models\User;
use Spatie\Permission\Models\Role;

class RolePolicy
{
    public function viewAny(User $actor): bool
    {
        return $actor->can(PermissionName::ViewRoles);
    }

    public function create(User $actor): bool
    {
        return $actor->can(PermissionName::CreateRoles);
    }

    /**
     * The admin role always holds every permission, so there is nothing to edit.
     */
    public function update(User $actor, Role $role): bool
    {
        return $role->name !== RoleName::Admin->value
            && $actor->can(PermissionName::EditRoles)
            && $actor->canGrantRole($role);
    }

    public function delete(User $actor, Role $role): bool
    {
        return RoleName::tryFrom($role->name) === null
            && $actor->can(PermissionName::DeleteRoles)
            && $actor->canGrantRole($role);
    }
}
