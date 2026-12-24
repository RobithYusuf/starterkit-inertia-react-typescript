import { usePage } from '@inertiajs/react';

/**
 * The signed-in user and a permission check for showing or hiding parts of the UI.
 * The server still has to authorize every action.
 */
export function useAuth() {
    const { user, permissions } = usePage().props.auth;

    return {
        user,
        can: (permission: string): boolean => permissions.includes(permission),
    };
}
