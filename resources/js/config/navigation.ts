import { dashboard } from '@/routes';
import { index as permissions } from '@/routes/permissions';
import { edit as profile } from '@/routes/profile';
import { index as roles } from '@/routes/roles';
import { index as users } from '@/routes/users';
import type { NavGroup } from '@/types';
import { KeyRound, LayoutGrid, Settings, Shield, Users } from 'lucide-react';

/**
 * The main menu, used by both the sidebar and the header layout.
 */
export const navigation: NavGroup[] = [
    {
        title: 'Platform',
        items: [{ title: 'Dashboard', href: dashboard(), icon: LayoutGrid }],
    },
    {
        title: 'Access Control',
        items: [
            {
                title: 'Users',
                href: users(),
                icon: Users,
                permission: 'view-users',
            },
            {
                title: 'Roles',
                href: roles(),
                icon: Shield,
                permission: 'view-roles',
            },
            {
                title: 'Permissions',
                href: permissions(),
                icon: KeyRound,
                permission: 'view-permissions',
            },
        ],
    },
    {
        title: 'System',
        items: [
            {
                title: 'Settings',
                href: profile(),
                icon: Settings,
                activePath: '/settings',
            },
        ],
    },
];
