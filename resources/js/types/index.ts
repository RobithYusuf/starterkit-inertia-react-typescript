import type { InertiaLinkProps } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';

type Href = NonNullable<InertiaLinkProps['href']>;

export type User = {
    id: number;
    name: string;
    email: string;
    avatar_url: string | null;
};

export type Auth = {
    /** Null for guests. */
    user: (User & { email_verified_at: string | null }) | null;
    /** Names of every permission the user has, directly or through a role. */
    permissions: string[];
};

export type BreadcrumbItem = {
    title: string;
    href: Href;
};

export type NavItem = {
    title: string;
    href: Href;
    icon?: LucideIcon;
    /** Hide the item from users without this permission. */
    permission?: string;
    /** Path that marks the item as active, when it differs from `href`. */
    activePath?: string;
};

export type NavGroup = {
    title: string;
    items: NavItem[];
};

export type Toast = {
    type: 'success' | 'info' | 'warning' | 'error';
    message: string;
};

/** What the signed-in user may do with a record. */
export type Abilities = {
    update: boolean;
    delete: boolean;
};

/** JSON shape of Laravel's `paginate()`. */
export type Paginated<T> = {
    data: T[];
    links: { url: string | null; label: string; active: boolean }[];
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
};
