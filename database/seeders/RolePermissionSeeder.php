<?php

namespace Database\Seeders;

use App\Enums\PermissionName;
use App\Enums\RoleName;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

/**
 * Creates the roles and permissions the code relies on. Safe to run again after a deploy.
 */
class RolePermissionSeeder extends Seeder
{
    public function run(): void
    {
        foreach (PermissionName::cases() as $permission) {
            Permission::findOrCreate($permission->value);
        }

        foreach (RoleName::cases() as $role) {
            Role::findOrCreate($role->value);
        }

        Role::findByName(RoleName::Admin->value)->syncPermissions(Permission::all());
    }
}
