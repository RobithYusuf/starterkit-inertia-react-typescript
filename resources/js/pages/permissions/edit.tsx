import Heading from '@/components/heading';
import { PermissionForm } from '@/components/permission-form';
import { edit, index } from '@/routes/permissions';
import { Head } from '@inertiajs/react';

type Props = {
    permission: { id: number; name: string };
};

export default function EditPermission({ permission }: Props) {
    return (
        <div className="px-4 py-6">
            <Head title={`Edit ${permission.name}`} />
            <Heading
                title="Edit permission"
                description="Code that checks the old name will stop granting access"
            />
            <PermissionForm permission={permission} />
        </div>
    );
}

EditPermission.layout = ({ permission }: Props) => ({
    breadcrumbs: [
        { title: 'Permissions', href: index() },
        { title: permission.name, href: edit(permission.id) },
    ],
});
