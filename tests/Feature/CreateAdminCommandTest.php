<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CreateAdminCommandTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_creates_an_admin_in_an_empty_database()
    {
        $this->artisan('app:create-admin', ['--name' => 'Owner', '--email' => 'Owner@Example.com'])
            ->expectsQuestion('Password', 'password')
            ->expectsQuestion('Confirm password', 'password')
            ->assertSuccessful();

        $admin = User::query()->where('email', 'owner@example.com')->sole();

        $this->assertTrue($admin->isAdmin());
        $this->assertTrue($admin->hasVerifiedEmail());
        $this->assertTrue($admin->can('edit-users'));
    }

    public function test_it_rejects_invalid_input()
    {
        $this->artisan('app:create-admin', ['--name' => 'Owner', '--email' => 'nope'])
            ->expectsQuestion('Password', 'password')
            ->expectsQuestion('Confirm password', 'different')
            ->assertFailed();

        $this->assertSame(0, User::query()->count());
    }
}
