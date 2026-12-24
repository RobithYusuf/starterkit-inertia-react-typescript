import Heading from '@/components/heading';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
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
import { formatDate } from '@/lib/utils';
import { dashboard } from '@/routes';
import { index as permissionsIndex } from '@/routes/permissions';
import { edit as editProfile } from '@/routes/profile';
import { index as rolesIndex } from '@/routes/roles';
import { index as usersIndex } from '@/routes/users';
import type { User } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { KeyRound, Shield, Users } from 'lucide-react';
import {
    Bar,
    BarChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';

type ChartData = { name: string; users: number }[];

/** Everything is null when the user may not open the matching page. */
type Props = {
    stats: {
        users: number | null;
        roles: number | null;
        permissions: number | null;
    };
    recentUsers: (User & { created_at: string })[] | null;
    usersByMonth: ChartData | null;
    usersPerRole: ChartData | null;
};

const axis = {
    fontSize: 12,
    tickLine: false,
    axisLine: false,
    stroke: 'var(--muted-foreground)',
} as const;

const tooltip = {
    cursor: { fill: 'var(--muted)' },
    contentStyle: {
        backgroundColor: 'var(--popover)',
        borderColor: 'var(--border)',
        borderRadius: 'var(--radius)',
        color: 'var(--popover-foreground)',
    },
    itemStyle: { color: 'var(--popover-foreground)' },
};

function ChartCard({
    title,
    description,
    children,
}: {
    title: string;
    description: string;
    children: React.ReactElement;
}) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                    {children}
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}

export default function Dashboard({
    stats,
    recentUsers,
    usersByMonth,
    usersPerRole,
}: Props) {
    const { user } = useAuth();

    const cards = [
        {
            label: 'Users',
            value: stats.users,
            href: usersIndex(),
            icon: Users,
        },
        {
            label: 'Roles',
            value: stats.roles,
            href: rolesIndex(),
            icon: Shield,
        },
        {
            label: 'Permissions',
            value: stats.permissions,
            href: permissionsIndex(),
            icon: KeyRound,
        },
    ].filter((card) => card.value !== null);

    return (
        <div className="px-4 py-6">
            <Head title="Dashboard" />
            <Heading
                title={`Welcome, ${user?.name}`}
                description="Overview of your application"
            />

            <div className="space-y-6">
                {cards.length > 0 ? (
                    <div className="grid gap-3 sm:grid-cols-3">
                        {cards.map((card) => (
                            <Link
                                key={card.label}
                                href={card.href}
                                prefetch
                                className="flex items-center gap-3 rounded-xl border bg-card p-4 shadow-sm transition-colors hover:bg-accent"
                            >
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                                    <card.icon className="size-5" />
                                </div>
                                <div>
                                    <div className="text-2xl leading-none font-bold">
                                        {card.value}
                                    </div>
                                    <div className="text-xs text-muted-foreground">
                                        {card.label}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <Card>
                        <CardHeader>
                            <CardTitle>You are logged in</CardTitle>
                            <CardDescription>
                                This is the place for your own content. In the
                                meantime, you can{' '}
                                <Link
                                    href={editProfile()}
                                    className="text-foreground underline underline-offset-4"
                                >
                                    complete your profile
                                </Link>
                                .
                            </CardDescription>
                        </CardHeader>
                    </Card>
                )}

                {(usersByMonth || usersPerRole) && (
                    <div className="grid gap-4 lg:grid-cols-2">
                        {usersByMonth && (
                            <ChartCard
                                title="Registrations"
                                description="New users per month"
                            >
                                <BarChart data={usersByMonth}>
                                    <XAxis dataKey="name" {...axis} />
                                    <YAxis
                                        allowDecimals={false}
                                        width={32}
                                        {...axis}
                                    />
                                    <Tooltip {...tooltip} />
                                    <Bar
                                        dataKey="users"
                                        name="Users"
                                        fill="var(--chart-1)"
                                        radius={[4, 4, 0, 0]}
                                        maxBarSize={48}
                                    />
                                </BarChart>
                            </ChartCard>
                        )}
                        {usersPerRole && (
                            <ChartCard
                                title="Users by role"
                                description="A user with several roles is counted in each"
                            >
                                <BarChart data={usersPerRole} layout="vertical">
                                    <XAxis
                                        type="number"
                                        allowDecimals={false}
                                        {...axis}
                                    />
                                    <YAxis
                                        type="category"
                                        dataKey="name"
                                        width={96}
                                        {...axis}
                                    />
                                    <Tooltip {...tooltip} />
                                    <Bar
                                        dataKey="users"
                                        name="Users"
                                        fill="var(--chart-2)"
                                        radius={[0, 4, 4, 0]}
                                        maxBarSize={32}
                                    />
                                </BarChart>
                            </ChartCard>
                        )}
                    </div>
                )}

                {recentUsers && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Recent users</CardTitle>
                            <CardDescription>
                                The latest accounts
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead className="hidden sm:table-cell">
                                            Registered
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {recentUsers.map((recent) => (
                                        <TableRow key={recent.id}>
                                            <TableCell className="font-medium">
                                                <div className="flex items-center gap-3">
                                                    <UserAvatar user={recent} />
                                                    {recent.name}
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-muted-foreground">
                                                {recent.email}
                                            </TableCell>
                                            <TableCell className="hidden text-muted-foreground sm:table-cell">
                                                {formatDate(recent.created_at)}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}

Dashboard.layout = {
    breadcrumbs: [{ title: 'Dashboard', href: dashboard() }],
};
