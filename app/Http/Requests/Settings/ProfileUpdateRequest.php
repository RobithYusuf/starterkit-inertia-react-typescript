<?php

namespace App\Http\Requests\Settings;

use App\Concerns\ProfileValidationRules;
use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Foundation\Http\FormRequest;

class ProfileUpdateRequest extends FormRequest
{
    use ProfileValidationRules;

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules(#[CurrentUser] User $user): array
    {
        return [
            ...$this->profileRules($user),
            ...$this->avatarRules(),
        ];
    }

    protected function prepareForValidation(): void
    {
        $this->merge(['email' => $this->normalizeEmail($this->input('email'))]);
    }
}
