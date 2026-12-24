<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class SeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_seeding_twice_does_not_create_duplicates()
    {
        $this->seed(DatabaseSeeder::class);
        $this->seed(DatabaseSeeder::class);

        $this->assertSame(22, User::query()->count());
        $this->assertTrue(User::query()->firstWhere('email', 'admin@example.com')->isAdmin());
        $this->assertCount(0, Role::findByName('user')->permissions);
    }

    public function test_reseeding_keeps_customised_roles()
    {
        $this->seed(RolePermissionSeeder::class);
        Permission::create(['name' => 'edit-posts']);
        Role::findByName('user')->givePermissionTo('edit-posts');

        $this->seed(RolePermissionSeeder::class);

        $this->assertTrue(Role::findByName('user')->hasPermissionTo('edit-posts'));
        $this->assertTrue(Role::findByName('admin')->hasPermissionTo('edit-posts'));
    }

    public function test_demo_accounts_are_never_created_in_production()
    {
        $this->app['env'] = 'production';

        $this->app->make(DatabaseSeeder::class)->setContainer($this->app)->run();

        $this->assertSame(0, User::query()->count());
        $this->assertSame(2, Role::query()->count());
    }
}
