import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Head, useForm } from '@inertiajs/react';
import { Monitor, Users } from 'lucide-react';
import { useState } from 'react';

interface SelectModeProps {
    biodata: any;
}

export default function SelectMode({ biodata }: SelectModeProps) {
    const [selectedMode, setSelectedMode] = useState<string>('');

    const { data, setData, post, processing } = useForm({
        exam_mode: ''
    });

    const handleModeClick = (mode: string) => {
        setSelectedMode(mode);
        setData('exam_mode', mode);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!data.exam_mode) {
            alert('Pilih mode ujian terlebih dahulu');
            return;
        }

        post('/exam/mode');
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Pilih Mode Ujian', href: '/exam/mode' }]}>
            <Head title="Pilih Mode Ujian" />

            <div className="flex flex-col items-center justify-center min-h-[75vh] p-4">
                <form onSubmit={handleSubmit} className="w-full max-w-4xl">
                    <Card>
                        <CardHeader className="text-center">
                            <CardTitle className="text-3xl">Pilih Mode Ujian Anda</CardTitle>
                            <CardDescription className="text-base">
                                Pilih apakah Anda ingin mengikuti ujian secara <strong>Online</strong> atau <strong>Offline</strong>
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-6">
                            {/* Warning */}
                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                                <p className="text-sm text-yellow-800">
                                    ⚠️ <strong>Perhatian:</strong> Pastikan pilihan Anda sudah benar. Setelah dikonfirmasi, mode ujian tidak dapat diubah lagi.
                                </p>
                            </div>

                            {/* Mode Selection */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Online */}
                                <button
                                    type="button"
                                    onClick={() => handleModeClick('online')}
                                    className={`p-6 border-2 rounded-xl transition-all ${selectedMode === 'online'
                                            ? 'border-blue-600 bg-blue-50 shadow-lg'
                                            : 'border-gray-200 hover:border-blue-300'
                                        }`}
                                >
                                    <div className="text-center space-y-3">
                                        <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center ${selectedMode === 'online' ? 'bg-blue-600' : 'bg-blue-100'
                                            }`}>
                                            <Monitor className={`w-8 h-8 ${selectedMode === 'online' ? 'text-white' : 'text-blue-600'}`} />
                                        </div>
                                        <h3 className="text-xl font-bold">Ujian Online</h3>
                                        <p className="text-sm text-gray-600">
                                            Ikuti ujian dari rumah atau mana saja dengan koneksi internet
                                        </p>
                                        <div className="text-left space-y-1 text-sm mt-4 bg-white rounded p-3">
                                            <p>📅 <strong>Jadwal:</strong> Ditentukan sistem</p>
                                            <p>📍 <strong>Lokasi:</strong> Online via Platform ITH</p>
                                            <p>💻 <strong>Perangkat:</strong> Laptop/PC + Webcam</p>
                                        </div>
                                    </div>
                                </button>

                                {/* Offline */}
                                <button
                                    type="button"
                                    onClick={() => handleModeClick('offline')}
                                    className={`p-6 border-2 rounded-xl transition-all ${selectedMode === 'offline'
                                            ? 'border-purple-600 bg-purple-50 shadow-lg'
                                            : 'border-gray-200 hover:border-purple-300'
                                        }`}
                                >
                                    <div className="text-center space-y-3">
                                        <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center ${selectedMode === 'offline' ? 'bg-purple-600' : 'bg-purple-100'
                                            }`}>
                                            <Users className={`w-8 h-8 ${selectedMode === 'offline' ? 'text-white' : 'text-purple-600'}`} />
                                        </div>
                                        <h3 className="text-xl font-bold">Ujian Offline</h3>
                                        <p className="text-sm text-gray-600">
                                            Datang langsung ke kampus untuk mengikuti ujian
                                        </p>
                                        <div className="text-left space-y-1 text-sm mt-4 bg-white rounded p-3">
                                            <p>📅 <strong>Jadwal:</strong> Ditentukan sistem</p>
                                            <p>📍 <strong>Lokasi:</strong> Ruang Ujian - Kampus ITH</p>
                                            <p>📝 <strong>Persyaratan:</strong> Bawa KTP & Kartu Peserta</p>
                                        </div>
                                    </div>
                                </button>
                            </div>

                            {/* Info */}
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                <p className="text-sm text-blue-800">
                                    ℹ️ Setelah memilih mode ujian, sistem akan <strong>secara otomatis menentukan</strong> jadwal dan kelas ujian Anda berdasarkan ketersediaan.
                                </p>
                            </div>

                            {/* Submit Button */}
                            <div className="flex gap-3">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => window.history.back()}
                                    className="flex-1"
                                    disabled={processing}
                                >
                                    Kembali
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={!data.exam_mode || processing}
                                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                                >
                                    {processing ? 'Memproses...' : 'Konfirmasi Pilihan'}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}
