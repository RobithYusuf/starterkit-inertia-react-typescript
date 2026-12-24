<?php

namespace Tests\Unit;

use App\Enums\PermissionName;
use PHPUnit\Framework\TestCase;

class PermissionNameTest extends TestCase
{
    public function test_names_can_never_match_a_policy_ability()
    {
        foreach (PermissionName::cases() as $permission) {
            $this->assertMatchesRegularExpression('/^[a-z]+-[a-z-]+$/', $permission->value);
        }
    }
}
