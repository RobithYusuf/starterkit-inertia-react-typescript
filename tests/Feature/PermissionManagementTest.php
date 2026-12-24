<?php

namespace Tests\Feature;

use App\Enums\PermissionName;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use PHPUnit\Framework\Attributes\TestWith;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class PermissionManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_users_without_permission_cannot_reach_any_action()
    {
        $this->actingAs($this->createUserWith());
        $permission = Permission::create(['name' => 'edit-posts']);

        $this->get(route('permissions.index'))->assertForbidden();
        $this->get(route('permissions.create'))->assertForbidden();
        $this->post(route('permissions.store'), ['name' => 'view-posts'])->assertForbidden();
        $this->get(route('permissions.edit', $permission))->assertForbidden();
        $this->put(route('permissions.update', $permission), ['name' => 'view-posts'])->assertForbidden();
        $this->delete(route('permissions.destroy', $permission))->assertForbidden();
    }

    public function test_admins_can_manage_permissions_and_receive_new_ones()
    {
        $admin = $this->createAdmin();
        $this->actingAs($admin);

        $this->post(route('permissions.store'), ['name' => 'edit-posts'])
            ->assertSessionHasNoErrors()
            ->assertRedirect(route('permissions.index'));
        $this->assertTrue($admin->fresh()->can('edit-posts'));

        $permission = Permission::findByName('edit-posts');
        $this->put(route('permissions.update', $permission), ['name' => 'update-posts'])->assertSessionHasNoErrors();
        $this->assertTrue($admin->fresh()->can('update-posts'));

        $this->get(route('permissions.index', ['search' => 'posts']))
            ->assertInertia(fn (Assert $page) => $page->component('permissions/index')->has('permissions.data', 1));

        $this->from(route('permissions.index'))
            ->delete(route('permissions.destroy', $permission))
            ->assertRedirect(route('permissions.index'));
        $this->assertModelMissing($permission);
    }

    public function test_permissions_used_by_the_code_are_protected()
    {
        $this->actingAs($this->createAdmin());
        $permission = Permission::findByName(PermissionName::ViewUsers->value);

        $this->put(route('permissions.update', $permission), ['name' => 'see-users'])->assertForbidden();
        $this->delete(route('permissions.destroy', $permission))->assertForbidden();
    }

    public function test_permissions_in_use_cannot_be_deleted()
    {
        $this->actingAs($this->createAdmin());
        $permission = Permission::create(['name' => 'edit-posts']);
        Role::create(['name' => 'editor'])->givePermissionTo($permission);

        $this->from(route('permissions.index'))
            ->delete(route('permissions.destroy', $permission))
            ->assertInertiaFlash('toast.type', 'error');

        $this->assertModelExists($permission);
    }

    /**
     * A permission called "delete" would match the "delete" ability of every policy.
     */
    #[TestWith(['delete'])]
    #[TestWith(['viewAny'])]
    #[TestWith(['Edit Posts'])]
    #[TestWith(['a|b'])]
    #[TestWith(['view-users'])]
    public function test_unsafe_names_are_rejected(string $name)
    {
        $this->actingAs($this->createAdmin())
            ->post(route('permissions.store'), ['name' => $name])
            ->assertSessionHasErrors('name');
    }
}
