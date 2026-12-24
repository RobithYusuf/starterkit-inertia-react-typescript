<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Route;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SecurityTest extends TestCase
{
    use RefreshDatabase;

    public function test_responses_have_security_headers()
    {
        foreach ([route('home'), '/does-not-exist'] as $url) {
            $this->get($url)
                ->assertHeader('X-Content-Type-Options', 'nosniff')
                ->assertHeader('X-Frame-Options', 'SAMEORIGIN')
                ->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
                ->assertHeaderMissing('Strict-Transport-Security');
        }
    }

    public function test_hsts_is_only_sent_over_https_in_production()
    {
        $this->app['env'] = 'production';

        $this->get('https://localhost/')->assertHeader('Strict-Transport-Security');
        $this->get('http://localhost/')->assertHeaderMissing('Strict-Transport-Security');
    }

    public function test_errors_render_an_inertia_page()
    {
        $this->get('/does-not-exist')
            ->assertNotFound()
            ->assertInertia(fn (Assert $page) => $page->component('error')->where('status', 404));

        $this->actingAs(User::factory()->create())
            ->get(route('users.index'))
            ->assertForbidden()
            ->assertInertia(fn (Assert $page) => $page->component('error')->where('status', 403));
    }

    public function test_json_requests_keep_json_errors()
    {
        $this->getJson('/does-not-exist')->assertNotFound()->assertJsonStructure(['message']);
    }

    public function test_server_errors_hide_details_outside_debug_mode()
    {
        config(['app.debug' => false]);
        Route::get('/boom', fn () => throw new \RuntimeException('secret detail'));

        $this->get('/boom')
            ->assertServerError()
            ->assertDontSee('secret detail')
            ->assertInertia(fn (Assert $page) => $page->component('error')->where('status', 500));
    }

    public function test_the_appearance_cookie_is_validated()
    {
        $this->withUnencryptedCookie('appearance', 'dark')->get('/')->assertSee('class="dark"', false);
        $this->withUnencryptedCookie('appearance', "';alert(1);//")->get('/')->assertOk()->assertDontSee('alert(1)', false);
    }

    public function test_changing_the_password_signs_out_other_devices()
    {
        $user = User::factory()->create();

        $this->post(route('login.store'), ['email' => $user->email, 'password' => 'password']);
        $this->get(route('dashboard'))->assertOk();

        // Another device changes the password.
        $user->update(['password' => 'new-password']);
        auth()->forgetGuards();

        $this->get(route('dashboard'))->assertRedirect(route('login'));
        $this->assertGuest();
    }

    public function test_shared_props_only_contain_the_needed_user_fields()
    {
        $this->actingAs($this->createAdmin())
            ->get(route('profile.edit'))
            ->assertInertia(fn (Assert $page) => $page
                ->has('auth.user', fn (Assert $user) => $user
                    ->hasAll(['id', 'name', 'email', 'avatar_url', 'email_verified_at']))
                ->has('auth.permissions', 12));
    }
}
