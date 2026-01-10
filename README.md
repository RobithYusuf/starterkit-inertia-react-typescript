# Laravel Inertia React TypeScript Starterkit

Starterkit Laravel 12 dengan Inertia.js dan React TypeScript. Dilengkapi dengan Dashboard, User Management, Role & Permission menggunakan Spatie, serta Dark Mode.

## 🚀 Fitur Utama

- **Dashboard** - Overview dengan statistik dan charts
- **User Management** - CRUD Users dengan pagination & search
- **Role Management** - Kelola roles dengan Spatie Permission
- **Permission Management** - Kelola permissions
- **Dark/Light Mode** - Toggle tema dengan persistence
- **Profile Settings** - Update profile, password, avatar
- **Two Factor Auth** - Keamanan tambahan dengan 2FA
- **Flash Messages** - Notifikasi untuk setiap aksi

## 🛠️ Tech Stack

- Laravel 12
- React 19
- TypeScript 5
- Inertia.js
- Tailwind CSS 4
- Spatie Laravel Permission
- shadcn/ui Components
- Radix UI
- Recharts (untuk charts)

## 📋 Requirements

- PHP >= 8.2
- Composer
- Node.js >= 18
- MySQL / PostgreSQL / SQLite

## ⚡ Instalasi

### 1. Clone Repository

```bash
git clone https://github.com/RobithYusuf/react-starterkit.git
cd react-starterkit
```

### 2. Install Dependencies

```bash
composer install
npm install
```

### 3. Setup Environment

```bash
cp .env.example .env
php artisan key:generate
```

### 4. Konfigurasi Database

Edit file `.env` dan sesuaikan konfigurasi database:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=react_starterkit
DB_USERNAME=root
DB_PASSWORD=
```

### 5. Migrasi & Seeder

```bash
php artisan migrate --seed
```

### 6. Jalankan Server

```bash
# Terminal 1 - Laravel
php artisan serve

# Terminal 2 - Vite
npm run dev
```

Buka browser: `http://localhost:8000`

## 🔐 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@example.com | password |
| User | test@example.com | password |

## 📁 Struktur Folder

```
├── app/
│   ├── Http/Controllers/
│   │   ├── DashboardController.php
│   │   ├── UserController.php
│   │   ├── RoleController.php
│   │   └── PermissionController.php
│   └── Models/
├── resources/js/
│   ├── components/
│   │   ├── ui/           # shadcn/ui components
│   │   └── ...
│   ├── layouts/
│   ├── pages/
│   │   ├── dashboard.tsx
│   │   ├── users/
│   │   ├── roles/
│   │   └── permissions/
│   └── hooks/
└── routes/
    └── web.php
```

## 📸 Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### User Management
![Users](screenshots/users.png)

### Dark Mode
![Dark Mode](screenshots/dark-mode.png)

## 🔧 Customization

### Menambah Menu Sidebar

Edit file `resources/js/components/app-sidebar.tsx`

### Menambah Permission Baru

```bash
php artisan tinker
>>> \Spatie\Permission\Models\Permission::create(['name' => 'new-permission']);
```

### Menambah Role Baru

```bash
php artisan tinker
>>> \Spatie\Permission\Models\Role::create(['name' => 'new-role']);
```

## 📄 License

MIT License - Silakan gunakan untuk project pribadi maupun komersial.

## 👤 Author

**Sanggar Koding**
- GitHub: [@RobithYusuf](https://github.com/RobithYusuf)
- Website: [sanggarkoding.com](https://sanggarkoding.com)
