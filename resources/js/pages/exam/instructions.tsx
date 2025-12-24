import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Head, Link } from '@inertiajs/react';

export default function ExamInstructions() {
    return (
        <div className="min-h-screen bg-gray-50 font-sans text-[#1b1b1b]">
            <Head title="Petunjuk Ujian" />

            {/* Header */}
            <header className="bg-[#003366] text-white py-6 shadow-md">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-2xl font-bold">Petunjuk dan Tata Tertib Peserta Ujian</h1>
                </div>
            </header>

            {/* Content */}
            <main className="container mx-auto px-4 py-8 flex justify-center">
                <Card className="max-w-4xl w-full shadow-lg border-0">
                    <CardContent className="p-8 space-y-8">

                        {/* Petunjuk Section */}
                        <div>
                            <h2 className="text-xl font-bold text-[#003366] mb-4 border-b border-gray-200 pb-2">
                                Petunjuk Pengerjaan Ujian
                            </h2>
                            <ol className="list-decimal pl-5 space-y-2 text-gray-700 text-sm md:text-base">
                                <li>Penalaran Umum - 20 Soal - 25 Menit</li>
                                <li>Pemahaman Bacaan dan Menulis - 20 Soal - 20 Menit</li>
                                <li>Pengetahuan Kuantitatif - 15 Soal - 15 Menit</li>
                                <li>Pengetahuan dan Pemahaman Umum - 20 Soal - 15 Menit</li>
                                <li>Pengetahuan Bahasa Indonesia/Inggris - 20 Soal - 15 Menit</li>
                            </ol>
                        </div>

                        {/* Tata Tertib Section */}
                        <div>
                            <h2 className="text-xl font-bold text-[#003366] mb-4 border-b border-gray-200 pb-2">
                                Tata Tertib Peserta Ujian
                            </h2>
                            <ol className="list-decimal pl-5 space-y-2 text-gray-700 text-sm md:text-base">
                                <li>Peserta wajib mengisi data dengan benar sebelum memulai ujian.</li>
                                <li>Dilarang membuka tab/jendela lain selama ujian berlangsung.</li>
                                <li>Dilarang menggunakan kalkulator, buku, atau catatan.</li>
                                <li>Dilarang berkomunikasi dengan peserta lain selama ujian berlangsung.</li>
                                <li>Sistem akan otomatis menghentikan ujian saat waktu habis.</li>
                                <li>Setiap pelanggaran tata tertib dapat menyebabkan diskualifikasi.</li>
                            </ol>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                            <Link href="/exam/start">
                                <Button className="w-full sm:w-auto bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-6 px-8 text-lg rounded shadow-md uppercase">
                                    Mulai Pra-Test
                                </Button>
                            </Link>
                            <Link href="/exam/start">
                                <Button className="w-full sm:w-auto bg-[#1865f2] hover:bg-[#1455cc] text-white font-bold py-6 px-8 text-lg rounded shadow-md uppercase">
                                    Mulai Ujian
                                </Button>
                            </Link>
                        </div>

                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
