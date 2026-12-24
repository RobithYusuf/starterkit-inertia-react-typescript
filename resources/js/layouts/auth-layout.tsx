// Other designs: '@/layouts/auth/auth-card-layout' and '@/layouts/auth/auth-split-layout'.
import AuthLayoutTemplate from '@/layouts/auth/auth-simple-layout';
import type { PropsWithChildren } from 'react';

export default function AuthLayout({
    children,
    title = '',
    description = '',
}: PropsWithChildren<{ title?: string; description?: string }>) {
    return (
        <AuthLayoutTemplate title={title} description={description}>
            {children}
        </AuthLayoutTemplate>
    );
}
