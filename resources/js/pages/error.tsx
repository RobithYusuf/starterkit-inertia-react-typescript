import AppLogoIcon from '@/components/app-logo-icon';
import { Button } from '@/components/ui/button';
import { home } from '@/routes';
import { Head, Link } from '@inertiajs/react';

const messages: Record<number, { title: string; description: string }> = {
    403: {
        title: 'Access denied',
        description: 'You do not have permission to open this page.',
    },
    404: {
        title: 'Page not found',
        description: 'The page does not exist or has been moved.',
    },
    429: {
        title: 'Too many requests',
        description: 'Please wait a moment and try again.',
    },
    500: {
        title: 'Something went wrong',
        description: 'An unexpected error occurred. Please try again later.',
    },
    503: {
        title: 'Down for maintenance',
        description: 'We will be back shortly.',
    },
};

export default function ErrorPage({ status }: { status: number }) {
    const { title, description } = messages[status] ?? messages[500];

    return (
        <main className="flex min-h-svh flex-col items-center justify-center gap-6 p-6 text-center">
            <Head title={title} />
            <AppLogoIcon className="size-9 fill-current" />
            <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Error {status}</p>
                <h1 className="text-2xl font-semibold tracking-tight">
                    {title}
                </h1>
                <p className="text-muted-foreground">{description}</p>
            </div>
            <Button asChild>
                <Link href={home()}>Go to homepage</Link>
            </Button>
        </main>
    );
}
