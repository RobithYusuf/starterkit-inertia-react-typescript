import { DeleteDialog } from '@/components/delete-dialog';
import Heading from '@/components/heading';
import { Pagination } from '@/components/pagination';
import { SearchInput } from '@/components/search-input';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { useAuth } from '@/hooks/use-auth';
import { useFilters } from '@/hooks/use-filters';
import { create, destroy, edit, index } from '@/routes/permissions';
import type { Abilities, Paginated } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Pencil, Plus } from 'lucide-react';

type PermissionRow = {
    id: number;
    name: string;
    roles_count: number;
    can: Abilities;
};

type Props = {
    permissions: Paginated<PermissionRow>;
    filters: { search: string | null };
};

export default function PermissionsIndex({
    permissions,
    filters: initial,
}: Props) {
    const { can } = useAuth();
    const { filters, updateFilters } = useFilters(index.url(), initial);

    return (
        <div className="px-4 py-6">
            <Head title="Permissions" />
            <Heading
                title="Permissions"
                description="Permissions used by the app itself cannot be changed"
            />

            <div className="space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <SearchInput
                        label="Search permissions"
                        value={filters.search ?? ''}
                        onChange={(search) => updateFilters({ search })}
                        className="sm:max-w-sm"
                    />
                    {can('create-permissions') && (
                        <Button asChild>
                            <Link href={create()}>
                                <Plus />
                                Add permission
                            </Link>
                        </Button>
                    )}
                </div>

                <div className="rounded-lg border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead className="w-20 text-center">
                                    Roles
                                </TableHead>
                                <TableHead className="w-24 text-right">
                                    Actions
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {permissions.data.map((permission) => (
                                <TableRow key={permission.id}>
                                    <TableCell className="h-13 font-medium">
                                        {permission.name}
                                    </TableCell>
                                    <TableCell className="text-center">
                                        {permission.roles_count}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex justify-end gap-1">
                                            {permission.can.update && (
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    asChild
                                                >
                                                    <Link
                                                        href={edit(
                                                            permission.id,
                                                        )}
                                                        aria-label={`Edit ${permission.name}`}
                                                    >
                                                        <Pencil />
                                                    </Link>
                                                </Button>
                                            )}
                                            {permission.can.delete && (
                                                <DeleteDialog
                                                    form={destroy.form(
                                                        permission.id,
                                                    )}
                                                    name={permission.name}
                                                />
                                            )}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {permissions.data.length === 0 && (
                                <TableRow>
                                    <TableCell
                                        colSpan={3}
                                        className="h-24 text-center text-muted-foreground"
                                    >
                                        No permissions found
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>

                <Pagination paginator={permissions} />
            </div>
        </div>
    );
}

PermissionsIndex.layout = {
    breadcrumbs: [{ title: 'Permissions', href: index() }],
};
