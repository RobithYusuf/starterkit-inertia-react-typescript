<?php

namespace App\Rules;

use App\Models\User;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Spatie\Permission\Models\Role;

/**
 * The role must exist, and must not contain more permissions than the user handing it out holds.
 */
readonly class GrantableRole implements ValidationRule
{
    public function __construct(private User $actor) {}

    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        $role = Role::query()->with('permissions')->firstWhere('name', $value);

        if ($role === null) {
            $fail('The selected role does not exist.');
        } elseif (! $this->actor->canGrantRole($role)) {
            $fail('You cannot assign a role with more access than you have.');
        }
    }
}
