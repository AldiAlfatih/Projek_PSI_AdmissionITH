<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Biodata;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class ParticipantDummySeeder extends Seeder
{
    public function run(): void
    {
        $prodi = [
            'Ilmu Komputer', 'Teknologi Pangan', 'Teknik Metalurgi',
            'Teknik Sistem Energi', 'Teknik Arsitektur', 'Teknik Sipil',
            'Teknik Lingkungan', 'Teknik Mesin', 'Teknik Robotika & Kecerdasan Buatan',
            'Sistem Informasi', 'Matematika', 'Sains Aktuaria', 'Sains Data', 'Bioteknologi'
        ];

        $schools = [
            'SMA Negeri 1 Makassar', 'SMA Negeri 2 Makassar', 'SMA Negeri 5 Makassar',
            'SMA Negeri 1 Gowa', 'SMA Kristen YPKPM Makassar', 'SMA Katolik Rajawali',
            'SMAN 1 Sungguminasa', 'SMAN 3 Bone', 'SMAN 1 Bulukumba'
        ];

        $majors = ['IPA', 'IPS'];
        $genders = ['male', 'female'];
        $occupations = ['PNS', 'Wiraswasta', 'Petani', 'Pegawai Swasta', 'Guru', 'Dokter'];
        $incomes = ['< 2 juta', '2-5 juta', '5-10 juta', '> 10 juta'];

        // Dummy names
        $maleNames = [
            'Muhammad Rizki', 'Ahmad Fauzi', 'Budi Santoso', 'Dedi Kurniawan', 'Eko Prasetyo',
            'Fajar Nugroho', 'Gilang Ramadhan', 'Hendra Wijaya', 'Irfan Hakim', 'Joko Widodo',
            'Kemal Pasha', 'Lukman Hakim', 'Maulana Malik', 'Nanda Pratama', 'Oscar Raharjo'
        ];

        $femaleNames = [
            'Siti Nurhaliza', 'Aisyah Rahman', 'Bunga Citra', 'Dewi Lestari', 'Erika Putri',
            'Fitri Handayani', 'Gita Savitri', 'Hana Madani', 'Indah Permata', 'Jessica Mila',
            'Kartika Sari', 'Lina Marlina', 'Maya Wulan', 'Nur Azizah', 'Olivia Zalianty'
        ];

        // Create 30 dummy participants
        for ($i = 1; $i <= 30; $i++) {
            $gender = $genders[array_rand($genders)];
            $fullName = $gender === 'male' 
                ? $maleNames[array_rand($maleNames)] . ' ' . chr(65 + rand(0, 25))
                : $femaleNames[array_rand($femaleNames)] . ' ' . chr(65 + rand(0, 25));

            // Create user
            $user = User::create([
                'name' => $fullName,
                'email' => 'peserta' . $i . '@test.com',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]);

            $user->assignRole('participant');

            // Random prodi selection (1-3 choices)
            $selectedProdi = array_rand(array_flip($prodi), rand(2, 3));
            if (!is_array($selectedProdi)) $selectedProdi = [$selectedProdi];

            // Create biodata with varied data
            $biodata = Biodata::create([
                'user_id' => $user->id,
                'nisn' => '00' . str_pad($i, 8, '0', STR_PAD_LEFT),
                'nik' => '73' . str_pad(rand(1000000000000, 9999999999999), 14, '0', STR_PAD_LEFT),
                'full_name' => $fullName,
                'gender' => $gender,
                'place_of_birth' => ['Makassar', 'Jakarta', 'Surabaya', 'Bandung', 'Medan'][array_rand(['Makassar', 'Jakarta', 'Surabaya', 'Bandung', 'Medan'])],
                'date_of_birth' => date('Y-m-d', strtotime('-' . rand(17, 19) . ' years')),
                'phone' => '08' . rand(1000000000, 9999999999),
                'address' => 'Jl. Test No. ' . $i . ', Makassar',
                'school_origin' => $schools[array_rand($schools)],
                'npsn' => rand(10000000, 99999999),
                'school_major' => $majors[array_rand($majors)],
                'graduation_year' => rand(2023, 2024),
                'father_name' => 'Bapak ' . $fullName,
                'father_occupation' => $occupations[array_rand($occupations)],
                'mother_name' => 'Ibu ' . $fullName,
                'mother_occupation' => $occupations[array_rand($occupations)],
                'parent_phone' => '08' . rand(1000000000, 9999999999),
                'parent_income' => $incomes[array_rand($incomes)],
                'status' => 'verified',
                'payment_status' => 'paid',
                'prodi_1' => $selectedProdi[0] ?? $prodi[0],
                'prodi_2' => $selectedProdi[1] ?? null,
                'prodi_3' => $selectedProdi[2] ?? null,
                'exam_number' => 'ITH-2025-' . str_pad($i, 4, '0', STR_PAD_LEFT),
            ]);

            // Randomly assign some to exam mode and schedule
            if ($i % 3 == 0) { // Every 3rd person has completed exam with score
                $examMode = ['online', 'offline'][array_rand(['online', 'offline'])];
                $schedule = \App\Models\ExamSchedule::where('exam_mode', $examMode)
                    ->where('is_active', true)
                    ->first();

                if ($schedule) {
                    $score = rand(45, 95);
                    $biodata->update([
                        'exam_mode' => $examMode,
                        'exam_schedule_id' => $schedule->id,
                        'exam_score' => $score,
                        'exam_status' => $score >= 65 ? 'passed' : 'failed',
                        'accepted_prodi' => $score >= 65 ? $biodata->prodi_1 : null,
                    ]);
                    $schedule->increment('registered_count');
                }
            } elseif ($i % 2 == 0) { // Every 2nd person has selected exam mode but no score yet
                $examMode = ['online', 'offline'][array_rand(['online', 'offline'])];
                $schedule = \App\Models\ExamSchedule::where('exam_mode', $examMode)
                    ->where('is_active', true)
                    ->first();

                if ($schedule) {
                    $biodata->update([
                        'exam_mode' => $examMode,
                        'exam_schedule_id' => $schedule->id,
                    ]);
                    $schedule->increment('registered_count');
                }
            }
        }

        // Fix aldimakan@gmail.com if exists
        $aldiUser = User::where('email', 'aldimakan@gmail.com')->first();
        if ($aldiUser && $aldiUser->biodata) {
            $onlineSchedule = \App\Models\ExamSchedule::where('exam_mode', 'online')
                ->where('is_active', true)
                ->first();

            if ($onlineSchedule) {
                $aldiUser->biodata->update([
                    'exam_mode' => 'online',
                    'exam_schedule_id' => $onlineSchedule->id,
                    'exam_number' => 'ITH-2025-0001',
                ]);
                $onlineSchedule->increment('registered_count');
            }
        }

        $this->command->info('✅ Created 30 dummy participants with varied data!');
        $this->command->info('✅ aldimakan@gmail.com assigned to online exam schedule!');
    }
}
