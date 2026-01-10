import { useCallback, useSyncExternalStore } from 'react';

export type AlertPosition = 'top-right' | 'top-left' | 'top-center' | 'bottom-right' | 'bottom-left' | 'bottom-center';

const listeners = new Set<() => void>();
let currentPosition: AlertPosition = 'top-right';

const setCookie = (name: string, value: string, days = 365): void => {
    if (typeof document === 'undefined') return;
    const maxAge = days * 24 * 60 * 60;
    document.cookie = `${name}=${value};path=/;max-age=${maxAge};SameSite=Lax`;
};

const getStoredPosition = (): AlertPosition => {
    if (typeof window === 'undefined') return 'top-right';
    return (localStorage.getItem('alert_position') as AlertPosition) || 'top-right';
};

const subscribe = (callback: () => void) => {
    listeners.add(callback);
    return () => listeners.delete(callback);
};

const notify = (): void => listeners.forEach((listener) => listener());

export function initializeAlertPosition(): void {
    if (typeof window === 'undefined') return;

    if (!localStorage.getItem('alert_position')) {
        localStorage.setItem('alert_position', 'top-right');
        setCookie('alert_position', 'top-right');
    }

    currentPosition = getStoredPosition();
}

export function useAlertPosition() {
    const position: AlertPosition = useSyncExternalStore(
        subscribe,
        () => currentPosition,
        () => 'top-right',
    );

    const updatePosition = useCallback((newPosition: AlertPosition): void => {
        currentPosition = newPosition;
        localStorage.setItem('alert_position', newPosition);
        setCookie('alert_position', newPosition);
        notify();
    }, []);

    return { position, updatePosition } as const;
}
