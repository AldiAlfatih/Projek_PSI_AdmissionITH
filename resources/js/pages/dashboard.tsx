import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { AlertCircle, CheckCircle2, Clock, CreditCard, FileText, GraduationCap, Monitor, Trophy } from 'lucide-react';
import { useEffect } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Beranda',
        href: dashboard().url,
    },
];

export default function Dashboard() {
    const { auth, biodata } = usePage().props as any;

    useEffect(() => {
        // Redirect logic moved to backend (SelectionController) normally,
        // but let's add a visual check or button if needed.
        // Actually, Controller logic is cleaner.
    }, []);

    const hasSelection = biodata && biodata.selection_type;
    const isMandiriPaid = hasSelection && biodata.selection_type === 'mandiri' && biodata.payment_status === 'paid';
    const isRegUlang = hasSelection && biodata.selection_type !== 'mandiri';

    // If not selected, show big alert or redirect button
    if (!hasSelection) {
        return (
            <AppLayout breadcrumbs={breadcrumbs}>
                <Head title="Dashboard" />
                <div className="flex flex-col items-center justify-center min-h-[60vh] p-4 text-center">
                    <h2 className="text-2xl font-bold mb-4">Anda belum memilih jalur seleksi.</h2>
                    <Button onClick={() => router.get('/selection')}>Pilih Jalur Sekarang</Button>
                </div>
            </AppLayout>
        );
    }

    // Check if Prodi is selected
    const isProdiSelected = !!auth.user.prodi_1; // Wait, prodi is in biodata table, not user table.
    // DashboardController passes 'biodata' prop which is the model.
    const hasProdi = !!biodata.prodi_1;

    // We can add a "Next Step" block in the main dashboard view


    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard Peserta" />

            <div className="flex flex-col gap-6 p-4 md:p-6 max-w-7xl mx-auto w-full">

                {/* Welcome Banner */}
                <div className="bg-[#003366] text-white rounded-xl p-6 md:p-8 shadow-md">
                    <h1 className="text-2xl md:text-3xl font-bold mb-2">Selamat Datang, {auth.user.name}!</h1>
                    <p className="text-blue-100">Portal Seleksi Mandiri Institut Teknologi Habibie (ITH) 2025</p>
                </div>

                {/* Progress Section */}
                <div className="space-y-2">
                    <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                        {!hasProdi ? (
                            <div className="aspect-video rounded-xl bg-yellow-100/50 border-yellow-200 border p-4 flex flex-col justify-center items-center text-center">
                                <GraduationCap className="h-8 w-8 text-yellow-600 mb-2" />
                                <h3 className="font-bold text-yellow-800">Pilih Program Studi</h3>
                                <p className="text-xs text-yellow-700 mb-3">Langkah selanjutnya: Tentukan jurusan pilihanmu.</p>
                                <Button size="sm" variant="outline" className="border-yellow-600 text-yellow-800 hover:bg-yellow-200" onClick={() => router.get('/selection/prodi')}>
                                    Pilih Sekarang
                                </Button>
                            </div>
                        ) : (
                            <div className="aspect-video rounded-xl bg-green-100/50 border-green-200 border p-4 flex flex-col justify-center items-center text-center">
                                <CheckCircle2 className="h-8 w-8 text-green-600 mb-2" />
                                <h3 className="font-bold text-green-800">Prodi Terpilih</h3>
                                <p className="text-xs text-green-700">{biodata.prodi_1}</p>
                                {biodata.prodi_2 && <p className="text-xs text-green-700">& {biodata.prodi_2}</p>}
                            </div>
                        )}

                        {/* Exam Result Status */}
                        {!!biodata?.announcement_published && (
                            <div className="aspect-video rounded-xl bg-teal-100/50 border-teal-200 border p-4 flex flex-col justify-center items-center text-center">
                                <Trophy className="h-8 w-8 text-teal-600 mb-2" />
                                <h3 className="font-bold text-teal-800">Hasil Seleksi</h3>
                                <p className="text-xs text-teal-700 mb-3">Pengumuman hasil seleksi telah terbit.</p>
                                <Button size="sm" className="bg-teal-600 hover:bg-teal-700" onClick={() => router.get('/announcement')}>
                                    Lihat Hasil
                                </Button>
                            </div>
                        )}

                        <div className={`aspect-video rounded-xl border p-4 flex flex-col justify-center items-center text-center ${biodata?.status === 'verified'
                            ? 'bg-green-100/50 border-green-200'
                            : biodata?.status === 'submitted'
                                ? 'bg-blue-100/50 border-blue-200'
                                : 'bg-muted/50'
                            }`}>
                            <FileText className={`h-8 w-8 mb-2 ${biodata?.status === 'verified' ? 'text-green-600' :
                                biodata?.status === 'submitted' ? 'text-blue-600' :
                                    'text-gray-400'
                                }`} />
                            <h3 className={`font-bold ${biodata?.status === 'verified' ? 'text-green-800' :
                                biodata?.status === 'submitted' ? 'text-blue-800' :
                                    'text-gray-700'
                                }`}>Biodata</h3>
                            <p className={`text-xs mb-3 ${biodata?.status === 'verified' ? 'text-green-700' :
                                biodata?.status === 'submitted' ? 'text-blue-700' :
                                    'text-gray-500'
                                }`}>
                                {biodata?.status === 'verified' ? 'Terverifikasi ✓' :
                                    biodata?.status === 'submitted' ? 'Sudah Permanen' :
                                        'Draft Tersimpan'}
                            </p>
                            <Button
                                size="sm"
                                variant="outline"
                                className={biodata?.status === 'verified' ? 'border-green-600 text-green-800 hover:bg-green-200' : ''}
                                onClick={() => router.get('/biodata')}
                            >
                                {biodata?.status === 'verified' || biodata?.status === 'submitted' ? 'Lihat Biodata' : 'Lengkapi Biodata'}
                            </Button>
                        </div>

                        <div className={`aspect-video rounded-xl border flex items-center justify-center ${biodata?.status === 'verified'
                            ? 'bg-green-100/50 border-green-200'
                            : 'bg-muted/50'
                            }`}>
                            <div className="text-center">
                                {biodata?.status === 'verified' ? (
                                    <CheckCircle2 className="h-8 w-8 mx-auto mb-2 text-green-600" />
                                ) : (
                                    <Clock className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                                )}
                                <span className={`text-sm font-bold block ${biodata?.status === 'verified' ? 'text-green-800' : 'text-gray-600'
                                    }`}>
                                    {biodata?.status === 'verified' ? 'Terverifikasi ✓' : 'Menunggu Verifikasi'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Status Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Biodata Status */}
                    <Link href="/biodata">
                        <Card className={`border-l-4 ${biodata?.status === 'verified' ? 'border-l-green-500' :
                            biodata?.status === 'submitted' ? 'border-l-blue-500' :
                                biodata?.status === 'rejected' ? 'border-l-red-500' :
                                    'border-l-gray-300'
                            } shadow-sm hover:bg-gray-50 transition-colors cursor-pointer`}>
                            <CardHeader className="py-4">
                                <CardTitle className="text-xs font-bold text-gray-400 uppercase tracking-wider">Status Biodata</CardTitle>
                            </CardHeader>
                            <CardContent className="pb-4">
                                <p className={`text-lg font-bold ${biodata?.status === 'verified' ? 'text-green-600' :
                                    biodata?.status === 'submitted' ? 'text-blue-600' :
                                        biodata?.status === 'rejected' ? 'text-red-600' :
                                            'text-gray-400'
                                    }`}>
                                    {biodata?.status === 'verified' ? 'Terverifikasi' :
                                        biodata?.status === 'submitted' ? 'Menunggu Verifikasi' :
                                            biodata?.status === 'rejected' ? 'Ditolak' :
                                                'Draft'}
                                </p>
                            </CardContent>
                        </Card>
                    </Link>

                    {/* Document Status */}
                    <Card className={`border-l-4 ${biodata?.pas_foto_path && biodata?.ktp_kk_path && biodata?.ijazah_skl_path
                        ? 'border-l-green-500'
                        : 'border-l-gray-300'
                        } shadow-sm`}>
                        <CardHeader className="py-4">
                            <CardTitle className="text-xs font-bold text-gray-400 uppercase tracking-wider">Status Dokumen</CardTitle>
                        </CardHeader>
                        <CardContent className="pb-4">
                            <p className={`text-lg font-bold ${biodata?.pas_foto_path && biodata?.ktp_kk_path && biodata?.ijazah_skl_path
                                ? 'text-green-600'
                                : 'text-gray-400'
                                }`}>
                                {biodata?.pas_foto_path && biodata?.ktp_kk_path && biodata?.ijazah_skl_path
                                    ? 'Lengkap'
                                    : 'Belum Lengkap'}
                            </p>
                        </CardContent>
                    </Card>

                    {/* Payment Status */}
                    <Link href="/payment">
                        <Card className={`border-l-4 ${biodata?.payment_status === 'paid' ? 'border-l-green-500' :
                            biodata?.payment_status === 'pending' ? 'border-l-blue-500' :
                                'border-l-yellow-500'
                            } shadow-sm hover:bg-gray-50 transition-colors cursor-pointer`}>
                            <CardHeader className="py-4">
                                <CardTitle className="text-xs font-bold text-gray-400 uppercase tracking-wider">Status Pembayaran</CardTitle>
                            </CardHeader>
                            <CardContent className="pb-4">
                                <p className={`text-lg font-bold ${biodata?.payment_status === 'paid' ? 'text-green-600' :
                                    biodata?.payment_status === 'pending' ? 'text-blue-600' :
                                        'text-yellow-600'
                                    }`}>
                                    {biodata?.payment_status === 'paid' ? 'Lunas' :
                                        biodata?.payment_status === 'pending' ? 'Menunggu Verifikasi' :
                                            'Belum Bayar'}
                                </p>
                            </CardContent>
                        </Card>
                    </Link>
                </div>

                {/* Exam Mode Selection Prompt - Show if paid but no exam_mode yet */}
                {biodata?.payment_status === 'paid' && !biodata?.exam_mode && (
                    <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200 shadow-lg">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-purple-800">
                                <Monitor className="h-6 w-6" />
                                Pilih Mode Ujian Anda
                            </CardTitle>
                            <CardDescription className="text-purple-700">
                                Sebelum mengikuti ujian, silakan pilih apakah Anda ingin ujian <strong>Online</strong> atau <strong>Offline</strong>
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="bg-white rounded-lg p-4 mb-4">
                                <p className="text-sm text-gray-700 mb-3">
                                    <strong>Online:</strong> Ujian dari rumah/mana saja<br />
                                    <strong>Offline:</strong> Datang ke kampus ITH
                                </p>
                            </div>
                            <Button
                                className="w-full bg-purple-600 hover:bg-purple-700 text-white h-12 font-semibold"
                                onClick={() => router.get('/exam/mode')}
                            >
                                Pilih Mode Ujian →
                            </Button>
                        </CardContent>
                    </Card>
                )}

                {/* Exam Access Card - Only show if paid AND exam_mode selected */}
                {biodata?.payment_status === 'paid' && biodata?.exam_number && biodata?.exam_mode && (
                    <Card className="border-0 shadow-md overflow-hidden">
                        <CardHeader className="bg-gradient-to-r from-green-600 to-blue-600 text-white pb-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="text-2xl">Ujian Seleksi Mandiri ITH</CardTitle>
                                    <p className="text-sm text-green-100 mt-1">Pembayaran Berhasil!</p>
                                </div>
                                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 text-center">
                                    <p className="text-xs text-green-100">Nomor Ujian</p>
                                    <p className="text-xl font-bold">{biodata.exam_number}</p>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-6">
                            {biodata?.exam_schedule ? (
                                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                                    <div className="flex items-start gap-3">
                                        <Monitor className="text-green-600 h-6 w-6 mt-0.5 flex-shrink-0" />
                                        <div>
                                            <p className="text-green-800 font-bold text-sm mb-1">
                                                ✅ Anda telah terdaftar untuk mengikuti ujian
                                            </p>
                                            <p className="text-green-700 text-sm">
                                                {biodata.exam_schedule.title} • <strong>
                                                    {biodata.exam_schedule.exam_date ?
                                                        new Date(biodata.exam_schedule.exam_date).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
                                                        : 'Tanggal akan ditentukan'
                                                    } • {biodata.exam_schedule.start_time} - {biodata.exam_schedule.end_time} WITA
                                                </strong>
                                            </p>
                                            <p className="text-gray-600 text-xs mt-1">
                                                📍 {biodata.exam_schedule.location}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                                    <p className="text-yellow-800 text-sm">
                                        ⚠️ Jadwal ujian belum tersedia. Hubungi operator.
                                    </p>
                                </div>
                            )}

                            <div className="space-y-3 mb-6 text-sm text-gray-600">
                                <div className="flex items-start gap-2">
                                    <div className="bg-blue-100 rounded-full w-5 h-5 flex items-center justify-center text-blue-600 font-bold text-xs flex-shrink-0 mt-0.5">1</div>
                                    <p>Pastikan koneksi internet stabil</p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <div className="bg-blue-100 rounded-full w-5 h-5 flex items-center justify-center text-blue-600 font-bold text-xs flex-shrink-0 mt-0.5">2</div>
                                    <p>Gunakan perangkat laptop/komputer (direkomendasikan)</p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <div className="bg-blue-100 rounded-full w-5 h-5 flex items-center justify-center text-blue-600 font-bold text-xs flex-shrink-0 mt-0.5">3</div>
                                    <p>Masuk 15 menit sebelum ujian dimulai</p>
                                </div>
                            </div>

                            <Button
                                className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-6 rounded-full w-full h-12 font-semibold shadow-lg"
                                onClick={() => router.get('/exam/instructions')}
                            >
                                Masuk Ruang Ujian →
                            </Button>
                        </CardContent>
                    </Card>
                )}

                {/* Show payment reminder if unpaid */}
                {biodata?.selection_type === 'mandiri' && biodata?.payment_status === 'unpaid' && (
                    <Card className="border-2 border-yellow-300 shadow-md">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="bg-yellow-100 rounded-full p-3">
                                    <CreditCard className="h-8 w-8 text-yellow-600" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-lg text-yellow-800 mb-1">Selesaikan Pembayaran</h3>
                                    <p className="text-sm text-yellow-700">Anda belum menyelesaikan pembayaran biaya pendaftaran.</p>
                                </div>
                                <Button
                                    className="bg-yellow-600 hover:bg-yellow-700"
                                    onClick={() => router.get('/payment')}
                                >
                                    Bayar Sekarang
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Quick Access */}
                <div>
                    <h2 className="text-lg font-bold text-[#003366] mb-4">Akses Cepat</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            { title: 'Biodata', sub: 'Lengkapi data diri', icon: CheckCircle2, color: 'text-green-600', href: '/biodata' },
                            { title: 'Dokumen', sub: 'Upload dokumen', icon: FileText, color: 'text-green-600', href: '/biodata' }, // Documents are in Biodata form
                            { title: 'Pembayaran', sub: 'Konfirmasi bayar', icon: CreditCard, color: 'text-yellow-600', href: '/payment' },
                            { title: 'Hasil Seleksi', sub: 'Lihat Pengumuman', icon: Trophy, color: 'text-blue-600', href: '#' },
                        ].map((item) => (
                            <Link href={item.href} key={item.title}>
                                <Card className="hover:shadow-md transition-shadow cursor-pointer text-center h-full">
                                    <CardContent className="flex flex-col items-center py-6 gap-2">
                                        <item.icon className={`h-8 w-8 ${item.color}`} />
                                        <h3 className="font-bold text-gray-800">{item.title}</h3>
                                        <p className="text-xs text-gray-500">{item.sub}</p>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Footer Info Rows */}
                <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-md text-[#003366]">Langkah Pendaftaran</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> 1. Lengkapi biodata pribadi</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> 2. Upload dokumen yang diperlukan</li>
                                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> 3. Lakukan pembayaran pendaftaran</li>
                                <li className="flex items-center gap-2"><div className="h-4 w-4 rounded-full border-2 border-blue-500"></div> 4. Ikuti ujian mandiri online</li>
                                <li className="flex items-center gap-2"><div className="h-4 w-4 rounded-full border-2 border-gray-300"></div> 5. Tunggu pengumuman hasil seleksi</li>
                            </ul>
                        </CardContent>
                    </Card>

                    <Card className="border-l-4 border-l-yellow-500">
                        <CardHeader>
                            <CardTitle className="text-md text-yellow-600 flex items-center gap-2">
                                <AlertCircle className="h-5 w-5" /> Catatan Penting
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2 text-sm text-gray-600 list-disc pl-5">
                                <li>Pastikan data yang diisi benar dan valid.</li>
                                <li>Dokumen harus jelas dan terbaca.</li>
                                <li>Simpan bukti pembayaran asli.</li>
                                <li>Ujian hanya bisa diikuti **satu kali**.</li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
