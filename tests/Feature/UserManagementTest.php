<?php

namespace Tests\Feature;

use App\Enums\PermissionName;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class UserManagementTest extends TestCase
{
    use RefreshDatabase;

    /**
     * @param  array<string, mixed>  $overrides
     * @return array<string, mixed>
     */
    private function input(array $overrides = []): array
    {
        return [
            'name' => 'Jane Doe',
            'email' => 'jane@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
            'roles' => ['user'],
            ...$overrides,
        ];
    }

    public function test_users_without_permission_cannot_reach_any_action()
    {
        $target = User::factory()->create();
        $this->actingAs($this->createUserWith());

        $this->get(route('users.index'))->assertForbidden();
        $this->get(route('users.create'))->assertForbidden();
        $this->post(route('users.store'), $this->input())->assertForbidden();
        $this->get(route('users.edit', $target))->assertForbidden();
        $this->put(route('users.update', $target), $this->input())->assertForbidden();
        $this->delete(route('users.destroy', $target))->assertForbidden();

        $this->assertModelExists($target);
        $this->assertDatabaseMissing('users', ['email' => 'jane@example.com']);
    }

    public function test_view_permission_does_not_allow_changes()
    {
        $target = User::factory()->create();
        $this->actingAs($this->createUserWith(PermissionName::ViewUsers));

        $this->get(route('users.index'))->assertOk()->assertInertia(fn (Assert $page) => $page
            ->component('users/index')
            ->where('users.data.0.can', ['update' => false, 'delete' => false]));
        $this->delete(route('users.destroy', $target))->assertForbidden();
    }

    public function test_the_list_does_not_expose_sensitive_attributes()
    {
        $this->actingAs($this->createAdmin())
            ->get(route('users.index'))
            ->assertInertia(fn (Assert $page) => $page
                ->has('users.data.0', fn (Assert $user) => $user
                    ->hasAll(['id', 'name', 'email', 'avatar_url', 'created_at', 'roles', 'can'])));
    }

    public function test_search_and_role_filters_are_combined()
    {
        $admin = $this->createAdmin();
        User::factory()->create(['name' => 'Budi Admin', 'email' => 'a@example.com'])->assignRole('admin');
        User::factory()->create(['name' => 'Budi User', 'email' => 'b@example.com'])->assignRole('user');
        User::factory()->create(['name' => 'Someone', 'email' => 'budi@example.com'])->assignRole('user');

        $this->actingAs($admin)
            ->get(route('users.index', ['search' => 'budi', 'role' => 'admin']))
            ->assertInertia(fn (Assert $page) => $page
                ->has('users.data', 1)
                ->where('users.data.0.name', 'Budi Admin')
                ->where('filters.search', 'budi'));
    }

    public function test_date_filters_include_both_days()
    {
        $admin = $this->createAdmin();
        User::factory()->create(['name' => 'First', 'created_at' => '2020-01-01 00:00:00']);
        User::factory()->create(['name' => 'Last', 'created_at' => '2020-01-31 23:59:59']);
        User::factory()->create(['name' => 'Late', 'created_at' => '2020-02-01 00:00:00']);

        $this->actingAs($admin)
            ->get(route('users.index', ['date_from' => '2020-01-01', 'date_to' => '2020-01-31']))
            ->assertInertia(fn (Assert $page) => $page
                ->has('users.data', 2)
                ->where('users.data.0.name', 'Last')
                ->where('users.data.1.name', 'First'));
    }

    public function test_invalid_filters_redirect_to_the_unfiltered_list()
    {
        $this->actingAs($this->createAdmin());

        $this->get('/users?search[]=x')->assertRedirect(route('users.index'));
        $this->get('/users?date_from=yesterday')->assertRedirect(route('users.index'));
    }

    public function test_admins_can_create_users_who_can_log_in_right_away()
    {
        $this->actingAs($this->createAdmin())
            ->post(route('users.store'), $this->input(['email' => 'Jane@Example.com']))
            ->assertSessionHasNoErrors()
            ->assertRedirect(route('users.index'));

        $user = User::query()->where('email', 'jane@example.com')->sole();

        $this->assertTrue($user->hasRole('user'));
        $this->assertTrue($user->hasVerifiedEmail());

        auth()->logout();
        $this->post(route('login.store'), ['email' => 'Jane@Example.com', 'password' => 'password']);
        $this->assertAuthenticatedAs($user);
    }

    public function test_unknown_roles_are_rejected()
    {
        $this->actingAs($this->createAdmin())
            ->post(route('users.store'), $this->input(['roles' => ['nope']]))
            ->assertSessionHasErrors('roles.0');

        $this->post(route('users.store'), $this->input(['roles' => [['x']]]))
            ->assertSessionHasErrors('roles.0');
    }

    public function test_non_admins_cannot_hand_out_more_access_than_they_have()
    {
        $actor = $this->createUserWith(PermissionName::CreateUsers, PermissionName::EditUsers);
        Role::create(['name' => 'manager'])->givePermissionTo(PermissionName::DeleteUsers);
        Role::create(['name' => 'recruiter'])->givePermissionTo(PermissionName::CreateUsers);

        $this->actingAs($actor);

        $this->post(route('users.store'), $this->input(['roles' => ['admin']]))->assertSessionHasErrors('roles.0');
        $this->post(route('users.store'), $this->input(['roles' => ['manager']]))->assertSessionHasErrors('roles.0');
        $this->put(route('users.update', $actor), $this->input(['roles' => ['admin']]))->assertSessionHasErrors('roles.0');
        $this->post(route('users.store'), $this->input(['roles' => ['recruiter']]))->assertSessionHasNoErrors();

        $this->assertFalse($actor->refresh()->isAdmin());

        $this->get(route('users.create'))->assertInertia(fn (Assert $page) => $page
            ->where('roles', ['recruiter', 'user']));
    }

    public function test_non_admins_cannot_manage_admins_or_more_powerful_users()
    {
        $admin = $this->createAdmin();
        $powerful = $this->createUserWith(PermissionName::EditRoles);
        $this->actingAs($this->createUserWith(PermissionName::EditUsers, PermissionName::DeleteUsers));

        foreach ([$admin, $powerful] as $target) {
            $this->put(route('users.update', $target), $this->input())->assertForbidden();
            $this->delete(route('users.destroy', $target))->assertForbidden();
        }
    }

    public function test_updating_without_a_password_keeps_the_current_one()
    {
        $user = User::factory()->create();

        $this->actingAs($this->createAdmin())
            ->put(route('users.update', $user), ['name' => 'New Name', 'email' => 'new@example.com'])
            ->assertSessionHasNoErrors()
            ->assertRedirect(route('users.index'));

        $user->refresh();

        $this->assertSame('New Name', $user->name);
        $this->assertTrue(Hash::check('password', $user->password));
        $this->assertCount(0, $user->roles);
    }

    public function test_the_last_admin_cannot_lose_the_admin_role()
    {
        $admin = $this->createAdmin();
        $input = ['name' => $admin->name, 'email' => $admin->email, 'roles' => ['user']];

        $this->actingAs($admin)->put(route('users.update', $admin), $input)->assertSessionHasErrors('roles');
        $this->assertTrue($admin->refresh()->isAdmin());

        User::factory()->create()->assignRole('admin');

        $this->put(route('users.update', $admin), $input)->assertSessionHasNoErrors();
        $this->assertFalse($admin->refresh()->isAdmin());
    }

    public function test_avatars_can_be_uploaded_replaced_and_removed()
    {
        Storage::fake('public');
        $user = User::factory()->create();
        $input = ['name' => $user->name, 'email' => $user->email];
        $this->actingAs($this->createAdmin());

        $this->put(route('users.update', $user), [...$input, 'avatar' => $this->fakeImage('a.png')])
            ->assertSessionHasNoErrors();
        $first = $user->refresh()->avatar;
        Storage::disk('public')->assertExists($first);
        $this->assertStringEndsWith('/storage/'.$first, $user->avatar_url);

        $this->put(route('users.update', $user), [...$input, 'avatar' => $this->fakeImage('b.png')]);
        $second = $user->refresh()->avatar;
        Storage::disk('public')->assertMissing($first)->assertExists($second);

        $this->put(route('users.update', $user), [...$input, 'remove_avatar' => true]);
        $this->assertNull($user->refresh()->avatar);
        Storage::disk('public')->assertMissing($second);
    }

    public function test_avatars_must_be_images()
    {
        $this->actingAs($this->createAdmin())
            ->post(route('users.store'), $this->input(['avatar' => UploadedFile::fake()->create('x.svg', 1, 'image/svg+xml')]))
            ->assertSessionHasErrors('avatar');
    }

    public function test_deleting_a_user_deletes_the_avatar_too()
    {
        Storage::fake('public');
        $user = User::factory()->create();
        $user->updateAvatar($this->fakeImage('a.png'));

        $this->actingAs($this->createAdmin())
            ->delete(route('users.destroy', $user))
            ->assertRedirect(route('users.index'));

        $this->assertModelMissing($user);
        Storage::disk('public')->assertDirectoryEmpty('avatars');
    }

    public function test_deleting_a_user_keeps_the_filters_of_the_list()
    {
        $filtered = route('users.index', ['search' => 'budi', 'role' => 'user']);

        $this->actingAs($this->createAdmin())
            ->from($filtered)
            ->delete(route('users.destroy', User::factory()->create()))
            ->assertRedirect($filtered);
    }

    public function test_users_cannot_delete_themselves_from_the_list()
    {
        $admin = $this->createAdmin();

        $this->actingAs($admin)->delete(route('users.destroy', $admin))->assertForbidden();
        $this->assertModelExists($admin);
    }
}
