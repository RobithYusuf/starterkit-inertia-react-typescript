<?php

namespace App\Http\Requests\Roles;

use App\Enums\RoleName;
use App\Models\User;
use Closure;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Spatie\Permission\Models\Role;

class SaveRoleRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules(#[CurrentUser] User $actor): array
    {
        /** @var Role|null $role */
        $role = $this->route('role');

        return [
            'name' => [
                'required',
                'string',
                'max:255',
                'regex:/^[\pL\pN][\pL\pN _-]*$/u',
                Rule::unique(Role::class)->ignore($role),
                // Roles used by the code keep their name; other roles cannot take it.
                $role !== null && RoleName::tryFrom($role->name)
                    ? Rule::in([$role->name])
                    : Rule::notIn(array_column(RoleName::cases(), 'value')),
            ],
            'permissions' => ['array'],
            'permissions.*' => [
                'bail',
                'string',
                'distinct',
                Rule::exists('permissions', 'name'),
                function (string $attribute, mixed $value, Closure $fail) use ($actor): void {
                    if (! $actor->holdsPermissions(collect([$value]))) {
                        $fail('You cannot grant a permission you do not have.');
                    }
                },
            ],
        ];
    }

    /**
     * Get the error messages for the defined validation rules.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'name.in' => 'The name of a system role cannot be changed.',
            'name.not_in' => 'This name is reserved for a system role.',
            'name.regex' => 'The name may only contain letters, numbers, spaces, dashes and underscores.',
        ];
    }
}
