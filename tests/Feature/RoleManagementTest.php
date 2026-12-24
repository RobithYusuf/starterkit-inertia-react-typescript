<?php

namespace Tests\Feature;

use App\Enums\PermissionName;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class RoleManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_users_without_permission_cannot_reach_any_action()
    {
        $this->actingAs($this->createUserWith());
        $role = Role::create(['name' => 'editor']);

        $this->get(route('roles.index'))->assertForbidden();
        $this->get(route('roles.create'))->assertForbidden();
        $this->post(route('roles.store'), ['name' => 'x'])->assertForbidden();
        $this->get(route('roles.edit', $role))->assertForbidden();
        $this->put(route('roles.update', $role), ['name' => 'x'])->assertForbidden();
        $this->delete(route('roles.destroy', $role))->assertForbidden();
    }

    public function test_admins_can_manage_roles()
    {
        $this->actingAs($this->createAdmin());

        $this->post(route('roles.store'), ['name' => 'editor', 'permissions' => ['view-users']])
            ->assertSessionHasNoErrors()
            ->assertRedirect(route('roles.index'));

        $role = Role::findByName('editor');
        $this->assertTrue($role->hasPermissionTo('view-users'));

        $this->put(route('roles.update', $role), ['name' => 'writer', 'permissions' => ['edit-users']])
            ->assertSessionHasNoErrors();
        $role = Role::findByName('writer');
        $this->assertSame(['edit-users'], $role->permissions->pluck('name')->all());

        $this->get(route('roles.index', ['search' => 'writ']))
            ->assertInertia(fn (Assert $page) => $page->component('roles/index')->has('roles.data', 1));

        $this->from(route('roles.index'))
            ->delete(route('roles.destroy', $role))
            ->assertRedirect(route('roles.index'));
        $this->assertModelMissing($role);
    }

    public function test_system_roles_are_protected()
    {
        $this->actingAs($this->createAdmin());
        $admin = Role::findByName('admin');
        $user = Role::findByName('user');

        $this->put(route('roles.update', $admin), ['name' => 'admin', 'permissions' => []])->assertForbidden();
        $this->delete(route('roles.destroy', $admin))->assertForbidden();
        $this->delete(route('roles.destroy', $user))->assertForbidden();
        $this->put(route('roles.update', $user), ['name' => 'member'])->assertSessionHasErrors('name');

        // The permissions of the default role stay editable.
        $this->put(route('roles.update', $user), ['name' => 'user', 'permissions' => ['view-users']])
            ->assertSessionHasNoErrors();
    }

    public function test_roles_in_use_cannot_be_deleted()
    {
        $admin = $this->createAdmin();
        $role = Role::create(['name' => 'editor']);
        User::factory()->create()->assignRole($role);

        $this->actingAs($admin)
            ->from(route('roles.index'))
            ->delete(route('roles.destroy', $role))
            ->assertRedirect(route('roles.index'))
            ->assertInertiaFlash('toast.type', 'error');

        $this->assertModelExists($role);
    }

    public function test_non_admins_can_only_grant_permissions_they_hold()
    {
        $this->actingAs($this->createUserWith(PermissionName::CreateRoles, PermissionName::EditRoles));
        $powerful = Role::create(['name' => 'manager'])->givePermissionTo(PermissionName::DeleteUsers);

        $this->post(route('roles.store'), ['name' => 'evil', 'permissions' => ['delete-users']])
            ->assertSessionHasErrors('permissions.0');
        $this->put(route('roles.update', $powerful), ['name' => 'manager', 'permissions' => []])->assertForbidden();
        $this->post(route('roles.store'), ['name' => 'fine', 'permissions' => ['edit-roles']])
            ->assertSessionHasNoErrors();

        $this->get(route('roles.create'))->assertInertia(fn (Assert $page) => $page
            ->where('permissions', ['create-roles', 'edit-roles']));
    }

    public function test_input_is_validated()
    {
        $this->actingAs($this->createAdmin());

        $this->post(route('roles.store'), ['name' => 'admin'])->assertSessionHasErrors('name');
        $this->post(route('roles.store'), ['name' => 'a|b'])->assertSessionHasErrors('name');
        $this->post(route('roles.store'), ['name' => 'ok', 'permissions' => ['nope']])->assertSessionHasErrors('permissions.0');
        $this->post(route('roles.store'), ['name' => 'ok', 'permissions' => [['x']]])->assertSessionHasErrors('permissions.0');
    }
}
