<?php

namespace App\Providers;

use App\Policies\PermissionPolicy;
use App\Policies\RolePolicy;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;
use Inertia\ExceptionResponse;
use Inertia\Inertia;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Symfony\Component\HttpFoundation\Response;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();
        $this->configurePolicies();
        $this->configureErrorPages();
    }

    private function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands($this->app->isProduction());

        Password::defaults(fn (): ?Password => $this->app->isProduction()
            ? Password::min(12)->mixedCase()->letters()->numbers()->symbols()->uncompromised()
            : null);
    }

    /**
     * Policies of package models cannot be discovered automatically.
     */
    private function configurePolicies(): void
    {
        Gate::policy(Role::class, RolePolicy::class);
        Gate::policy(Permission::class, PermissionPolicy::class);
    }

    private function configureErrorPages(): void
    {
        Inertia::handleExceptionsUsing(function (ExceptionResponse $response): Response|ExceptionResponse|null {
            if ($response->request->expectsJson()) {
                return null;
            }

            if ($response->statusCode() === 419) {
                Inertia::flash('toast', ['type' => 'warning', 'message' => 'The page expired. Please try again.']);

                return back();
            }

            // Keep Laravel's detailed error page while debugging.
            $statuses = config('app.debug') ? [403, 404] : [403, 404, 429, 500, 503];

            return in_array($response->statusCode(), $statuses, true)
                ? $response->render('error', ['status' => $response->statusCode()])->withSharedData()
                : null;
        });
    }
}
