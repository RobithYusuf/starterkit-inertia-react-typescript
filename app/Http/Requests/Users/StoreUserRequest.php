<?php

namespace App\Http\Requests\Users;

use App\Concerns\PasswordValidationRules;
use App\Concerns\ProfileValidationRules;
use App\Models\User;
use App\Rules\GrantableRole;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Foundation\Http\FormRequest;

class StoreUserRequest extends FormRequest
{
    use PasswordValidationRules, ProfileValidationRules;

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules(#[CurrentUser] User $actor): array
    {
        return [
            ...$this->profileRules(),
            ...$this->avatarRules(),
            'password' => $this->passwordRules(),
            'roles' => ['array'],
            'roles.*' => ['bail', 'string', 'distinct', new GrantableRole($actor)],
        ];
    }

    protected function prepareForValidation(): void
    {
        $this->merge(['email' => $this->normalizeEmail($this->input('email'))]);
    }
}
