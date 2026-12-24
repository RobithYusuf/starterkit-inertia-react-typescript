<?php

namespace App\Http\Requests\Users;

use App\Concerns\PasswordValidationRules;
use App\Concerns\ProfileValidationRules;
use App\Enums\RoleName;
use App\Models\User;
use App\Rules\GrantableRole;
use Closure;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Container\Attributes\RouteParameter;
use Illuminate\Foundation\Http\FormRequest;

class UpdateUserRequest extends FormRequest
{
    use PasswordValidationRules, ProfileValidationRules;

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules(#[CurrentUser] User $actor, #[RouteParameter('user')] User $user): array
    {
        return [
            ...$this->profileRules($user),
            ...$this->avatarRules(),
            'password' => $this->passwordRules(required: false),
            'roles' => [
                'present',
                'array',
                function (string $attribute, mixed $value, Closure $fail) use ($user): void {
                    if (! in_array(RoleName::Admin->value, (array) $value, true) && $user->isLastAdmin()) {
                        $fail('The last admin must keep the admin role.');
                    }
                },
            ],
            'roles.*' => ['bail', 'string', 'distinct', new GrantableRole($actor)],
        ];
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'email' => $this->normalizeEmail($this->input('email')),
            // Browsers leave empty arrays out of multipart requests.
            'roles' => $this->input('roles', []),
        ]);
    }
}
