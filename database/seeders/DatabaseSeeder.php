<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            RoleSeeder::class,
        ]);

        // Create Admin
        $admin = User::firstOrCreate(
            ['email' => 'admin@ith.ac.id'],
            [
                'name' => 'Administrator ITH',
                'password' => 'password', // Default, should be hashed automatically by caste
                'email_verified_at' => now(),
            ]
        );
        $admin->assignRole('admin');

        // Create Operator
        $operator = User::firstOrCreate(
            ['email' => 'operator@ith.ac.id'],
            [
                'name' => 'Operator Pendaftaran',
                'password' => 'password',
                'email_verified_at' => now(),
            ]
        );
        $operator->assignRole('operator');

        // Create Default User (Peserta)
        $user = User::firstOrCreate(
            ['email' => '2025001'], // Using Nomor Peserta as email/username
            [
                'name' => 'Calon Mahasiswa',
                'password' => 'password',
                'email_verified_at' => now(),
            ]
        );
        $user->assignRole('user');
    }
}
