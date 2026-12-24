<?php

namespace App\Concerns;

use App\Models\User;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Unique;

trait ProfileValidationRules
{
    /**
     * Get the validation rules shared by every form that edits a user.
     *
     * @return array<string, list<ValidationRule|Unique|string>>
     */
    protected function profileRules(?User $user = null): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique(User::class)->ignore($user)],
        ];
    }

    /**
     * Get the validation rules for uploading or removing an avatar.
     *
     * @return array<string, list<string>>
     */
    protected function avatarRules(): array
    {
        return [
            'avatar' => ['nullable', 'image', 'mimes:jpg,jpeg,png,gif,webp', 'max:2048', 'dimensions:max_width=4096,max_height=4096'],
            'remove_avatar' => ['nullable', 'boolean'],
        ];
    }

    /**
     * Logins are matched in lowercase, so emails must be stored in lowercase too.
     */
    protected function normalizeEmail(mixed $email): mixed
    {
        return is_string($email) ? Str::lower($email) : $email;
    }
}
