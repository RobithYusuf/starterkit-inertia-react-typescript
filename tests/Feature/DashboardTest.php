<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class DashboardTest extends TestCase
{
    use RefreshDatabase;

    public function test_guests_are_redirected_to_the_login_page()
    {
        $this->get(route('dashboard'))->assertRedirect(route('login'));
    }

    public function test_unverified_users_must_verify_their_email_first()
    {
        $this->actingAs(User::factory()->unverified()->create())
            ->get(route('dashboard'))
            ->assertRedirect(route('verification.notice'));
    }

    public function test_regular_users_do_not_receive_data_about_other_users()
    {
        $this->actingAs(User::factory()->create())
            ->get(route('dashboard'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('dashboard')
                ->where('stats', ['users' => null, 'roles' => null, 'permissions' => null])
                ->where('recentUsers', null)
                ->where('usersByMonth', null)
                ->where('usersPerRole', null));
    }

    public function test_admins_see_statistics_including_months_without_registrations()
    {
        // On the 31st, naive month arithmetic skips shorter months.
        $this->travelTo('2026-03-31 12:00:00');

        $admin = $this->createAdmin();
        User::factory()->create(['created_at' => '2026-02-01 00:00:00']);
        User::factory()->create(['created_at' => '2025-09-30 23:59:59']);

        $this->actingAs($admin)
            ->get(route('dashboard'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('stats.users', 3)
                ->where('stats.roles', 2)
                ->where('stats.permissions', 12)
                ->has('recentUsers', 3)
                ->where('usersByMonth', [
                    ['name' => 'Oct 2025', 'users' => 0],
                    ['name' => 'Nov 2025', 'users' => 0],
                    ['name' => 'Dec 2025', 'users' => 0],
                    ['name' => 'Jan 2026', 'users' => 0],
                    ['name' => 'Feb 2026', 'users' => 1],
                    ['name' => 'Mar 2026', 'users' => 1],
                ])
                ->where('usersPerRole.0', ['name' => 'admin', 'users' => 1]));
    }
}
