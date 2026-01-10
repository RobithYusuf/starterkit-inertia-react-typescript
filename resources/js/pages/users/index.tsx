import { format } from 'date-fns';
import Heading from '@/components/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DatePicker } from '@/components/ui/date-picker';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type User } from '@/types';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface Role {
    id: number;
    name: string;
}

interface UserWithRoles extends User {
    roles: Role[];
}

interface PaginatedUsers {
    data: UserWithRoles[];
    links: { url: string | null; label: string; active: boolean }[];
    current_page: number;
    last_page: number;
}

interface Props {
    users: PaginatedUsers;
    filters: { search?: string; role?: string; date_from?: string; date_to?: string };
    roles: Role[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Users', href: '/users' },
];

export default function UsersIndex({ users, filters, roles }: Props) {
    const [search, setSearch] = useState(filters.search || '');
    const [role, setRole] = useState(filters.role || '');
    const [dateFrom, setDateFrom] = useState(filters.date_from || '');
    const [dateTo, setDateTo] = useState(filters.date_to || '');
    const { delete: destroy, processing } = useForm({});
    
    const hasActiveFilters = !!(role || dateFrom || dateTo);

    // Track previous filter values to detect actual changes
    const prevFilters = useRef({ search: filters.search || '', role: filters.role || '', dateFrom: filters.date_from || '', dateTo: filters.date_to || '' });

    useEffect(() => {
        const currentFilters = { search, role, dateFrom, dateTo };
        const hasChanged = 
            currentFilters.search !== prevFilters.current.search ||
            currentFilters.role !== prevFilters.current.role ||
            currentFilters.dateFrom !== prevFilters.current.dateFrom ||
            currentFilters.dateTo !== prevFilters.current.dateTo;

        if (!hasChanged) return;

        const timer = setTimeout(() => {
            prevFilters.current = currentFilters;
            router.get('/users', { search, role, date_from: dateFrom, date_to: dateTo }, { preserveState: true, replace: true });
        }, 300);
        return () => clearTimeout(timer);
    }, [search, role, dateFrom, dateTo]);

    const clearFilters = () => {
        setSearch('');
        setRole('');
        setDateFrom('');
        setDateTo('');
    };

    const handleDelete = (user: UserWithRoles) => {
        if (confirm(`Are you sure you want to delete "${user.name}"?`)) {
            destroy(`/users/${user.id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Users" />
            <div className="px-4 py-6">
                <Heading title="Users" description="Manage system users and their roles" />

                <div className="space-y-4">
                    {/* Filters Row */}
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                        <div className="relative flex-1">
                            <Search className="text-muted-foreground absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
                            <Input
                                placeholder="Search..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-9"
                            />
                        </div>
                        <Select value={role || 'all'} onValueChange={(value) => setRole(value === 'all' ? '' : value)}>
                            <SelectTrigger className="w-full sm:w-[140px]">
                                <SelectValue placeholder="All Roles" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Roles</SelectItem>
                                {roles.map((r) => (
                                    <SelectItem key={r.id} value={r.name}>{r.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <DatePicker
                            value={dateFrom}
                            onChange={(date) => setDateFrom(date ? format(date, 'yyyy-MM-dd') : '')}
                            placeholder="From"
                            className="w-full sm:w-[150px]"
                            clearable={false}
                        />
                        <DatePicker
                            value={dateTo}
                            onChange={(date) => setDateTo(date ? format(date, 'yyyy-MM-dd') : '')}
                            placeholder="To"
                            className="w-full sm:w-[150px]"
                            clearable={false}
                        />
                        {hasActiveFilters && (
                            <Button variant="ghost" size="icon" onClick={clearFilters}>
                                <X className="h-4 w-4" />
                            </Button>
                        )}
                        <Button asChild className="w-full sm:w-auto">
                            <Link href="/users/create">
                                <Plus className="mr-2 h-4 w-4" />
                                Add User
                            </Link>
                        </Button>
                    </div>

                    <div className="rounded-lg border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Roles</TableHead>
                                    <TableHead className="hidden sm:table-cell">Registered</TableHead>
                                    <TableHead className="w-[100px] text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {users.data.map((user) => (
                                    <TableRow key={user.id}>
                                        <TableCell className="font-medium">{user.name}</TableCell>
                                        <TableCell className="text-muted-foreground">{user.email}</TableCell>
                                        <TableCell>
                                            <div className="flex flex-wrap gap-1">
                                                {user.roles.map((role) => (
                                                    <Badge
                                                        key={role.id}
                                                        className={
                                                            role.name === 'admin'
                                                                ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                                                                : role.name === 'user'
                                                                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                                                                  : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                                                        }
                                                    >
                                                        {role.name}
                                                    </Badge>
                                                ))}
                                                {user.roles.length === 0 && (
                                                    <span className="text-muted-foreground text-sm italic">No roles</span>
                                                )}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground hidden sm:table-cell">
                                            {new Date(user.created_at).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-1">
                                                <Button variant="ghost" size="icon" asChild>
                                                    <Link href={`/users/${user.id}/edit`}>
                                                        <Pencil className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => handleDelete(user)}
                                                    disabled={processing}
                                                    className="text-destructive hover:text-destructive"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {users.data.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-24 text-center">
                                            <p className="text-muted-foreground">No users found</p>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>

                    {users.last_page > 1 && (
                        <div className="flex items-center justify-center gap-1">
                            {users.links.map((link, i) => (
                                <Button
                                    key={i}
                                    variant={link.active ? 'default' : 'outline'}
                                    size="sm"
                                    disabled={!link.url}
                                    onClick={() => link.url && router.get(link.url, {}, { preserveState: true })}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
