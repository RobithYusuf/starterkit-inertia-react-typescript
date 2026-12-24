<?php

namespace Tests;

use App\Enums\PermissionName;
use App\Enums\RoleName;
use App\Models\User;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\TestCase as BaseTestCase;
use Illuminate\Http\UploadedFile;

abstract class TestCase extends BaseTestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        // Tests do not need compiled frontend assets.
        $this->withoutVite();
    }

    /**
     * A real 1x1 PNG. Unlike UploadedFile::fake()->image(), it does not need the GD extension.
     */
    protected function fakeImage(string $name = 'avatar.png'): UploadedFile
    {
        return UploadedFile::fake()->createWithContent($name, (string) base64_decode(
            'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
        ));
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
