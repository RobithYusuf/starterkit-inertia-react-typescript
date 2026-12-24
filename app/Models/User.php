<?php

namespace App\Models;

use App\Concerns\HasAvatar;
use App\Enums\RoleName;
use Database\Factories\UserFactory;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Attributes\Appends;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Laravel\Fortify\TwoFactorAuthenticatable;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Traits\HasRoles;

/**
 * @property int $id
 * @property string $name
 * @property string $email
 * @property string|null $avatar
 * @property Carbon|null $email_verified_at
 * @property string $password
 * @property string|null $two_factor_secret
 * @property string|null $two_factor_recovery_codes
 * @property Carbon|null $two_factor_confirmed_at
 * @property string|null $remember_token
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['name', 'email', 'password'])]
#[Hidden(['avatar', 'password', 'two_factor_secret', 'two_factor_recovery_codes', 'remember_token'])]
#[Appends(['avatar_url'])]
class User extends Authenticatable implements MustVerifyEmail
{
    /** @use HasFactory<UserFactory> */
    use HasAvatar, HasFactory, HasRoles, Notifiable, TwoFactorAuthenticatable;

    public function isAdmin(): bool
    {
        return $this->hasRole(RoleName::Admin);
    }

    /**
     * Determine if removing this user's admin role would leave nobody in charge.
     */
    public function isLastAdmin(): bool
    {
        return $this->isAdmin()
            && static::role(RoleName::Admin)->whereKeyNot($this->getKey())->doesntExist();
    }

    /**
     * Determine if this user already holds every one of the given permissions.
     *
     * Handing out more access than you hold yourself would be a privilege escalation.
     *
     * @param  Collection<int, string>  $permissions
     */
    public function holdsPermissions(Collection $permissions): bool
    {
        return $this->isAdmin()
            || $permissions->diff($this->getAllPermissions()->pluck('name'))->isEmpty();
    }

    public function canManageUser(User $user): bool
    {
        return $this->isAdmin()
            || (! $user->isAdmin() && $this->holdsPermissions($user->getAllPermissions()->pluck('name')));
    }

    public function canGrantRole(Role $role): bool
    {
        return $this->isAdmin()
            || ($role->name !== RoleName::Admin->value && $this->holdsPermissions($role->permissions->pluck('name')));
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'two_factor_confirmed_at' => 'datetime',
        ];
    }
}
