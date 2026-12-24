<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RegistrationTest extends TestCase
{
    use RefreshDatabase;

    public function test_registration_screen_can_be_rendered()
    {
        $response = $this->get(route('register'));

        $response->assertStatus(200);
    }

    public function test_new_users_can_register()
    {
        $response = $this->post(route('register.store'), [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        $this->assertAuthenticated();
        $response->assertRedirect(route('dashboard', absolute: false));
    }

    public function test_new_users_receive_the_default_role_without_permissions()
    {
        $this->post(route('register.store'), [
            'name' => 'Test User',
            'email' => 'Test@Example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
            'roles' => ['admin'],
        ]);

        $user = User::query()->where('email', 'test@example.com')->sole();

        $this->assertSame(['user'], $user->roles->pluck('name')->all());
        $this->assertCount(0, $user->getAllPermissions());
        $this->assertFalse($user->hasVerifiedEmail());
    }

    public function test_registration_is_rate_limited()
    {
        for ($attempt = 0; $attempt < 10; $attempt++) {
            $this->post(route('register.store'))->assertSessionHasErrors('name');
        }

        $this->post(route('register.store'))->assertTooManyRequests();
    }
}
