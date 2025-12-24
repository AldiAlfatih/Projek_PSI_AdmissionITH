import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { BarChart3, Settings, Shield, Users } from 'lucide-react';

export default function AdminDashboard() {
    return (
        <AppLayout breadcrumbs={[{ title: 'Dashboard Admin', href: '/dashboard' }]}>
            <Head title="Dashboard Admin" />

            <div className="flex flex-col gap-6 p-4 md:p-6 w-full max-w-7xl mx-auto">
                {/* Header */}
                <div className="bg-gradient-to-r from-purple-600 to-indigo-800 text-white rounded-xl p-6 shadow-lg">
                    <h1 className="text-3xl font-bold mb-2">Dashboard Administrator</h1>
                    <p className="text-purple-100">Kelola sistem, pengguna, dan konfigurasi</p>
                </div>

                {/* Quick Actions Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="cursor-pointer hover:shadow-lg transition-shadow border-l-4 border-l-blue-500">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="flex items-center gap-2">
                                        <Users className="h-5 w-5 text-blue-600" />
                                        User Management
                                    </CardTitle>
                                    <CardDescription className="mt-2">
                                        Kelola operator, peserta, dan roles
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-gray-600">
                                • Tambah / Edit Operator<br />
                                • View Semua Users<br />
                                • Assign Roles
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="cursor-pointer hover:shadow-lg transition-shadow border-l-4 border-l-green-500">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="flex items-center gap-2">
                                        <Settings className="h-5 w-5 text-green-600" />
                                        System Configuration
                                    </CardTitle>
                                    <CardDescription className="mt-2">
                                        Konfigurasi sistem dan pengaturan
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-gray-600">
                                • Exam Schedule Management<br />
                                • Program Studi Settings<br />
                                • Selection Path Config
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="cursor-pointer hover:shadow-lg transition-shadow border-l-4 border-l-purple-500">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="flex items-center gap-2">
                                        <BarChart3 className="h-5 w-5 text-purple-600" />
                                        Analytics & Reports
                                    </CardTitle>
                                    <CardDescription className="mt-2">
                                        Statistik dan laporan registrasi
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-gray-600">
                                • Registration Statistics<br />
                                • Payment Revenue Tracking<br />
                                • Exam Participation Rates
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="cursor-pointer hover:shadow-lg transition-shadow border-l-4 border-l-red-500">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="flex items-center gap-2">
                                        <Shield className="h-5 w-5 text-red-600" />
                                        Security & Audit
                                    </CardTitle>
                                    <CardDescription className="mt-2">
                                        Log aktivitas dan keamanan sistem
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-gray-600">
                                • Activity Logs<br />
                                • User Access History<br />
                                • System Audit Trail
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Info Card */}
                <Card className="bg-blue-50 border-blue-200">
                    <CardHeader>
                        <CardTitle className="text-blue-800">ℹ️ Admin Dashboard</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-blue-700">
                            Dashboard admin saat ini menampilkan menu utama. Fitur-fitur detail (User Management, Analytics, dll)
                            dapat dikembangkan lebih lanjut sesuai kebutuhan.
                        </p>
                        <p className="text-sm text-blue-700 mt-2">
                            <strong>Perbedaan dengan Operator:</strong><br />
                            • Admin: Fokus pada management sistem dan user<br />
                            • Operator: Fokus pada verifikasi biodata dan payment
                        </p>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
