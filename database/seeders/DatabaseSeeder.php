<?php

namespace Database\Seeders;

use App\Enums\RoleName;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call(RolePermissionSeeder::class);

        // Demo accounts have a publicly known password: never create them in production.
        if (! app()->isProduction()) {
            $this->seedDemoUsers();
        }
    }

    private function seedDemoUsers(): void
    {
        $this->demoUser('Admin User', 'admin@example.com', RoleName::Admin);
        $this->demoUser('Test User', 'test@example.com', RoleName::User);

        if (User::query()->count() <= 2) {
            User::factory(20)->create()->each(fn (User $user) => $user->assignRole(RoleName::User));
        }
    }

    private function demoUser(string $name, string $email, RoleName $role): void
    {
        $user = User::query()->firstWhere('email', $email)
            ?? User::factory()->create(['name' => $name, 'email' => $email]);

        $user->assignRole($role);
    }
}
