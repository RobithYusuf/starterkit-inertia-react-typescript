import { toUrl } from '@/lib/utils';
import type { NavItem } from '@/types';
import { usePage } from '@inertiajs/react';

const toPath = (url: string): string =>
    new URL(url, 'http://localhost').pathname;

export function useCurrentUrl() {
    const currentPath = toPath(usePage().url);

    /** Also true on sub-pages: "/users" is active on "/users/1/edit". */
    const isActive = ({ href, activePath }: NavItem): boolean => {
        const path = activePath ?? toPath(toUrl(href));

        return currentPath === path || currentPath.startsWith(`${path}/`);
    };

    return { currentPath, isActive };
}
