<?php

namespace App\Console\Commands;

use App\Concerns\PasswordValidationRules;
use App\Concerns\ProfileValidationRules;
use App\Enums\RoleName;
use App\Models\User;
use Database\Seeders\RolePermissionSeeder;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

use function Laravel\Prompts\password;
use function Laravel\Prompts\text;

#[Signature('app:create-admin {--name= : Full name} {--email= : Email address}')]
#[Description('Create a user with the admin role')]
class CreateAdmin extends Command
{
    use PasswordValidationRules, ProfileValidationRules;

    public function handle(): int
    {
        $input = [
            'name' => $this->option('name') ?? text('Name', required: true),
            'email' => $this->normalizeEmail($this->option('email') ?? text('Email address', required: true)),
            // Not an option: it would end up in the shell history.
            'password' => password('Password', required: true),
            'password_confirmation' => password('Confirm password', required: true),
        ];

        $validator = Validator::make($input, [
            ...$this->profileRules(),
            'password' => $this->passwordRules(),
        ]);

        if ($validator->fails()) {
            foreach ($validator->errors()->all() as $message) {
                $this->components->error($message);
            }

            return self::FAILURE;
        }

        DB::transaction(function () use ($validator): void {
            app(RolePermissionSeeder::class)->run();

            $user = new User($validator->validated());
            $user->forceFill(['email_verified_at' => now()])->save();
            $user->assignRole(RoleName::Admin);
        });

        $this->components->info("Admin {$input['email']} created.");

        return self::SUCCESS;
    }
}
