import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import AppLayout from '@/layouts/app-layout';
import { Head, router, useForm } from '@inertiajs/react';
import { CheckCircle, FileCheck, GraduationCap } from 'lucide-react';
import { useState } from 'react';

interface ReRegistrationProps {
    biodata: any;
}

export default function ReRegistration({ biodata }: ReRegistrationProps) {
    const [agreed, setAgreed] = useState(false);
    const { post, processing } = useForm();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!agreed) {
            alert('Silakan centang persetujuan terlebih dahulu');
            return;
        }
        post('/re-registration');
    };

    // If already completed
    if (biodata.re_registration_status === 'completed') {
        return (
            <AppLayout breadcrumbs={[{ title: 'Daftar Ulang', href: '/re-registration' }]}>
                <Head title="Daftar Ulang" />
                <div className="flex flex-col items-center justify-center min-h-[70vh] p-4">
                    <Card className="max-w-2xl w-full border-green-200">
                        <CardHeader className="text-center bg-green-50">
                            <div className="mx-auto bg-green-600 text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                                <CheckCircle className="w-8 h-8" />
                            </div>
                            <CardTitle className="text-2xl text-green-800">Daftar Ulang Selesai!</CardTitle>
                            <CardDescription className="text-green-700">
                                Proses daftar ulang telah berhasil diselesaikan
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-6 text-center">
                            <p className="text-gray-600 mb-4">
                                Informasi lebih lanjut akan dikirimkan melalui email. Silakan cek email Anda secara berkala.
                            </p>
                            <Button onClick={() => router.get('/dashboard')}>
                                Kembali ke Dashboard
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout breadcrumbs={[{ title: 'Daftar Ulang', href: '/re-registration' }]}>
            <Head title="Daftar Ulang" />

            <div className="flex flex-col items-center justify-center min-h-[75vh] p-4">
                <Card className="max-w-3xl w-full">
                    <CardHeader className="bg-gradient-to-r from-green-600 to-blue-600 text-white">
                        <div className="flex items-center gap-3">
                            <div className="bg-white/20 p-3 rounded-lg">
                                <GraduationCap className="w-8 h-8" />
                            </div>
                            <div>
                                <CardTitle className="text-2xl">Daftar Ulang Mahasiswa Baru</CardTitle>
                                <CardDescription className="text-green-100">
                                    Institut Teknologi Habibie (ITH) 2025
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>

                    <form onSubmit={handleSubmit}>
                        <CardContent className="pt-6 space-y-6">
                            {/* Congratulations */}
                            <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 text-center">
                                <CheckCircle className="w-16 h-16 mx-auto text-green-600 mb-3" />
                                <h3 className="text-xl font-bold text-green-800 mb-2">
                                    Selamat, {biodata.full_name}!
                                </h3>
                                <p className="text-green-700">
                                    Anda diterima di <strong>{biodata.accepted_prodi}</strong>
                                </p>
                            </div>

                            {/* Information */}
                            <div className="space-y-4">
                                <h3 className="font-bold text-lg flex items-center gap-2">
                                    <FileCheck className="w-5 h-5 text-blue-600" />
                                    Informasi Penting
                                </h3>

                                <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 space-y-3">
                                    <div className="flex items-start gap-3">
                                        <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm font-bold">1</div>
                                        <p className="text-sm text-blue-800">
                                            <strong>Nomor Ujian Anda:</strong> {biodata.exam_number} - Simpan untuk keperluan administrasi
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm font-bold">2</div>
                                        <p className="text-sm text-blue-800">
                                            <strong>Jadwal Daftar Ulang:</strong> Informasi lengkap akan dikirim via email dalam 1x24 jam
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm font-bold">3</div>
                                        <p className="text-sm text-blue-800">
                                            <strong>Dokumen yang Diperlukan:</strong> KTP, Ijazah asli, pas foto terbaru, surat keterangan sehat
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Agreement */}
                            <div className="border-2 border-gray-200 rounded-lg p-5">
                                <div className="flex items-start gap-3">
                                    <Checkbox
                                        id="agreement"
                                        checked={agreed}
                                        onCheckedChange={(checked) => setAgreed(checked as boolean)}
                                    />
                                    <label htmlFor="agreement" className="text-sm text-gray-700 leading-relaxed cursor-pointer">
                                        Saya <strong>{biodata.full_name}</strong> menyatakan bersedia untuk mengikuti
                                        seluruh proses daftar ulang dan memenuhi persyaratan yang telah ditetapkan oleh
                                        Institut Teknologi Habibie. Saya memahami bahwa informasi lebih lanjut akan
                                        dikirimkan melalui email yang terdaftar.
                                    </label>
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className="flex flex-col gap-3 pt-4">
                                <Button
                                    type="submit"
                                    disabled={processing || !agreed}
                                    className="w-full bg-green-600 hover:bg-green-700 h-12 text-base font-semibold"
                                >
                                    {processing ? 'Memproses...' : 'Konfirmasi Daftar Ulang'}
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => router.get('/dashboard')}
                                    disabled={processing}
                                    className="w-full"
                                >
                                    Kembali ke Dashboard
                                </Button>
                            </div>
                        </CardContent>
                    </form>
                </Card>
            </div>
        </AppLayout>
    );
}
