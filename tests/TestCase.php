<?php

namespace Tests;

use App\Enums\PermissionName;
use App\Enums\RoleName;
use App\Models\User;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\TestCase as BaseTestCase;

abstract class TestCase extends BaseTestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        // Tests do not need compiled frontend assets.
        $this->withoutVite();
    }

    protected function createAdmin(): User
    {
        $this->seed(RolePermissionSeeder::class);

        return User::factory()->create()->assignRole(RoleName::Admin);
    }

    protected function createUserWith(PermissionName ...$permissions): User
    {
        $this->seed(RolePermissionSeeder::class);

        return User::factory()->create()->givePermissionTo($permissions);
    }
}
