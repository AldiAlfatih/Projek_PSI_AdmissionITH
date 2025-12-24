import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Head, Link, useForm } from '@inertiajs/react';
import { Info } from 'lucide-react';
import { FormEventHandler } from 'react';

export default function Login({ status, canResetPassword }: { status?: string, canResetPassword?: boolean }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '2025001', // Default value from image
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/login', {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="flex min-h-screen w-full bg-white font-sans text-[#1b1b1b]">
            <Head title="Login Admission ITH" />

            {/* Left Side - Form */}
            <div className="flex w-full flex-col justify-center p-8 lg:w-1/2 lg:px-16 xl:px-24">
                <div className="mb-8">
                    {/* <img src="/Logo_Clean.png" alt="ITH Logo" className="h-16 w-auto" /> */}
                </div>

                <div className="mb-8">
                    <h1 className="mb-2 text-4xl font-bold text-[#1f4e5f]">Login</h1>
                </div>

                {/* Info Alert */}
                <div className="mb-8 rounded-lg bg-gray-50 p-4 border border-gray-100">
                    <p className="flex gap-2 text-sm font-medium text-gray-800">
                        <span className="mt-0.5"><Info className="h-4 w-4" /></span>
                        Silahkan login menggunakan Email (SNBP) atau Nomor Peserta / NISN.
                    </p>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="email" className="text-gray-700">Email/Nomor Peserta <span className="text-red-500">*</span></Label>
                        <div className="relative">
                            <Input
                                id="email"
                                type="text"
                                name="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="pl-3 py-6 bg-blue-50/30 border-gray-300 focus:border-[#1f4e5f] focus:ring-[#1f4e5f]"
                                required
                                autoFocus
                            />
                        </div>
                        {errors.email && <div className="text-sm text-red-500">{errors.email}</div>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="password" className="text-gray-700">Password <span className="text-red-500">*</span></Label>
                        <div className="relative">
                            <Input
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className="pl-3 py-6 bg-blue-50/30 border-gray-300 focus:border-[#1f4e5f] focus:ring-[#1f4e5f]"
                                required
                            />
                        </div>
                        {errors.password && <div className="text-sm text-red-500">{errors.password}</div>}
                    </div>

                    <div className="flex items-center space-x-2">
                        <Checkbox
                            id="remember"
                            name="remember"
                            checked={data.remember}
                            onCheckedChange={(checked) => setData('remember', checked as boolean)}
                            className="border-gray-400 text-[#1f4e5f]"
                        />
                        <Label htmlFor="remember" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-700">
                            Ingat Saya
                        </Label>
                    </div>

                    <div className="flex items-center gap-4 pt-2">
                        <Button type="submit" disabled={processing} className="bg-[#1865f2] hover:bg-[#1455cc] py-6 px-10 text-base rounded-lg w-auto min-w-[120px]">
                            Login
                        </Button>
                        <Link href="#" className="text-sm text-gray-400 hover:text-gray-600">
                            Login Using SSO
                        </Link>
                    </div>
                </form>
            </div>

            {/* Right Side - Image */}
            <div className="hidden w-1/2 bg-gray-100 lg:block relative overflow-hidden">
                <div className="absolute inset-0 bg-[#3b5d72]/20 z-10"></div>
                {/* Placeholder for building image */}
                <div className="absolute inset-0 bg-[url('/latar_ith.jpg')] bg-cover bg-center"></div>

                {/* Logo and Text Overlay */}
                <div className="absolute bottom-10 right-10 z-20 flex flex-col items-end text-right">
                    <div className="flex flex-col items-center">
                        <img src="/Logo_Clean.png" alt="ITH Logo" className="h-32 w-auto mb-4 drop-shadow-lg" />
                        <h2 className="text-2xl font-bold text-white drop-shadow-lg text-center leading-tight">
                            Institut Teknologi<br />Bacharuddin Jusuf Habibie
                        </h2>
                    </div>
                </div>
            </div>
        </div>
    );
}
