# 🎓 ITH Admission System

Sistem Penerimaan Mahasiswa Baru Online Institut Teknologi Habibie (ITH) - Platform lengkap untuk mengelola pendaftaran, verifikasi biodata, pembayaran, ujian mandiri, dan pengumuman hasil seleksi.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [Testing Accounts](#testing-accounts)
- [Project Structure](#project-structure)
- [Troubleshooting](#troubleshooting)

## ✨ Features

### For Participants (Peserta)
- 📝 **Biodata Management** - Form lengkap data pribadi dengan upload dokumen
- 🎯 **Program Selection** - Pilih hingga 3 program studi
- 💳 **Payment Integration** - Upload bukti pembayaran & verifikasi
- 📅 **Exam Schedule** - Pilih mode ujian (Online/Offline) dan jadwal otomatis
- ✍️ **Online Exam** - Sistem ujian mandiri dengan timer
- 📢 **Announcement** - Lihat hasil seleksi dan prodi diterima

### For Operators
- ✅ **Biodata Verification** - Verifikasi dan reject biodata pendaftar
- 💰 **Payment Verification** - Verifikasi bukti pembayaran
- 📊 **Exam Results Grading** - Input nilai, status kelulusan, prodi diterima
- 📆 **Schedule Management** - Kelola jadwal ujian (online/offline)
- 📈 **Statistics Dashboard** - Overview pendaftar dan status

### For Admins
- 👥 **User Management** - Kelola user dan roles
- 🔐 **System Configuration** - Konfigurasi sistem
- 📊 **Analytics** - Laporan dan statistik lengkap

## 🛠 Tech Stack

**Backend:**
- Laravel 12
- PHP 8.2+
- MySQL/MariaDB

**Frontend:**
- React 18+ (TypeScript)
- Inertia.js
- Tailwind CSS
- shadcn/ui components

**Additional:**
- Spatie Laravel Permission (Role & Permission)
- Laravel Breeze (Authentication)

## 📦 Prerequisites

Pastikan terinstall di sistem Anda:

- **PHP** >= 8.2 ([Download](https://www.php.net/downloads))
- **Composer** ([Download](https://getcomposer.org/download/))
- **Node.js** >= 18.x & npm ([Download](https://nodejs.org/))
- **MySQL** atau **MariaDB** ([Download](https://www.mysql.com/downloads/) | [MariaDB](https://mariadb.org/download/))
- **Git** ([Download](https://git-scm.com/downloads))

**Ekstension PHP yang diperlukan:**
```bash
php -m | grep -E 'pdo_mysql|mbstring|fileinfo|openssl|tokenizer|xml|ctype|json|bcmath'
```

## 🚀 Installation

### 1. Clone Repository

```bash
git clone <repository-url>
cd admission_ith
```

### 2. Install Dependencies

**Backend (PHP):**
```bash
composer install
```

**Frontend (Node.js):**
```bash
npm install
```

### 3. Environment Setup

Copy `.env.example` dan sesuaikan konfigurasi:
```bash
copy .env.example .env  # Windows
# atau
cp .env.example .env    # Linux/Mac
```

Edit `.env` file:
```env
APP_NAME="ITH Admission System"
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=admission_ith
DB_USERNAME=root
DB_PASSWORD=
```

Generate application key:
```bash
php artisan key:generate
```

### 4. Storage Link

Create symbolic link untuk storage:
```bash
php artisan storage:link
```

## 🗄 Database Setup

### 1. Create Database

```sql
CREATE DATABASE admission_ith CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Run Migrations

```bash
php artisan migrate
```

### 3. Seed Database

**Seed semua data (Recommended untuk development):**
```bash
php artisan db:seed
```

**Atau seed individual:**
```bash
# Roles & Permissions
php artisan db:seed --class=RoleSeeder

# Users (Admin, Operator, Peserta)
php artisan db:seed --class=UserSeeder

# Exam Schedules
php artisan db:seed --class=ExamScheduleSeeder
```

## ▶️ Running the Application

### Development Mode

**Terminal 1 - Laravel Backend:**
```bash
php artisan serve
```

**Terminal 2 - Vite Dev Server (Frontend):**
```bash
npm run dev
```

Buka browser: **http://localhost:8000**

### Build for Production

```bash
npm run build
```

## 👤 Testing Accounts

Setelah  seeding, gunakan akun berikut untuk login:

### Admin Account
```
Email: admin@ith.ac.id
Password: password
```
**Akses:**
- User management
- System configuration
- Full analytics

### Operator Account
```
Email: operator@ith.ac.id  
Password: password
```
**Akses:**
- Verify biodata
- Verify payments
- Grade exams
- Manage schedules

### Participant Account
```
Email: aldimakan@gmail.com
Password: 12345678
```
**Akses:**
- Complete biodata
- Choose prodi
- Pay registration fee
- Take exam
- View announcement

## 📁 Project Structure

```
admission_ith/
├── app/
│   ├── Http/
│   │   ├── Controllers/     # All controllers
│   │   └── Middleware/      # Custom middleware
│   ├── Models/              # Eloquent models
│   └── ...
├── database/
│   ├── migrations/          # Database migrations
│   └── seeders/             # Database seeders
├── resources/
│   ├── js/
│   │   ├── components/      # React components
│   │   ├── pages/           # Inertia pages
│   │   └── layouts/         # Layout components
│   └── css/
├── routes/
│   └── web.php              # All web routes
├── storage/
│   └── app/
│       └── public/          # Uploaded files
└── ...
```

## 🔧 Troubleshooting

### 1. **Composer Install Failed**
```bash
composer update --no-scripts
composer install
```

### 2. **NPM Install Error**
```bash
# Clear cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### 3. **Migration Error: Table exists**
```bash
php artisan migrate:fresh --seed
# WARNING: This will delete all data!
```

### 4. **Permission Denied (Storage)**
```bash
# Windows (Run as Administrator)
icacls storage /grant Users:F /T
icacls bootstrap/cache /grant Users:F /T

# Linux/Mac
chmod -R 775 storage bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache
```

### 5. **Vite Not Found / Build Error**
```bash
npm run build
php artisan config:clear
```

### 6. **Database Connection Error**
- Check MySQL service is running  
- Verify `.env` DB credentials
- Test connection: `php artisan migrate:status`

## 📝 Common Tasks

### Reset Database
```bash
php artisan migrate:fresh --seed
```

### Clear All Caches
```bash
php artisan optimize:clear
```

### Check Routes
```bash
php artisan route:list
```

### Generate New Controller
```bash
php artisan make:controller ExampleController
```

### Create Migration
```bash
php artisan make:migration create_table_name
```

## 🧪 Testing Flow

### As Participant
1. Login dengan `aldimakan@gmail.com`
2. Lengkapi Biodata (upload KTP, Ijazah, Foto)
3. Pilih Program Studi (max 3)
4. Upload Bukti Pembayaran
5. Tunggu verifikasi operator
6. Pilih Mode Ujian (Online/Offline)
7. Ikuti Ujian Mandiri
8. Lihat Pengumuman Hasil

### As Operator
1. Login dengan `operator@ith.ac.id`
2. Dashboard → Verifikasi Biodata pendaftar
3. Verifikasi Pembayaran
4. Kelola Jadwal Ujian
5. Input Hasil Ujian (nilai, status, prodi)
6. Terbitkan Pengumuman

## 📞 Support

Untuk pertanyaan atau masalah:
- Email: support@ith.ac.id
- Issues: [GitHub Issues](https://github.com/your-repo/issues)

## 📄 License

[MIT License](LICENSE)

---


