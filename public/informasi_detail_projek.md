JADILAH SEORANG SOFTWARE ENGINEER/FULLSTACK WEB DEVELOPER DENGAN PENGALAMAN 15 TAHUN.


JUDUL PROYEK: SISTEM INFORMASI ADMISSION & UJIAN MANDIRI ONLINE ITH
1. RINGKASAN PROYEK
Tujuan utama sistem ini adalah mengintegrasikan proses Penerimaan Mahasiswa Baru (Admission) dengan Ujian Mandiri (CBT) yang sebelumnya terpisah. Sistem ini menangani dua jalur utama:

Jalur Nasional (SNBP/SNBT): Fokus pada Registrasi Ulang (RU).

Jalur Mandiri (SM): Fokus pada Pendaftaran, Pembayaran Biaya Ujian, Ujian Online (CBT), hingga Registrasi Ulang.

2. TECH STACK (SPESIFIKASI TEKNIS)
Berdasarkan Proposal (Halaman 24-25):

Backend: PHP (Framework Laravel) - Berbasis RESTful API.

Frontend: Vue.js atau React.js (Sesuai preferensi Anda, namun disarankan SPA).

Database: MySQL 8 atau PostgreSQL 13.

Keamanan (Wajib):


AES-256 Encryption: Wajib diterapkan pada data sensitif (NIK, Data Pribadi, Hasil Ujian).


JWT Auth: Untuk manajemen sesi login API.

3. PEMBAGIAN ROLE (PERAN PENGGUNA) & HAK AKSES
Berdasarkan Lampiran UI, terdapat 5 Aktor utama dalam sistem ini. Berikut detail tugas mereka:

A. GUEST (PENGUNJUNG UMUM)

Akses halaman publik: Home, Info Prodi, Jadwal Pendaftaran, FAQ, Event & Berita, Galeri.

Melakukan Registrasi Akun Baru (untuk Jalur Mandiri).

B. CAMABA (CALON MAHASISWA BARU) Terbagi menjadi dua tipe dengan alur berbeda:

Peserta Registrasi Ulang (RU) - (Lulusan SNBP/SNBT)

Login menggunakan kredensial yang diberikan.


Verifikasi Data: Mengisi Biodata, Kontak, Kekerabatan, Upload Dokumen.

Pembayaran UKT: Melihat tagihan UKT & Virtual Account (VA), cek status pembayaran.

SSO: Mendapatkan akun SSO (Single Sign On) setelah lunas UKT.

Peserta Seleksi Mandiri (SM)


Registrasi & Bayar Ujian: Daftar akun -> Bayar Biaya Pendaftaran -> Verifikasi Pembayaran.


Ujian (CBT): Mengakses halaman "Pra-test" (uji coba) dan "Ujian Mandiri" (soal Pilihan Ganda dengan timer).

Cek Kelulusan: Melihat hasil seleksi.

Jika Lulus: Lanjut ke proses Verifikasi Data & Bayar UKT (sama seperti RU).

C. OPERATOR Petugas teknis yang menangani operasional harian. Terbagi dua area:


Operator RU: Memverifikasi data biodata peserta SNBP/SNBT.

Operator SM:

Monitoring Peserta Ujian (Kick peserta, cek status login).

Monitoring Kelas Ujian.

Verifikasi dokumen peserta mandiri.

D. ADMIN (SUPER ADMIN) Memiliki akses penuh ke Master Data dan Konfigurasi:

Master Data: Kelola User (Operator), Prodi, Periode Penerimaan, Jenis Pendaftaran.

Konten Web: Kelola Berita, Event, Galeri, FAQ, Info Pendaftaran.

Akademik: Kelola Kelas Ujian, Bank Soal (Modul Ujian), & Umumkan Hasil Seleksi.

E. PIMPINAN


Dashboard Monitoring: Melihat statistik (Grafik pendaftar, Status pembayaran, Jumlah peserta lulus vs kuota).

View Only: Bisa melihat daftar operator, camaba, dan kelas, tapi tidak mengedit.

4. ALUR KERJA UTAMA (CORE WORKFLOWS)
1. Alur Pendaftaran & Ujian (Jalur Mandiri)

Camaba Registrasi Akun -> Dapat Invoice Biaya Pendaftaran.

Camaba Bayar (via Bank/VA) -> Sistem update status "Lunas".

Camaba mengisi Biodata Awal & Pilih Prodi.

Camaba mencetak Kartu Peserta Ujian.

Pada hari H, Camaba Login ke Halaman Ujian (CBT) -> Mengerjakan Soal -> Submit.

Admin mengolah nilai -> Publish Pengumuman.

Camaba cek hasil -> Jika Lulus, lanjut ke Alur Registrasi Ulang.

2. Alur Registrasi Ulang (Semua Jalur)

Camaba Login -> Isi Form Biodata Lengkap (Wizard: Profil > Kontak > Ortu > Dokumen).

Operator/Admin memverifikasi data.

Jika Ditolak: Ada notifikasi revisi ke Camaba.

Jika Diterima: Sistem generate tagihan UKT.

Camaba membayar UKT.

Sistem menerbitkan akun SSO (NIM & Password) untuk kuliah.



Bertindaklah sebagai Senior Fullstack Developer. Kita sedang membangun sistem "Admission & Ujian Mandiri ITH".

1. Backend & Database:

Framework: Laravel (REST API).

Struktur Tabel Utama yang harus kamu pahami:

users (role: admin, operator, camaba, pimpinan).

camaba_profiles (data diri, nik, tgl_lahir - WAJIB ENKRIPSI AES-256).

camaba_parents (data kekerabatan).

documents (path file upload).

exams (jadwal ujian, link ke bank soal).

exam_answers (jawaban peserta).

payments (status pembayaran pendaftaran & UKT).

2. Frontend Architecture:

Gunakan konsep Wizard/Stepper untuk pengisian biodata (jangan satu form panjang).

Pisahkan Layout antara PublicLayout (Guest), CamabaLayout (Dashboard Peserta), dan AdminLayout (Dashboard Admin/Operator).

3. Aturan Bisnis Penting:

Data NIK dan Nilai Ujian harus dienkripsi saat disimpan (AES-256).

Peserta Mandiri TIDAK BISA mengisi biodata lengkap sebelum membayar biaya pendaftaran.

Verifikasi data dilakukan manual oleh Operator; Peserta menunggu status "Verified" sebelum bisa bayar UKT.