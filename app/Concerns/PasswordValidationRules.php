<?php

namespace App\Concerns;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Validation\Rules\Password;

trait PasswordValidationRules
{
    /**
     * Get the validation rules used to validate new passwords.
     *
     * @return list<ValidationRule|Password|string>
     */
    protected function passwordRules(bool $required = true): array
    {
        return [$required ? 'required' : 'nullable', 'string', Password::default(), 'confirmed'];
    }
}
