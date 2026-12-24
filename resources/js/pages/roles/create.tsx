import Heading from '@/components/heading';
import { RoleForm } from '@/components/role-form';
import { create, index } from '@/routes/roles';
import { Head } from '@inertiajs/react';

export default function CreateRole({ permissions }: { permissions: string[] }) {
    return (
        <div className="px-4 py-6">
            <Head title="Create role" />
            <Heading
                title="Create role"
                description="Bundle permissions into a role you can assign to users"
            />
            <RoleForm permissions={permissions} />
        </div>
    );
}

CreateRole.layout = {
    breadcrumbs: [
        { title: 'Roles', href: index() },
        { title: 'Create', href: create() },
    ],
};
