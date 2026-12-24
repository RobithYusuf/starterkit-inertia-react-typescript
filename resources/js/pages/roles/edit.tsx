import Heading from '@/components/heading';
import { type EditableRole, RoleForm } from '@/components/role-form';
import { edit, index } from '@/routes/roles';
import { Head } from '@inertiajs/react';

type Props = {
    role: EditableRole;
    permissions: string[];
};

export default function EditRole({ role, permissions }: Props) {
    return (
        <div className="px-4 py-6">
            <Head title={`Edit ${role.name}`} />
            <Heading
                title="Edit role"
                description="Changes apply immediately to everyone with this role"
            />
            <RoleForm role={role} permissions={permissions} />
        </div>
    );
}

EditRole.layout = ({ role }: Props) => ({
    breadcrumbs: [
        { title: 'Roles', href: index() },
        { title: role.name, href: edit(role.id) },
    ],
});
