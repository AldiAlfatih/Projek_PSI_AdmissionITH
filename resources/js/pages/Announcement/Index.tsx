import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { CheckCircle2, Printer } from 'lucide-react';

interface AnnouncementProps {
    biodata: {
        full_name: string;
        exam_number: string;
        exam_score: number;
        exam_status: 'passed' | 'failed';
        accepted_prodi: string | null;
        announcement_published: boolean;
    };
}

export default function Announcement({ biodata }: AnnouncementProps) {
    if (!biodata.announcement_published) {
        return (
            <AppLayout breadcrumbs={[{ title: 'Pengumuman', href: '/announcement' }]}>
                <Head title="Pengumuman Hasil Seleksi" />
                <div className="min-h-screen flex items-center justify-center p-4">
                    <Card className="max-w-2xl w-full">
                        <CardContent className="p-12 text-center">
                            <div className="text-6xl mb-4">⏳</div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-3">Pengumuman Belum Tersedia</h2>
                            <p className="text-gray-600">
                                Hasil seleksi akan diumumkan pada <strong>15 Juli 2025</strong> melalui Admission ITH.
                            </p>
                            <Button
                                className="mt-6"
                                onClick={() => router.get('/dashboard')}
                            >
                                Kembali ke Dashboard
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </AppLayout>
        );
    }

    const isPassed = biodata.exam_status === 'passed';

    return (
        <AppLayout breadcrumbs={[{ title: 'Pengumuman', href: '/announcement' }]}>
            <Head title="Pengumuman Hasil Seleksi" />

            <div className="min-h-screen bg-gradient-to-br from-teal-600 to-teal-700 flex items-center justify-center p-4">
                <div className="w-full max-w-2xl">
                    {/* Header */}
                    <div className="text-center text-white mb-8">
                        <h1 className="text-4xl md:text-5xl font-bold mb-3">
                            UJIAN MANDIRI {isPassed ? 'SELESAI' : 'SELESAI'}
                        </h1>
                        {/* <p className="text-xl text-teal-100">
                            Terima Kasih, Jawaban kamu telah berhasil dikirim dan tidak bisa diubah kembali.
                        </p> */}
                    </div>

                    {/* Info Box */}
                    <div className="bg-teal-100 rounded-lg p-4 mb-6 text-center">
                        <p className="text-teal-900 font-medium">
                            Info lanjutan: <strong>"Hasil seleksi akan diumumkan pada 15 Juli 2025 melalui Admission ITH."</strong>
                        </p>
                    </div>

                    {/* Result Card */}
                    <Card className="shadow-2xl">
                        <CardContent className="p-8">
                            {/* Pass Header */}
                            <div className={`${isPassed ? 'bg-green-600' : 'bg-red-600'} text-white p-4 rounded-t-lg -mt-8 -mx-8 mb-6`}>
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="w-6 h-6" />
                                    <h2 className="text-xl font-bold">PENGUMUMAN HASIL SELEKSI</h2>
                                </div>
                                <p className="text-sm mt-1 opacity-90">Ujian Mandiri ITH Tahun 2025</p>
                            </div>

                            {/* Status */}
                            <div className="text-center mb-6">
                                <h3 className="text-2xl font-bold mb-2">
                                    Selamat, Anda Dinyatakan <span className={isPassed ? 'text-green-600' : 'text-red-600'}>**{isPassed ? 'LULUS' : 'TIDAK LULUS'}**</span>
                                </h3>
                            </div>

                            {/* Participant Info */}
                            <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b">
                                <div>
                                    <p className="text-sm text-gray-500">Nama Peserta</p>
                                    <p className="font-semibold">: {biodata.full_name}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Nomor Peserta</p>
                                    <p className="font-semibold">: {biodata.exam_number}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Nilai</p>
                                    <p className="font-semibold text-lg">: {biodata.exam_score}</p>
                                </div>
                            </div>

                            {/* Acceptance Info (if passed) */}
                            {isPassed && biodata.accepted_prodi && (
                                <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6 mb-6">
                                    <div className="flex items-start gap-3">
                                        <div className="bg-green-600 rounded-full p-2 flex-shrink-0">
                                            <CheckCircle2 className="w-6 h-6 text-white" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-green-900 mb-1">KELULUSAN DITERIMA</h4>
                                            <p className="text-green-800 text-sm mb-3">
                                                Anda diterima sebagai calon mahasiswa baru Institut Teknologi Bacharuddin Jusuf Habibie pada program studi:
                                            </p>
                                            <p className="text-2xl font-bold text-green-700 mb-4">{biodata.accepted_prodi}</p>
                                            <p className="text-sm text-green-800">
                                                Selanjutnya, Anda wajib melakukan <strong>***Daftar Ulang***</strong> pada tanggal yang telah ditentukan.
                                                Silakan cetak surat ini dan ikuti petunjuk yang ada.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="flex gap-3">
                                {isPassed && (
                                    <Button
                                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-6"
                                        onClick={() => window.print()}
                                    >
                                        <Printer className="w-5 h-5 mr-2" />
                                        Cetak Surat Kelulusan
                                    </Button>
                                )}
                                <Button
                                    variant="outline"
                                    className="flex-1 py-6"
                                    onClick={() => router.get('/dashboard')}
                                >
                                    Kembali ke Beranda
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
