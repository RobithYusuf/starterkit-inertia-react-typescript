import { router } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

type Filters = Record<string, string | null>;

/**
 * Keeps the filters of an index page in the query string. Reloads the page shortly
 * after the last change, so typing does not send a request per key press.
 */
export function useFilters<T extends Filters>(url: string, initial: T) {
    const [filters, setFilters] = useState<T>(initial);
    const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

    useEffect(() => () => clearTimeout(timerRef.current), []);

    const updateFilters = (changes: Partial<T>): void => {
        const next = { ...filters, ...changes };

        setFilters(next);
        clearTimeout(timerRef.current);

        timerRef.current = setTimeout(() => {
            router.get(
                url,
                Object.fromEntries(
                    Object.entries(next).filter(([, value]) => value),
                ) as Record<string, string>,
                { preserveState: true, preserveScroll: true, replace: true },
            );
        }, 300);
    };

    return { filters, updateFilters };
}
