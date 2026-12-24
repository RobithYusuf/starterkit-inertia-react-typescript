<?php

namespace App\Policies;

use App\Enums\PermissionName;
use App\Models\User;
use Spatie\Permission\Models\Permission;

class PermissionPolicy
{
    public function viewAny(User $actor): bool
    {
        return $actor->can(PermissionName::ViewPermissions);
    }

    public function create(User $actor): bool
    {
        return $actor->can(PermissionName::CreatePermissions);
    }

    public function update(User $actor, Permission $permission): bool
    {
        return ! $this->isUsedByCode($permission) && $actor->can(PermissionName::EditPermissions);
    }

    public function delete(User $actor, Permission $permission): bool
    {
        return ! $this->isUsedByCode($permission) && $actor->can(PermissionName::DeletePermissions);
    }

    /**
     * Renaming or deleting a permission that code checks would lock everyone out.
     */
    private function isUsedByCode(Permission $permission): bool
    {
        return PermissionName::tryFrom($permission->name) !== null;
    }
}
