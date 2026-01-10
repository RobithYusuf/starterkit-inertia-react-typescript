import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

interface Permission {
    id: number;
    name: string;
}

interface Props {
    permissions: Permission[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Roles', href: '/roles' },
    { title: 'Create', href: '/roles/create' },
];

export default function CreateRole({ permissions }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        permissions: [] as string[],
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post('/roles');
    };

    const togglePermission = (permissionName: string) => {
        setData(
            'permissions',
            data.permissions.includes(permissionName)
                ? data.permissions.filter((p) => p !== permissionName)
                : [...data.permissions, permissionName],
        );
    };

    const selectAll = () => {
        setData('permissions', permissions.map((p) => p.name));
    };

    const deselectAll = () => {
        setData('permissions', []);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Role" />
            <div className="px-4 py-6">
                <Heading title="Create Role" description="Add a new role with permissions" />

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder="e.g. admin, editor, viewer"
                        />
                        <InputError message={errors.name} />
                    </div>

                    <div className="grid gap-2">
                        <div className="flex items-center justify-between">
                            <Label>Permissions</Label>
                            {permissions.length > 0 && (
                                <div className="flex gap-2">
                                    <Button type="button" variant="link" size="sm" className="h-auto p-0" onClick={selectAll}>
                                        Select All
                                    </Button>
                                    <span className="text-muted-foreground">/</span>
                                    <Button type="button" variant="link" size="sm" className="h-auto p-0" onClick={deselectAll}>
                                        Deselect All
                                    </Button>
                                </div>
                            )}
                        </div>
                        {permissions.length > 0 ? (
                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                {permissions.map((permission) => (
                                    <label
                                        key={permission.id}
                                        className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 hover:bg-accent"
                                    >
                                        <Checkbox
                                            id={`permission-${permission.id}`}
                                            checked={data.permissions.includes(permission.name)}
                                            onCheckedChange={() => togglePermission(permission.name)}
                                        />
                                        <span className="text-sm font-medium">{permission.name}</span>
                                    </label>
                                ))}
                            </div>
                        ) : (
                            <p className="text-muted-foreground text-sm">No permissions available. Create permissions first.</p>
                        )}
                        <InputError message={errors.permissions} />
                    </div>

                    <div className="flex gap-3">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Creating...' : 'Create Role'}
                        </Button>
                        <Button type="button" variant="outline" asChild>
                            <Link href="/roles">Cancel</Link>
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
