<?php

namespace App\Enums;

/**
 * Roles the application code relies on. They cannot be renamed or deleted from the UI.
 */
enum RoleName: string
{
    /** Always holds every permission. */
    case Admin = 'admin';

    /** Assigned to every newly registered user. */
    case User = 'user';
}
