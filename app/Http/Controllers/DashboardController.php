<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class DashboardController extends Controller
{
    public function index()
    {
        // User registration per month (last 6 months)
        $usersByMonth = User::select(
            DB::raw('MONTH(created_at) as month'),
            DB::raw('YEAR(created_at) as year'),
            DB::raw('COUNT(*) as count')
        )
            ->where('created_at', '>=', now()->subMonths(6))
            ->groupBy('year', 'month')
            ->orderBy('year')
            ->orderBy('month')
            ->get()
            ->map(fn($item) => [
                'name' => date('M', mktime(0, 0, 0, $item->month, 1)),
                'users' => $item->count,
            ]);

        // Users per role
        $usersPerRole = Role::withCount('users')->get()->map(fn($role) => [
            'name' => ucfirst($role->name),
            'value' => $role->users_count,
        ]);

        return Inertia::render('dashboard', [
            'stats' => [
                'users' => User::count(),
                'roles' => Role::count(),
                'permissions' => Permission::count(),
            ],
            'recentUsers' => User::latest()->take(5)->get(['id', 'name', 'email', 'created_at']),
            'usersByMonth' => $usersByMonth,
            'usersPerRole' => $usersPerRole,
        ]);
    }
}
