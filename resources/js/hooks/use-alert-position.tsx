import { useSyncExternalStore } from 'react';

export const ALERT_POSITIONS = [
    'top-right',
    'top-left',
    'top-center',
    'bottom-right',
    'bottom-left',
    'bottom-center',
] as const;

export type AlertPosition = (typeof ALERT_POSITIONS)[number];

const STORAGE_KEY = 'alert_position';
const DEFAULT_POSITION: AlertPosition = 'top-right';

const listeners = new Set<() => void>();

const subscribe = (callback: () => void) => {
    listeners.add(callback);

    return () => listeners.delete(callback);
};

const getStoredPosition = (): AlertPosition => {
    const stored = localStorage.getItem(STORAGE_KEY);

    return (
        ALERT_POSITIONS.find((position) => position === stored) ??
        DEFAULT_POSITION
    );
};

const updatePosition = (position: AlertPosition): void => {
    localStorage.setItem(STORAGE_KEY, position);
    listeners.forEach((listener) => listener());
};

export function useAlertPosition() {
    const position = useSyncExternalStore(
        subscribe,
        getStoredPosition,
        () => DEFAULT_POSITION,
    );

    return { position, updatePosition } as const;
}
