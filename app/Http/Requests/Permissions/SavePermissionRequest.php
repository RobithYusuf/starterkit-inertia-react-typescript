<?php

namespace App\Http\Requests\Permissions;

use App\Enums\PermissionName;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Spatie\Permission\Models\Permission;

class SavePermissionRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * The name needs at least two parts: a permission called "update" or "delete" would
     * match the policy ability of the same name and bypass every policy in the app.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'name' => [
                'required',
                'string',
                'max:255',
                'regex:/^[a-z0-9]+(?:[-._:][a-z0-9]+)+$/',
                Rule::unique(Permission::class)->ignore($this->route('permission')),
                Rule::notIn(array_column(PermissionName::cases(), 'value')),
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
            'name.not_in' => 'This name is reserved for a system permission.',
            'name.regex' => 'Use lowercase words joined by a dash, dot, colon or underscore, such as "edit-posts".',
        ];
    }
}
