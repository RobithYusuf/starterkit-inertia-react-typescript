<?php

namespace App\Policies;

use App\Enums\PermissionName;
use App\Models\User;

class UserPolicy
{
    public function viewAny(User $actor): bool
    {
        return $actor->can(PermissionName::ViewUsers);
    }

    public function create(User $actor): bool
    {
        return $actor->can(PermissionName::CreateUsers);
    }

    public function update(User $actor, User $user): bool
    {
        return $actor->can(PermissionName::EditUsers) && $actor->canManageUser($user);
    }

    /**
     * Users delete their own account from the profile settings, after confirming their password.
     */
    public function delete(User $actor, User $user): bool
    {
        return $actor->isNot($user)
            && $actor->can(PermissionName::DeleteUsers)
            && $actor->canManageUser($user);
    }
}
