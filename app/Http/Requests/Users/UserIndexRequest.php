<?php

namespace App\Http\Requests\Users;

use App\Http\Requests\SearchRequest;

class UserIndexRequest extends SearchRequest
{
    /**
     * {@inheritDoc}
     */
    public function rules(): array
    {
        return [
            ...parent::rules(),
            'role' => ['nullable', 'string', 'max:255'],
            'date_from' => ['nullable', 'date_format:Y-m-d'],
            'date_to' => ['nullable', 'date_format:Y-m-d'],
        ];
    }
}
