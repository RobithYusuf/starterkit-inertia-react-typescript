import { DeleteDialog } from '@/components/delete-dialog';
import Heading from '@/components/heading';
import { Pagination } from '@/components/pagination';
import { SearchInput } from '@/components/search-input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DatePicker } from '@/components/ui/date-picker';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { UserAvatar } from '@/components/user-avatar';
import { useAuth } from '@/hooks/use-auth';
import { useFilters } from '@/hooks/use-filters';
import { formatDate } from '@/lib/utils';
import { create, destroy, edit, index } from '@/routes/users';
import type { Abilities, Paginated, User } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Pencil, Plus } from 'lucide-react';

type UserRow = User & {
    created_at: string;
    roles: string[];
    can: Abilities;
};

type Props = {
    users: Paginated<UserRow>;
    filters: {
        search: string | null;
        role: string | null;
        date_from: string | null;
        date_to: string | null;
    };
    roles: string[];
};

export default function UsersIndex({ users, filters: initial, roles }: Props) {
    const { can } = useAuth();
    const { filters, updateFilters } = useFilters(index.url(), initial);
    const hasFilters = Object.values(filters).some(Boolean);

    return (
        <div className="px-4 py-6">
            <Head title="Users" />
            <Heading title="Users" description="Manage users and their roles" />

            <div className="space-y-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                    <SearchInput
                        label="Search by name or email"
                        value={filters.search ?? ''}
                        onChange={(search) => updateFilters({ search })}
                        className="lg:flex-1"
                    />
                    <div className="grid gap-3 sm:grid-cols-3 lg:flex">
                        <Select
                            value={filters.role ?? 'all'}
                            onValueChange={(role) =>
                                updateFilters({
                                    role: role === 'all' ? null : role,
                                })
                            }
                        >
                            <SelectTrigger
                                className="lg:w-36"
                                aria-label="Role"
                            >
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All roles</SelectItem>
                                {roles.map((role) => (
                                    <SelectItem key={role} value={role}>
                                        {role}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <DatePicker
                            value={filters.date_from}
                            onChange={(date_from) =>
                                updateFilters({ date_from })
                            }
                            placeholder="From date"
                            className="lg:w-40"
                        />
                        <DatePicker
                            value={filters.date_to}
                            onChange={(date_to) => updateFilters({ date_to })}
                            placeholder="To date"
                            className="lg:w-40"
                        />
                    </div>
                    {hasFilters && (
                        <Button
                            variant="ghost"
                            onClick={() =>
                                updateFilters({
                                    search: null,
                                    role: null,
                                    date_from: null,
                                    date_to: null,
                                })
                            }
                        >
                            Clear filters
                        </Button>
                    )}
                    {can('create-users') && (
                        <Button asChild>
                            <Link href={create()}>
                                <Plus />
                                Add user
                            </Link>
                        </Button>
                    )}
                </div>

                <div className="rounded-lg border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Roles</TableHead>
                                <TableHead className="hidden sm:table-cell">
                                    Registered
                                </TableHead>
                                <TableHead className="w-24 text-right">
                                    Actions
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.data.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-3">
                                            <UserAvatar user={user} />
                                            {user.name}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">
                                        {user.email}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-wrap gap-1">
                                            {user.roles.map((role) => (
                                                <Badge
                                                    key={role}
                                                    variant={
                                                        role === 'admin'
                                                            ? 'default'
                                                            : 'secondary'
                                                    }
                                                >
                                                    {role}
                                                </Badge>
                                            ))}
                                            {user.roles.length === 0 && (
                                                <span className="text-muted-foreground">
                                                    No roles
                                                </span>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="hidden text-muted-foreground sm:table-cell">
                                        {formatDate(user.created_at)}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex justify-end gap-1">
                                            {user.can.update && (
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    asChild
                                                >
                                                    <Link
                                                        href={edit(user.id)}
                                                        aria-label={`Edit ${user.name}`}
                                                    >
                                                        <Pencil />
                                                    </Link>
                                                </Button>
                                            )}
                                            {user.can.delete && (
                                                <DeleteDialog
                                                    form={destroy.form(user.id)}
                                                    name={user.name}
                                                />
                                            )}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {users.data.length === 0 && (
                                <TableRow>
                                    <TableCell
                                        colSpan={5}
                                        className="h-24 text-center text-muted-foreground"
                                    >
                                        No users found
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>

                <Pagination paginator={users} />
            </div>
        </div>
    );
}

UsersIndex.layout = {
    breadcrumbs: [{ title: 'Users', href: index() }],
};
