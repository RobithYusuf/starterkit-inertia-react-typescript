import { Button } from '@/components/ui/button';
import type { Paginated } from '@/types';
import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';

function PageLink({
    url,
    label,
    active = false,
    children,
}: {
    url: string | null;
    label: string;
    active?: boolean;
    children: ReactNode;
}) {
    if (!url) {
        return (
            <Button variant="outline" size="sm" disabled aria-label={label}>
                {children}
            </Button>
        );
    }

    return (
        <Button variant={active ? 'default' : 'outline'} size="sm" asChild>
            <Link
                href={url}
                preserveState
                preserveScroll
                aria-label={label}
                aria-current={active ? 'page' : undefined}
            >
                {children}
            </Link>
        </Button>
    );
}

/**
 * Page links for the result of Laravel's `paginate()`.
 */
export function Pagination({ paginator }: { paginator: Paginated<unknown> }) {
    // Past the last page (its only row was just deleted), the links lead back.
    if (paginator.last_page <= 1 && paginator.current_page <= 1) {
        return null;
    }

    // The first and last links are "previous" and "next".
    const pages = paginator.links.slice(1, -1);

    return (
        <nav
            aria-label="Pagination"
            className="flex flex-col items-center justify-between gap-3 sm:flex-row"
        >
            <p className="text-sm text-muted-foreground">
                Showing {paginator.from ?? 0}–{paginator.to ?? 0} of{' '}
                {paginator.total}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-1">
                <PageLink
                    url={paginator.links[0].url}
                    label="Go to previous page"
                >
                    <ChevronLeft />
                </PageLink>
                {pages.map((link, index) =>
                    link.url ? (
                        <PageLink
                            key={link.url}
                            url={link.url}
                            label={`Page ${link.label}`}
                            active={link.active}
                        >
                            {link.label}
                        </PageLink>
                    ) : (
                        <span
                            // eslint-disable-next-line @eslint-react/no-array-index-key -- gaps have no other identity
                            key={`gap-${index}`}
                            className="px-2 text-muted-foreground"
                        >
                            …
                        </span>
                    ),
                )}
                <PageLink
                    url={paginator.links[paginator.links.length - 1].url}
                    label="Go to next page"
                >
                    <ChevronRight />
                </PageLink>
            </div>
        </nav>
    );
}
