# Laravel Inertia React TypeScript Starterkit

Starterkit Laravel 13 dengan Inertia.js 3, React 19, dan TypeScript. Sudah berisi autentikasi, dashboard, serta pengelolaan user, role, dan permission, jadi kamu bisa langsung mengerjakan fitur project-mu.

## 🚀 Fitur Utama

- **Autentikasi** - Login, registrasi, lupa password, verifikasi email, dan 2FA (Laravel Fortify)
- **Dashboard** - Statistik dan chart, hanya menampilkan data yang boleh dilihat user
- **User Management** - CRUD user dengan avatar, pencarian, filter role dan tanggal, serta pagination
- **Role & Permission** - Dicek di server lewat policy, dan UI menyesuaikan diri (Spatie Permission)
- **Settings** - Profil, avatar, password, 2FA, tema, dan posisi notifikasi
- **Dark/Light Mode** - Mengikuti sistem atau dipilih sendiri
- **Notifikasi toast** - Satu baris dari controller: `$this->toast('Tersimpan.')`
- **Halaman error** - 403, 404, 429, 500, dan 503 dengan tampilan aplikasi
- **Siap SSR** - Server-side rendering tersedia bila dibutuhkan

## 🛠️ Tech Stack

| Backend | Frontend |
|---------|----------|
| Laravel 13 | React 19 + React Compiler |
| Inertia Laravel 3 | TypeScript 6 |
| Laravel Fortify | Tailwind CSS 4 |
| Laravel Wayfinder | shadcn/ui + Radix UI |
| Spatie Laravel Permission 8 | Recharts 3 |
| PHPUnit 12, Larastan, Pint | Vite 8, ESLint 10, Prettier |

## 📋 Requirements

- PHP >= 8.3
- Composer 2
- Node.js 22.13+ atau 24+
- SQLite (bawaan), MySQL, atau PostgreSQL

## ⚡ Instalasi

```bash
git clone https://github.com/RobithYusuf/starterkit-inertia-react-typescript.git
cd starterkit-inertia-react-typescript
composer setup
```

`composer setup` memasang dependensi, membuat `.env` dan database SQLite, menjalankan migrasi, membuat link storage untuk avatar, lalu mem-build frontend.

Isi role, permission, dan akun demo, lalu jalankan aplikasinya:

```bash
php artisan db:seed
composer dev
```

Buka `http://localhost:8000`. `composer dev` menjalankan server Laravel, queue, log, dan Vite sekaligus.

<details>
<summary>Instalasi manual, atau memakai MySQL/PostgreSQL</summary>

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
```

Untuk MySQL, sesuaikan `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=react_starterkit
DB_USERNAME=root
DB_PASSWORD=
```

Untuk SQLite, buat dulu filenya dengan `touch database/database.sqlite`. Setelah itu:

```bash
php artisan migrate --seed
php artisan storage:link
composer dev
```

</details>

## 🔐 Akun Demo

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@example.com | password |
| User | test@example.com | password |

Akun demo tidak dibuat bila `APP_ENV=production`.

## ⚙️ Pengaturan `.env`

| Variabel | Fungsi |
|----------|--------|
| `APP_NAME` | Nama di sidebar, judul halaman, dan email |
| `REGISTRATION_ENABLED` | Isi `false` untuk menutup registrasi, sehingga hanya admin yang bisa membuat akun |
| `TRUSTED_PROXIES` | IP reverse proxy atau load balancer, dipisah koma |
| `MAIL_MAILER` | Bawaannya `log`: email verifikasi dan reset password ditulis ke `storage/logs/laravel.log` |

User yang mendaftar sendiri harus memverifikasi email sebelum membuka dashboard. Akun yang dibuat admin langsung terverifikasi.

## 📁 Struktur Folder

```
├── app/
│   ├── Console/Commands/     # app:create-admin
│   ├── Enums/                # Nama permission dan role
│   ├── Http/Controllers/
│   ├── Http/Requests/        # Validasi dan otorisasi input
│   ├── Models/
│   └── Policies/             # Siapa boleh melakukan apa
├── resources/js/
│   ├── components/           # Komponen aplikasi, ui/ berisi shadcn/ui
│   ├── config/navigation.ts  # Menu utama
│   ├── hooks/                # useAuth, useFilters, ...
│   ├── layouts/
│   ├── pages/
│   └── types/
├── routes/
└── tests/
```

## 🔧 Customization

### Menambah menu

Tambahkan item di `resources/js/config/navigation.ts`. Isi `permission` bila menu itu hanya untuk user tertentu:

```ts
{ title: 'Posts', href: posts(), icon: FileText, permission: 'view-posts' }
```

### Menambah halaman

Layout dipilih otomatis dari folder halaman (lihat `resources/js/app.tsx`). Breadcrumb ditulis di halamannya:

```tsx
export default function Posts() {
    return <div className="px-4 py-6">...</div>;
}

Posts.layout = {
    breadcrumbs: [{ title: 'Posts', href: index() }],
};
```

### Menambah permission

1. Tambahkan case di `app/Enums/PermissionName.php`, misalnya `case ViewPosts = 'view-posts';`
2. Jalankan `php artisan db:seed --class=RolePermissionSeeder`. Role `admin` otomatis mendapatkannya.
3. Periksa di server, misalnya `$user->can(PermissionName::ViewPosts)`, dan di React dengan `useAuth().can('view-posts')`.

Permission di enum tidak bisa diubah atau dihapus dari UI karena kode bergantung padanya. Permission lain bisa dikelola bebas dari halaman Permissions.

### Aturan role

- Seseorang hanya bisa memberikan role atau permission yang ia miliki sendiri, jadi hak akses tidak bisa dinaikkan lewat UI.
- Role `admin` dan `user` tidak bisa diganti nama atau dihapus.
- Admin terakhir tidak bisa dihapus atau diturunkan.

### Mengganti layout

- Menu atas sebagai ganti sidebar: ubah import di `resources/js/layouts/app-layout.tsx`
- Desain halaman login: ubah import di `resources/js/layouts/auth-layout.tsx`

## ✅ Memeriksa Kode

```bash
composer check        # Semua pemeriksaan di bawah sekaligus
composer test         # PHPUnit, memakai SQLite in-memory
composer types:check  # Larastan
composer lint         # Rapikan PHP dengan Pint
npm run lint          # ESLint
npm run format        # Prettier
npm run types         # TypeScript
```

Tipe route untuk TypeScript dibuat otomatis oleh Vite. Tanpa Vite, jalankan `php artisan wayfinder:generate --with-form`. Jalankan migrasi lebih dulu, karena tipe parameter route dibaca dari database.

## 🚢 Production

```bash
composer install --no-dev --optimize-autoloader
npm ci && npm run build
php artisan migrate --force
php artisan storage:link
php artisan app:create-admin
php artisan optimize
```

- Isi `APP_ENV=production`, `APP_DEBUG=false`, dan `APP_URL` dengan alamat `https://`.
- `app:create-admin` membuat admin pertama beserta role dan permission-nya. Password diminta lewat prompt.
- Untuk SSR, build dengan `npm run build:ssr` lalu jalankan `php artisan inertia:start-ssr`.

## 📄 License

MIT License - Silakan gunakan untuk project pribadi maupun komersial.

## 👤 Author

**Sanggar Koding**
- GitHub: [@RobithYusuf](https://github.com/RobithYusuf)
- Website: [sanggarkoding.com](https://sanggarkoding.com)
