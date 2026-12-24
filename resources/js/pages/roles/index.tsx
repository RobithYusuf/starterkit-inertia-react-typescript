import { DeleteDialog } from '@/components/delete-dialog';
import Heading from '@/components/heading';
import { Pagination } from '@/components/pagination';
import { SearchInput } from '@/components/search-input';
import { Badge } from '@/components/ui/badge';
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
import { create, destroy, edit, index } from '@/routes/roles';
import type { Abilities, Paginated } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Pencil, Plus } from 'lucide-react';

type RoleRow = {
    id: number;
    name: string;
    permissions: string[];
    users_count: number;
    can: Abilities;
};

type Props = {
    roles: Paginated<RoleRow>;
    filters: { search: string | null };
};

const VISIBLE_PERMISSIONS = 3;

export default function RolesIndex({ roles, filters: initial }: Props) {
    const { can } = useAuth();
    const { filters, updateFilters } = useFilters(index.url(), initial);

    return (
        <div className="px-4 py-6">
            <Head title="Roles" />
            <Heading
                title="Roles"
                description="Manage roles and their permissions"
            />

            <div className="space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <SearchInput
                        label="Search roles"
                        value={filters.search ?? ''}
                        onChange={(search) => updateFilters({ search })}
                        className="sm:max-w-sm"
                    />
                    {can('create-roles') && (
                        <Button asChild>
                            <Link href={create()}>
                                <Plus />
                                Add role
                            </Link>
                        </Button>
                    )}
                </div>

                <div className="rounded-lg border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Permissions</TableHead>
                                <TableHead className="w-20 text-center">
                                    Users
                                </TableHead>
                                <TableHead className="w-24 text-right">
                                    Actions
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {roles.data.map((role) => (
                                <TableRow key={role.id}>
                                    <TableCell className="font-medium">
                                        {role.name}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-wrap gap-1">
                                            {role.permissions
                                                .slice(0, VISIBLE_PERMISSIONS)
                                                .map((permission) => (
                                                    <Badge
                                                        key={permission}
                                                        variant="outline"
                                                    >
                                                        {permission}
                                                    </Badge>
                                                ))}
                                            {role.permissions.length >
                                                VISIBLE_PERMISSIONS && (
                                                <Badge
                                                    variant="secondary"
                                                    title={role.permissions
                                                        .slice(
                                                            VISIBLE_PERMISSIONS,
                                                        )
                                                        .join(', ')}
                                                >
                                                    +
                                                    {role.permissions.length -
                                                        VISIBLE_PERMISSIONS}{' '}
                                                    more
                                                </Badge>
                                            )}
                                            {role.permissions.length === 0 && (
                                                <span className="text-muted-foreground">
                                                    No permissions
                                                </span>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        {role.users_count}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex justify-end gap-1">
                                            {role.can.update && (
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    asChild
                                                >
                                                    <Link
                                                        href={edit(role.id)}
                                                        aria-label={`Edit ${role.name}`}
                                                    >
                                                        <Pencil />
                                                    </Link>
                                                </Button>
                                            )}
                                            {role.can.delete && (
                                                <DeleteDialog
                                                    form={destroy.form(role.id)}
                                                    name={role.name}
                                                    disabled={
                                                        role.users_count > 0
                                                    }
                                                />
                                            )}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {roles.data.length === 0 && (
                                <TableRow>
                                    <TableCell
                                        colSpan={4}
                                        className="h-24 text-center text-muted-foreground"
                                    >
                                        No roles found
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>

                <Pagination paginator={roles} />
            </div>
        </div>
    );
}

RolesIndex.layout = {
    breadcrumbs: [{ title: 'Roles', href: index() }],
};
