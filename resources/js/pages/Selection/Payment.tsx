import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import AppLayout from '@/layouts/app-layout';
import { Head, router, useForm } from '@inertiajs/react';
import { Banknote, CheckCircle2, Copy, Upload } from 'lucide-react';

interface PaymentProps {
    biodata: any;
}

export default function SelectionPayment({ biodata }: PaymentProps) {
    const { toast } = useToast();
    const { data, setData, post, processing } = useForm({
        payment_proof: null as File | null,
    });

    const isPaid = biodata?.payment_status === 'paid';
    const isPending = biodata?.payment_status === 'pending';

    // Mock payment amount with unique code
    const baseAmount = 300000;
    const uniqueCode = 257; // Mock unique code
    const totalAmount = baseAmount + uniqueCode;

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        toast({
            title: "Tersalin!",
            description: "Nomor rekening telah disalin ke clipboard.",
            duration: 2000
        });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setData('payment_proof', e.target.files[0]);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!data.payment_proof) {
            toast({
                title: "Bukti Transfer Diperlukan",
                description: "Silakan upload bukti transfer terlebih dahulu.",
                variant: "destructive"
            });
            return;
        }

        post('/payment/confirm', {
            forceFormData: true,
            onSuccess: () => {
                toast({
                    title: "Konfirmasi Diterima!",
                    description: "Menunggu verifikasi operator. Cek dashboard secara berkala.",
                    duration: 4000
                });
                setTimeout(() => router.get('/dashboard'), 2000);
            }
        });
    };

    // If already paid, show success status
    if (isPaid) {
        return (
            <AppLayout breadcrumbs={[{ title: 'Pembayaran Seleksi Mandiri', href: '/payment' }]}>
                <Head title="Pembayaran" />

                <div className="flex flex-col items-center justify-center min-h-[80vh] p-4">
                    <Card className="max-w-2xl w-full border-green-200">
                        <CardHeader className="text-center border-b bg-gradient-to-br from-green-50 to-blue-50">
                            <div className="mx-auto bg-gradient-to-br from-green-600 to-blue-600 text-white p-4 rounded-full w-20 h-20 flex items-center justify-center mb-4 shadow-lg">
                                <CheckCircle2 className="w-10 h-10" />
                            </div>
                            <CardTitle className="text-2xl text-green-800">Pembayaran Terverifikasi!</CardTitle>
                            <CardDescription className="text-base text-green-700">
                                Pembayaran Anda telah dikonfirmasi oleh operator
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 space-y-3">
                                <div className="flex justify-between items-center border-b border-green-200 pb-3">
                                    <span className="text-sm text-gray-600">Nomor Ujian</span>
                                    <span className="font-mono font-bold text-lg text-green-700">
                                        {biodata?.exam_number || 'Sedang diproses...'}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center border-b border-green-200 pb-3">
                                    <span className="text-sm text-gray-600">Total Dibayar</span>
                                    <span className="font-bold text-green-700">
                                        Rp {totalAmount.toLocaleString('id-ID')}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-600">Status</span>
                                    <span className="px-3 py-1 bg-green-600 text-white text-xs font-bold rounded-full">
                                        LUNAS ✓
                                    </span>
                                </div>
                            </div>

                            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                <p className="text-sm text-blue-800">
                                    ℹ️ <strong>Langkah Selanjutnya:</strong><br />
                                    Silakan kembali ke Dashboard untuk melihat informasi ujian dan jadwal Anda.
                                </p>
                            </div>
                        </CardContent>
                        <CardFooter className="flex gap-3 border-t pt-6 bg-gray-50/50">
                            <Button
                                className="w-full bg-green-600 hover:bg-green-700"
                                onClick={() => router.get('/dashboard')}
                            >
                                Kembali ke Dashboard
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </AppLayout>
        );
    }

    // If pending, show waiting status
    if (isPending) {
        return (
            <AppLayout breadcrumbs={[{ title: 'Pembayaran Seleksi Mandiri', href: '/payment' }]}>
                <Head title="Pembayaran" />

                <div className="flex flex-col items-center justify-center min-h-[80vh] p-4">
                    <Card className="max-w-2xl w-full border-blue-200">
                        <CardHeader className="text-center border-b bg-gradient-to-br from-blue-50 to-purple-50">
                            <div className="mx-auto bg-gradient-to-br from-blue-600 to-purple-600 text-white p-4 rounded-full w-20 h-20 flex items-center justify-center mb-4 shadow-lg animate-pulse">
                                <Upload className="w-10 h-10" />
                            </div>
                            <CardTitle className="text-2xl text-blue-800">Menunggu Verifikasi</CardTitle>
                            <CardDescription className="text-base text-blue-700">
                                Bukti pembayaran Anda sedang diverifikasi operator
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 text-center">
                                <p className="text-blue-800 mb-4">
                                    📄 <strong>Bukti transfer telah diupload</strong>
                                </p>
                                <p className="text-sm text-blue-700">
                                    Operator akan memverifikasi pembayaran Anda dalam 1x24 jam.<br />
                                    Silakan cek dashboard secara berkala untuk update status.
                                </p>
                            </div>
                        </CardContent>
                        <CardFooter className="flex gap-3 border-t pt-6 bg-gray-50/50">
                            <Button
                                variant="outline"
                                className="w-full"
                                onClick={() => router.get('/dashboard')}
                            >
                                Kembali ke Dashboard
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </AppLayout>
        );
    }

    // If not paid yet, show payment form with proof upload
    return (
        <AppLayout breadcrumbs={[{ title: 'Pembayaran Seleksi Mandiri', href: '/payment' }]}>
            <Head title="Pembayaran" />

            <div className="flex flex-col items-center justify-center min-h-[80vh] p-4">
                <Card className="max-w-2xl w-full">
                    <CardHeader className="text-center border-b bg-gradient-to-br from-blue-50 to-green-50">
                        <div className="mx-auto bg-gradient-to-br from-blue-600 to-green-600 text-white p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4 shadow-lg">
                            <Banknote className="w-8 h-8" />
                        </div>
                        <CardTitle className="text-2xl text-gray-800">Pembayaran Biaya Pendaftaran</CardTitle>
                        <CardDescription className="text-base">Jalur Seleksi Mandiri ITH 2025</CardDescription>
                    </CardHeader>

                    <form onSubmit={handleSubmit}>
                        <CardContent className="space-y-6 pt-6">
                            {/* Total Amount */}
                            <div className="bg-gradient-to-r from-blue-50 to-green-50 border-2 border-blue-200 rounded-xl p-6 text-center">
                                <p className="text-sm text-gray-600 mb-2">Total Pembayaran</p>
                                <p className="text-4xl font-bold text-blue-700">
                                    Rp {totalAmount.toLocaleString('id-ID')}
                                </p>
                                <p className="text-xs text-gray-500 mt-1">
                                    (Rp 300.000 + Kode Unik Rp {uniqueCode})
                                </p>
                            </div>

                            {/* Payment Instructions */}
                            <div className="space-y-4">
                                <h3 className="font-bold text-gray-700 text-center mb-4">Transfer ke Rekening Berikut:</h3>

                                <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
                                    <div className="bg-gray-50 px-4 py-2 border-b">
                                        <p className="text-xs text-gray-500 font-semibold">BANK TUJUAN</p>
                                    </div>
                                    <div className="px-4 py-3">
                                        <p className="font-bold text-lg">Bank BTN</p>
                                    </div>
                                </div>

                                <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
                                    <div className="bg-gray-50 px-4 py-2 border-b">
                                        <p className="text-xs text-gray-500 font-semibold">NOMOR REKENING</p>
                                    </div>
                                    <div className="px-4 py-3 flex items-center justify-between">
                                        <p className="font-mono font-bold text-xl">1234567890123</p>
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={() => copyToClipboard('1234567890123')}
                                        >
                                            <Copy className="h-4 w-4 mr-1" /> Salin
                                        </Button>
                                    </div>
                                </div>

                                <div className="border-2 border-gray-200 rounded-lg overflow-hidden">
                                    <div className="bg-gray-50 px-4 py-2 border-b">
                                        <p className="text-xs text-gray-500 font-semibold">ATAS NAMA</p>
                                    </div>
                                    <div className="px-4 py-3">
                                        <p className="font-bold">{biodata?.full_name || 'Belum diisi'}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Upload Proof */}
                            <div className="border-2 border-dashed border-blue-300 rounded-xl p-6 bg-blue-50/50">
                                <Label htmlFor="payment_proof" className="block text-center mb-4">
                                    <Upload className="w-12 h-12 mx-auto mb-2 text-blue-600" />
                                    <span className="font-bold text-lg text-blue-800">Upload Bukti Transfer</span>
                                    <p className="text-sm text-blue-600 mt-1">Format: JPG, PNG, PDF (Max 2MB)</p>
                                </Label>
                                <Input
                                    id="payment_proof"
                                    type="file"
                                    accept="image/*,.pdf"
                                    onChange={handleFileChange}
                                    className="cursor-pointer"
                                    required
                                />
                                {data.payment_proof && (
                                    <p className="text-sm text-green-600 mt-2 text-center">
                                        ✓ File terpilih: {data.payment_proof.name}
                                    </p>
                                )}
                            </div>

                            {/* Important Notes */}
                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                                <p className="text-sm text-yellow-800 font-semibold mb-2">⚠️ Penting:</p>
                                <ul className="text-sm text-yellow-700 space-y-1 list-disc pl-5">
                                    <li>Transfer <strong>tepat</strong> sejumlah Rp {totalAmount.toLocaleString('id-ID')}</li>
                                    <li><strong>Upload bukti transfer yang jelas</strong></li>
                                    <li>Operator akan memverifikasi dalam 1x24 jam</li>
                                </ul>
                            </div>
                        </CardContent>
                        <CardFooter className="flex flex-col gap-3 border-t pt-6 bg-gray-50/50">
                            <Button
                                type="submit"
                                className="w-full bg-green-600 hover:bg-green-700 h-12 text-base font-semibold shadow-lg"
                                disabled={processing || !data.payment_proof}
                            >
                                {processing ? (
                                    "Mengirim..."
                                ) : (
                                    <>
                                        <CheckCircle2 className="mr-2 h-5 w-5" />
                                        Kirim Bukti Transfer
                                    </>
                                )}
                            </Button>
                            <Button
                                type="button"
                                variant="ghost"
                                className="w-full text-gray-500"
                                onClick={() => router.get('/dashboard')}
                                disabled={processing}
                            >
                                Kembali ke Dashboard
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        </AppLayout>
    );
}
