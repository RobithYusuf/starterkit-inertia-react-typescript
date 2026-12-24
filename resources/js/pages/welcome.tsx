import { useAuth } from '@/hooks/use-auth';
import { dashboard, login } from '@/routes';
import { Head, Link } from '@inertiajs/react';
import {
    BarChart3,
    Bell,
    LayoutDashboard,
    Lock,
    Palette,
    Shield,
    Upload,
    Users,
} from 'lucide-react';

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { user } = useAuth();

    const features = [
        {
            icon: LayoutDashboard,
            title: 'Dashboard',
            description:
                'Dashboard dengan statistik, charts, dan overview sistem',
        },
        {
            icon: Users,
            title: 'User Management',
            description: 'CRUD users lengkap dengan avatar upload dan filter',
        },
        {
            icon: Shield,
            title: 'Role Management',
            description: 'Kelola roles dengan Spatie Laravel Permission',
        },
        {
            icon: Lock,
            title: 'Permission Management',
            description: 'Atur permissions untuk setiap role',
        },
        {
            icon: Palette,
            title: 'Dark/Light Mode',
            description: 'Toggle tema dengan transisi smooth',
        },
        {
            icon: Bell,
            title: 'Flash Messages',
            description: 'Notifikasi dengan posisi yang bisa dikonfigurasi',
        },
        {
            icon: BarChart3,
            title: 'Charts',
            description: 'Visualisasi data dengan Recharts',
        },
        {
            icon: Upload,
            title: 'Avatar Upload',
            description: 'Upload dan preview gambar profil',
        },
    ];

    const techStack = [
        { name: 'Laravel 13', color: 'bg-red-500' },
        { name: 'React 19', color: 'bg-cyan-500' },
        { name: 'TypeScript', color: 'bg-blue-600' },
        { name: 'Inertia.js 3', color: 'bg-purple-500' },
        { name: 'Tailwind CSS 4', color: 'bg-teal-500' },
        { name: 'Spatie Permission', color: 'bg-orange-500' },
    ];

    return (
        <>
            <Head title="Laravel React Starterkit" />

            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
                {/* Header */}
                <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/80">
                    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
                        <div className="flex items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                                <LayoutDashboard className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-lg font-bold text-slate-900 dark:text-white">
                                Laravel React Starterkit
                            </span>
                        </div>
                        <nav className="flex items-center gap-3">
                            {user ? (
                                <Link
                                    href={dashboard()}
                                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={login()}
                                        className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                                    >
                                        Log in
                                    </Link>
                                    {canRegister && (
                                        <Link
                                            href="/register"
                                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                                        >
                                            Register
                                        </Link>
                                    )}
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                {/* Hero */}
                <section className="py-20">
                    <div className="mx-auto max-w-6xl px-4 text-center">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 dark:border-blue-800 dark:bg-blue-900/30">
                            <span className="h-2 w-2 rounded-full bg-green-500"></span>
                            <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                                Production Ready
                            </span>
                        </div>
                        <h1 className="mb-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
                            Laravel + React
                            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                TypeScript Starterkit
                            </span>
                        </h1>
                        <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
                            Starterkit lengkap dengan Dashboard, User
                            Management, Role &amp; Permission menggunakan
                            Spatie, Dark Mode, dan fitur-fitur modern lainnya.
                        </p>
                        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <Link
                                href={login()}
                                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
                            >
                                <LayoutDashboard className="h-4 w-4" />
                                Lihat Demo
                            </Link>
                            <a
                                href="https://github.com/RobithYusuf/starterkit-inertia-react-typescript"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                            >
                                <svg
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                Source Code
                            </a>
                        </div>
                    </div>
                </section>

                {/* Tech Stack */}
                <section className="border-y border-slate-200 bg-white py-8 dark:border-slate-700 dark:bg-slate-800/50">
                    <div className="mx-auto max-w-6xl px-4">
                        <div className="flex flex-wrap items-center justify-center gap-3">
                            {techStack.map((tech) => (
                                <span
                                    key={tech.name}
                                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-300"
                                >
                                    <span
                                        className={`h-2 w-2 rounded-full ${tech.color}`}
                                    ></span>
                                    {tech.name}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section className="py-20">
                    <div className="mx-auto max-w-6xl px-4">
                        <div className="mb-12 text-center">
                            <h2 className="mb-4 text-3xl font-bold text-slate-900 dark:text-white">
                                Fitur Lengkap
                            </h2>
                            <p className="text-slate-600 dark:text-slate-400">
                                Semua yang Anda butuhkan untuk memulai project
                            </p>
                        </div>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {features.map((feature) => (
                                <div
                                    key={feature.title}
                                    className="rounded-xl border border-slate-200 bg-white p-6 transition hover:shadow-lg dark:border-slate-700 dark:bg-slate-800"
                                >
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                                        <feature.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    <h3 className="mb-2 font-semibold text-slate-900 dark:text-white">
                                        {feature.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">
                                        {feature.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="border-t border-slate-200 bg-slate-900 py-16 dark:border-slate-700">
                    <div className="mx-auto max-w-6xl px-4 text-center">
                        <h2 className="mb-4 text-2xl font-bold text-white">
                            Siap Memulai?
                        </h2>
                        <p className="mb-8 text-slate-400">
                            Clone repository dan mulai develop dalam hitungan
                            menit
                        </p>
                        <div className="mx-auto max-w-xl overflow-hidden rounded-lg bg-slate-800 p-4 text-left">
                            <code className="text-sm text-green-400">
                                git clone
                                https://github.com/RobithYusuf/starterkit-inertia-react-typescript.git
                            </code>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-700 dark:bg-slate-900">
                    <div className="mx-auto max-w-6xl px-4 text-center">
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            &copy; Sanggar Koding. Built with Laravel, React
                            &amp; TypeScript.
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}
