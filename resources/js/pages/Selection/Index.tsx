import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { FileText, UserPlus } from 'lucide-react';
import * as React from 'react';

export default function SelectionIndex() {
    const [processing, setProcessing] = React.useState<string | null>(null);

    const handleSelect = (type: 'mandiri' | 'snbp' | 'snbt') => {
        setProcessing(type);
        router.post('/selection', { selection_type: type }, {
            onFinish: () => setProcessing(null),
        });
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Pilih Jalur Seleksi', href: '/selection' }]}>
            <Head title="Pilih Jalur Seleksi" />

            <div className="flex flex-col items-center justify-center min-h-[80vh] p-4">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-[#1f4e5f] mb-2">Selamat Datang di Penerimaan Mahasiswa Baru</h1>
                    <p className="text-gray-600">Silakan pilih jalur pendaftaran Anda untuk melanjutkan.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl w-full">
                    {/* Kartu Seleksi Mandiri */}
                    <Card className="hover:shadow-lg transition-shadow border-t-4 border-t-[#1f4e5f]">
                        <CardHeader className="text-center">
                            <div className="mx-auto bg-[#1f4e5f] text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                                <UserPlus className="w-8 h-8" />
                            </div>
                            <CardTitle className="text-xl">Seleksi Mandiri ITH</CardTitle>
                            <CardDescription>Jalur seleksi mandiri tertulis oleh ITH.</CardDescription>
                        </CardHeader>
                        <CardContent className="text-center text-sm text-gray-500">
                            <p>Untuk peserta yang ingin mendaftar melalui jalur ujian mandiri yang diselenggarakan oleh Kampus.</p>
                        </CardContent>
                        <CardFooter className="flex justify-center pb-8">
                            <Button
                                className="bg-[#1f4e5f] hover:bg-[#163a47] w-full max-w-[200px]"
                                onClick={() => handleSelect('mandiri')}
                                disabled={!!processing}
                            >
                                {processing === 'mandiri' ? 'Memproses...' : 'Daftar Mandiri'}
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Kartu Registrasi Ulang */}
                    <Card className="hover:shadow-lg transition-shadow border-t-4 border-t-green-600">
                        <CardHeader className="text-center">
                            <div className="mx-auto bg-green-100 text-green-600 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                                <FileText className="w-8 h-8" />
                            </div>
                            <CardTitle className="text-xl">Registrasi SNBP/SNBT</CardTitle>
                            <CardDescription>Verifikasi data kelulusan Jalur Nasional.</CardDescription>
                        </CardHeader>
                        <CardContent className="text-center text-sm text-gray-500">
                            <p>Khusus bagi peserta yang telah dinyatakan LULUS melalui jalur SNBP atau SNBT.</p>
                        </CardContent>
                        <CardFooter className="flex justify-center pb-8">
                            <Button
                                className="bg-green-600 hover:bg-green-700 w-full max-w-[200px]"
                                onClick={() => handleSelect('snbp')}
                                disabled={!!processing}
                            >
                                {processing === 'snbp' ? 'Memproses...' : 'Registrasi Ulang'}
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
