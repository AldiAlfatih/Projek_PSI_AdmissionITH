import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordConfirmation, setShowPasswordConfirmation] = useState(false);
    const [agreedToTerms, setAgreedToTerms] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        if (!agreedToTerms) {
            alert('Anda harus menyetujui syarat dan ketentuan');
            return;
        }

        post('/register', {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Registrasi - Seleksi Mandiri" />

            <div
                className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
                style={{ backgroundImage: "url('/latar_ith.jpg')" }}
            >
                {/* Background overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal-900/90 to-blue-900/90"></div>

                <Card className="w-full max-w-md shadow-2xl border-0 relative z-10">
                    <CardContent className="p-8">
                        {/* Logo & Title */}
                        <div className="text-center mb-8">
                            <img src="/Logo_Clean.png" alt="ITH Logo" className="h-16 mx-auto mb-4" />
                            <h1 className="text-2xl font-bold text-teal-700 mb-2">Registrasi</h1>
                            <p className="text-sm text-gray-600">Seleksi Mandiri</p>
                        </div>

                        {/* Info Boxes */}
                        <div className="space-y-3 mb-6">
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm">
                                <p className="text-blue-800">
                                    <strong>📖 Baca Informasi Registrasi</strong>
                                </p>
                                <p className="text-blue-700 text-xs mt-1">
                                    Pastikan Anda membaca syarat dan ketentuan sebelum mendaftar.
                                </p>
                            </div>
                            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm">
                                <p className="text-amber-800">
                                    <strong>📋 Baca Informasi Metode Seleksi</strong>
                                </p>
                                <p className="text-amber-700 text-xs mt-1">
                                    Pahami metode seleksi yang akan digunakan.
                                </p>
                            </div>
                        </div>

                        {/* Registration Form */}
                        <form onSubmit={submit} className="space-y-4">
                            <div>
                                <Label htmlFor="name">Nama Lengkap *</Label>
                                <Input
                                    id="name"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    required
                                    className="mt-1"
                                    placeholder="Masukkan nama lengkap"
                                />
                                {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name}</p>}
                            </div>

                            <div>
                                <Label htmlFor="email">Email *</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    required
                                    className="mt-1"
                                    placeholder="contoh@email.com"
                                />
                                {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email}</p>}
                            </div>

                            <div>
                                <Label htmlFor="password">Password *</Label>
                                <div className="relative mt-1">
                                    <Input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        required
                                        placeholder="Minimal 8 karakter"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                                    >
                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                                {errors.password && <p className="text-sm text-red-600 mt-1">{errors.password}</p>}
                            </div>

                            <div>
                                <Label htmlFor="password_confirmation">Konfirmasi Password *</Label>
                                <div className="relative mt-1">
                                    <Input
                                        id="password_confirmation"
                                        type={showPasswordConfirmation ? 'text' : 'password'}
                                        value={data.password_confirmation}
                                        onChange={(e) => setData('password_confirmation', e.target.value)}
                                        required
                                        placeholder="Ulangi password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPasswordConfirmation(!showPasswordConfirmation)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                                    >
                                        {showPasswordConfirmation ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>

                            {/* Terms Checkbox */}
                            <div className="flex items-start gap-3 py-3">
                                <Checkbox
                                    id="terms"
                                    checked={agreedToTerms}
                                    onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
                                />
                                <label htmlFor="terms" className="text-sm text-gray-700 leading-relaxed cursor-pointer">
                                    Saya telah membaca <strong>Informasi Registrasi</strong> dan <strong>Metode Seleksi</strong> di atas.
                                </label>
                            </div>

                            {/* Submit Button */}
                            <Button
                                type="submit"
                                disabled={processing || !agreedToTerms}
                                className="w-full bg-teal-700 hover:bg-teal-800 text-white py-6 text-base font-semibold"
                            >
                                {processing ? 'Memproses...' : 'Mulai Registrasi'}
                            </Button>
                        </form>

                        {/* Login Link */}
                        <div className="mt-6 text-center text-sm text-gray-600">
                            Sudah punya akun?{' '}
                            <Link href="/login" className="text-teal-700 hover:text-teal-800 font-semibold">
                                Login di sini
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
