import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Head, Link } from '@inertiajs/react';
import { FileText, Instagram, Mail, MapPin, Menu, Phone, UserPlus, X } from 'lucide-react';
import { useState } from 'react';

export default function Welcome() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-white flex flex-col">
            <Head title="Admission ITH - Portal Penerimaan Mahasiswa Baru" />

            {/* Header */}
            <header className="bg-white/95 backdrop-blur-sm border-b shadow-sm sticky top-0 z-50 transition-all">
                <div className="container mx-auto px-4 py-3">
                    <div className="flex justify-between items-center">
                        {/* Logo */}
                        <div className="flex items-center gap-3">
                            <img src="/Logo_Clean.png" alt="ITH Logo" className="h-10 md:h-12 w-auto" />
                            <div className="hidden md:block">
                                <h1 className="text-lg font-bold text-teal-700 leading-none">ADMISSION ITH</h1>
                                <p className="text-[10px] text-orange-600 font-bold tracking-wider mt-1">PORTAL PENERIMAAN MAHASISWA BARU</p>
                            </div>
                        </div>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-1 bg-gray-100/50 rounded-full px-1.5 py-1.5 border border-gray-200">
                            <a href="#beranda" className="px-5 py-2 rounded-full bg-teal-700 text-white text-sm font-medium shadow-sm transition-all hover:shadow-md">Beranda</a>
                            <a href="#program-studi" className="px-5 py-2 rounded-full text-sm text-gray-600 hover:text-teal-700 hover:bg-white font-medium transition-all">Program Studi</a>
                            <a href="#info" className="px-5 py-2 rounded-full text-sm text-gray-600 hover:text-teal-700 hover:bg-white font-medium transition-all">Info Pendaftaran</a>
                            <a href="#hasil" className="px-5 py-2 rounded-full text-sm text-gray-600 hover:text-teal-700 hover:bg-white font-medium transition-all">Hasil Seleksi</a>
                        </nav>

                        {/* Login Button */}
                        <div className="hidden lg:flex items-center">
                            <Link href="/login">
                                <Button className="bg-orange-600 hover:bg-orange-700 text-white rounded-full px-6 py-2 shadow-md hover:shadow-lg transition-all flex items-center gap-2 group">
                                    Login Peserta
                                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                                    </svg>
                                </Button>
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2 text-gray-600 hover:text-teal-700">
                            {isMenuOpen ? <X /> : <Menu />}
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    {isMenuOpen && (
                        <div className="lg:hidden mt-4 pb-4 border-t pt-4 animate-in slide-in-from-top-2">
                            <div className="flex flex-col gap-2">
                                <a href="#beranda" className="px-4 py-2 bg-teal-50 text-teal-700 font-semibold rounded-lg">Beranda</a>
                                <a href="#program-studi" className="px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">Program Studi</a>
                                <a href="#info" className="px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">Info Pendaftaran</a>
                                <a href="#hasil" className="px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">Hasil Seleksi</a>
                                <div className="pt-2 border-t mt-2">
                                    <Link href="/login" className="w-full">
                                        <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white justify-center">
                                            Login Peserta
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </header>

            {/* Hero Section */}
            <section id="beranda" className="relative h-[500px] bg-gradient-to-br from-teal-800 to-teal-600 overflow-hidden">
                {/* Background image */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('/latar_ith.jpg')" }}
                >
                    <div className="absolute inset-0 bg-teal-900/70"></div>
                </div>

                <div className="relative container mx-auto px-4 h-full flex flex-col items-center justify-center text-center text-white">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Penerimaan Mahasiswa Baru</h1>
                    <p className="text-lg md:text-xl mb-16 text-teal-50">Institut Teknologi Bacharuddin Jusuf Habibie</p>

                    {/* Floating Card */}
                    <Card className="w-full max-w-2xl bg-white shadow-2xl transform translate-y-12">
                        <CardContent className="p-8 text-center">
                            <h2 className="text-2xl font-bold text-teal-700 mb-3">Jalur Seleksi Mandiri ITH 2025</h2>
                            <p className="text-gray-600 mb-6 text-sm">Ayo bergabung menjadi mahasiswa teknik pertama di Parepare!</p>
                            <Link href="/register">
                                <Button className="bg-teal-700 hover:bg-teal-800 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-lg">
                                    Registrasi →
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* Jalur Pendaftaran */}
            <section className="pt-32 pb-16 bg-gray-50">
                <div className="container mx-auto px-4 max-w-5xl">
                    <h2 className="text-3xl font-bold text-center text-teal-700 mb-12">Pilih Jalur Pendaftaran Anda</h2>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Seleksi Mandiri */}
                        <Card className="hover:shadow-xl transition-shadow">
                            <CardContent className="p-10 text-center">
                                <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <UserPlus className="w-8 h-8 text-teal-700" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">Seleksi Mandiri ITH</h3>
                                <p className="text-gray-500 text-sm mb-8">Jalur seleksi mandiri tertulis oleh ITH.</p>
                                <Link href="/register">
                                    <Button className="bg-teal-700 hover:bg-teal-800 text-white rounded-full px-8 py-3">
                                        Daftar Mandiri
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>

                        {/* SNBP/SNBT */}
                        <Card className="hover:shadow-xl transition-shadow">
                            <CardContent className="p-10 text-center">
                                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <FileText className="w-8 h-8 text-green-700" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">Registrasi SNBP/SNBT</h3>
                                <p className="text-gray-500 text-sm mb-8">Verifikasi data kelulusan Jalur Nasional.</p>
                                <Button className="bg-green-700 hover:bg-green-800 text-white rounded-full px-8 py-3" disabled>
                                    Segera Dibuka
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Info Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <Card className="max-w-4xl mx-auto border-2 border-teal-100">
                        <CardContent className="p-8">
                            <h3 className="text-2xl font-bold text-teal-700 mb-6 text-center">Informasi Lebih Lanjut</h3>
                            <div className="grid md:grid-cols-3 gap-6 text-center">
                                <div>
                                    <MapPin className="w-8 h-8 text-teal-600 mx-auto mb-3" />
                                    <p className="text-sm font-semibold">Cappa Galung, Kec. Bacukiki Bar</p>
                                    <p className="text-sm text-gray-600">Kota Parepare, Sulawesi Selatan 91125</p>
                                </div>
                                <div>
                                    <Phone className="w-8 h-8 text-teal-600 mx-auto mb-3" />
                                    <p className="text-sm font-semibold">089651635234</p>
                                </div>
                                <div>
                                    <Mail className="w-8 h-8 text-teal-600 mx-auto mb-3" />
                                    <p className="text-sm font-semibold">admin@ith.ac.id</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-teal-800 text-white py-12">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <h4 className="font-bold mb-4">Tentang</h4>
                            <ul className="space-y-2 text-sm text-teal-100">
                                <li><a href="#" className="hover:text-white">Tentang ITH</a></li>
                                <li><a href="#" className="hover:text-white">Organisasi</a></li>
                                <li><a href="#" className="hover:text-white">Fakultas</a></li>
                                <li><a href="#" className="hover:text-white">Akademik</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Fasilitas</h4>
                            <ul className="space-y-2 text-sm text-teal-100">
                                <li><a href="#" className="hover:text-white">Perpustakaan</a></li>
                                <li><a href="#" className="hover:text-white">Pusat Bahasa</a></li>
                                <li><a href="#" className="hover:text-white">Akademik</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Layanan</h4>
                            <ul className="space-y-2 text-sm text-teal-100">
                                <li><a href="#" className="hover:text-white">Jurnal ITH</a></li>
                                <li><a href="#" className="hover:text-white">Proceeding</a></li>
                                <li><a href="#" className="hover:text-white">Citation Index</a></li>
                                <li><a href="#" className="hover:text-white">Research Output</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Informasi Umum</h4>
                            <ul className="space-y-2 text-sm text-teal-100">
                                <li><a href="#" className="hover:text-white">Program Studi</a></li>
                                <li><a href="#" className="hover:text-white">Akreditasi</a></li>
                                <li><a href="#" className="hover:text-white">Event & Berita</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-teal-600 pt-8">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            <div className="flex items-center gap-4">
                                <MapPin className="w-4 h-4" />
                                <span className="text-sm">Cappa Galung, Parepare, Sulawesi Selatan 91125</span>
                            </div>
                            <div className="flex items-center gap-6">
                                <a href="tel:089651635234" className="flex items-center gap-2 text-sm hover:text-teal-200">
                                    <Phone className="w-4 h-4" />
                                    089651635234
                                </a>
                                <a href="mailto:admin@ith.ac.id" className="flex items-center gap-2 text-sm hover:text-teal-200">
                                    <Mail className="w-4 h-4" />
                                    admin@ith.ac.id
                                </a>
                                <a href="https://instagram.com/ith.campus" className="flex items-center gap-2 text-sm hover:text-teal-200">
                                    <Instagram className="w-4 h-4" />
                                    @ith.campus
                                </a>
                            </div>
                        </div>
                        <div className="text-center mt-6 text-sm text-teal-200">
                            © {new Date().getFullYear()} Admission Institut Teknologi B.J. Habibie. Seluruh Hak Cipta Dilindungi.
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
