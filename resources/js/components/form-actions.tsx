import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Link, type InertiaLinkProps } from '@inertiajs/react';

export function FormActions({
    label,
    processing,
    cancelHref,
}: {
    label: string;
    processing: boolean;
    cancelHref: NonNullable<InertiaLinkProps['href']>;
}) {
    return (
        <div className="flex gap-3">
            <Button type="submit" disabled={processing}>
                {processing && <Spinner />}
                {label}
            </Button>
            <Button variant="outline" asChild>
                <Link href={cancelHref}>Cancel</Link>
            </Button>
        </div>
    );
}
