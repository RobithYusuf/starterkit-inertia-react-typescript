import Heading from '@/components/heading';
import { UserForm } from '@/components/user-form';
import { edit, index } from '@/routes/users';
import type { User } from '@/types';
import { Head } from '@inertiajs/react';

type Props = {
    user: User & { roles: string[] };
    roles: string[];
};

export default function EditUser({ user, roles }: Props) {
    return (
        <div className="px-4 py-6">
            <Head title={`Edit ${user.name}`} />
            <Heading
                title="Edit user"
                description="Update the profile, password and roles"
            />
            <UserForm user={user} roles={roles} />
        </div>
    );
}

EditUser.layout = ({ user }: Props) => ({
    breadcrumbs: [
        { title: 'Users', href: index() },
        { title: user.name, href: edit(user.id) },
    ],
});
