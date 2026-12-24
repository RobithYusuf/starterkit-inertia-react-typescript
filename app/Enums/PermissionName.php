<?php

namespace App\Enums;

/**
 * Permissions the application code relies on. They cannot be renamed or deleted from the UI.
 *
 * After adding a case, run: php artisan db:seed --class=RolePermissionSeeder
 */
enum PermissionName: string
{
    case ViewUsers = 'view-users';
    case CreateUsers = 'create-users';
    case EditUsers = 'edit-users';
    case DeleteUsers = 'delete-users';

    case ViewRoles = 'view-roles';
    case CreateRoles = 'create-roles';
    case EditRoles = 'edit-roles';
    case DeleteRoles = 'delete-roles';

    case ViewPermissions = 'view-permissions';
    case CreatePermissions = 'create-permissions';
    case EditPermissions = 'edit-permissions';
    case DeletePermissions = 'delete-permissions';
}
