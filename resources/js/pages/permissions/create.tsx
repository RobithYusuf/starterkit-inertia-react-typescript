import Heading from '@/components/heading';
import { PermissionForm } from '@/components/permission-form';
import { create, index } from '@/routes/permissions';
import { Head } from '@inertiajs/react';

export default function CreatePermission() {
    return (
        <div className="px-4 py-6">
            <Head title="Create permission" />
            <Heading
                title="Create permission"
                description="It has no effect until your code checks for it"
            />
            <PermissionForm />
        </div>
    );
}

CreatePermission.layout = {
    breadcrumbs: [
        { title: 'Permissions', href: index() },
        { title: 'Create', href: create() },
    ],
};
