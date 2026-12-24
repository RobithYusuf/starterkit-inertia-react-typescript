import Heading from '@/components/heading';
import { UserForm } from '@/components/user-form';
import { create, index } from '@/routes/users';
import { Head } from '@inertiajs/react';

export default function CreateUser({ roles }: { roles: string[] }) {
    return (
        <div className="px-4 py-6">
            <Head title="Create user" />
            <Heading
                title="Create user"
                description="The user can log in right away, without verifying the email address"
            />
            <UserForm roles={roles} />
        </div>
    );
}

CreateUser.layout = {
    breadcrumbs: [
        { title: 'Users', href: index() },
        { title: 'Create', href: create() },
    ],
};
