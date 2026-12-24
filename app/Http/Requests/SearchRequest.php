<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

/**
 * Validates the query string of index pages. Extend it to add page-specific filters.
 */
class SearchRequest extends FormRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, list<ValidationRule|string>>
     */
    public function rules(): array
    {
        return [
            'search' => ['nullable', 'string', 'max:100'],
        ];
    }

    /**
     * Get the validated filters, including the ones that are not in use.
     *
     * @return array<string, string|null>
     */
    public function filters(): array
    {
        return [
            ...array_fill_keys(array_keys($this->rules()), null),
            ...$this->validated(),
        ];
    }

    /**
     * Redirect to the unfiltered page: going "back" to an invalid URL would loop forever.
     */
    protected function getRedirectUrl(): string
    {
        return $this->url();
    }
}
