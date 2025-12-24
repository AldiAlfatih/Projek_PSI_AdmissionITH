import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { ArrowRight, Check, Clock, CreditCard, FileCheck, Monitor, Users } from 'lucide-react';

interface Applicant {
    id: number;
    user_id: number;
    full_name: string;
    nik: string;
    school_origin: string;
    status: 'submitted' | 'verified' | 'rejected';
    payment_status: 'unpaid' | 'pending' | 'paid';
    exam_number: string | null;
    created_at: string;
    updated_at: string;
}

interface OperatorDashboardProps {
    applicants: Applicant[];
    stats: {
        total_applicants: number;
        verified: number;
        pending_verification: number;
        rejected: number;
        pending_payment: number;
        paid: number;
        online_exam: number;
        offline_exam: number;
    };
}

export default function OperatorDashboard({ applicants, stats }: OperatorDashboardProps) {
    // Get recent submissions (last 5)
    const recentBiodataSubmissions = applicants
        .filter(a => a.status === 'submitted')
        .slice(0, 5);

    const recentPaymentPending = applicants
        .filter(a => a.payment_status === 'pending')
        .slice(0, 5);

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'verified':
                return <Badge className="bg-green-500">Verified</Badge>;
            case 'rejected':
                return <Badge className="bg-red-500">Rejected</Badge>;
            default:
                return <Badge className="bg-yellow-500">Pending</Badge>;
        }
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Dashboard Operator', href: '/dashboard' }]}>
            <Head title="Dashboard Operator" />

            <div className="flex flex-col gap-6 p-4 md:p-6 w-full max-w-7xl mx-auto">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-6 shadow-lg">
                    <h1 className="text-3xl font-bold mb-2">Dashboard Operator</h1>
                    <p className="text-blue-100">Overview sistem pendaftaran dan verifikasi</p>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Pendaftar</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_applicants}</div>
                            <p className="text-xs text-muted-foreground">
                                {stats.verified} verified, {stats.pending_verification} pending
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pending Verifikasi</CardTitle>
                            <Clock className="h-4 w-4 text-yellow-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-yellow-600">{stats.pending_verification}</div>
                            <p className="text-xs text-muted-foreground">Biodata menunggu verifikasi</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pending Payment</CardTitle>
                            <CreditCard className="h-4 w-4 text-blue-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-blue-600">{stats.pending_payment}</div>
                            <p className="text-xs text-muted-foreground">{stats.paid} sudah lunas</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Mode Ujian</CardTitle>
                            <Monitor className="h-4 w-4 text-green-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.online_exam + stats.offline_exam}</div>
                            <p className="text-xs text-muted-foreground">
                                🖥️ {stats.online_exam} • 🏫 {stats.offline_exam}
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Activities */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Recent Biodata Submissions */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle>Recent Biodata Submissions</CardTitle>
                                    <CardDescription>5 submisi terbaru menunggu verifikasi</CardDescription>
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => router.get('/operator/biodata')}
                                >
                                    View All <ArrowRight className="w-4 h-4 ml-1" />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {recentBiodataSubmissions.length === 0 ? (
                                <p className="text-center text-gray-500 py-8">Tidak ada biodata pending</p>
                            ) : (
                                <div className="space-y-3">
                                    {recentBiodataSubmissions.map((applicant) => (
                                        <div key={applicant.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                                            <div className="flex-1">
                                                <p className="font-medium">{applicant.full_name}</p>
                                                <p className="text-sm text-gray-500">{applicant.school_origin}</p>
                                            </div>
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => router.post(`/biodata/${applicant.id}/verify`)}
                                            >
                                                <Check className="w-4 h-4 mr-1" /> Verify
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Recent Payment Pending */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle>Recent Payment Pending</CardTitle>
                                    <CardDescription>5 pembayaran menunggu verifikasi</CardDescription>
                                </div>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => router.get('/operator/payment')}
                                >
                                    View All <ArrowRight className="w-4 h-4 ml-1" />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {recentPaymentPending.length === 0 ? (
                                <p className="text-center text-gray-500 py-8">Tidak ada payment pending</p>
                            ) : (
                                <div className="space-y-3">
                                    {recentPaymentPending.map((applicant) => (
                                        <div key={applicant.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                                            <div className="flex-1">
                                                <p className="font-medium">{applicant.full_name}</p>
                                                <p className="text-sm text-gray-500">NIK: {applicant.nik}</p>
                                            </div>
                                            <Button
                                                size="sm"
                                                className="bg-green-600 hover:bg-green-700"
                                                onClick={() => router.post(`/payment/${applicant.id}/verify`)}
                                            >
                                                <Check className="w-4 h-4 mr-1" /> Verify
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Quick Actions */}
                <Card>
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                        <CardDescription>Akses cepat ke fitur verifikasi</CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Button
                            className="h-20 flex-col gap-2"
                            variant="outline"
                            onClick={() => router.get('/operator/biodata')}
                        >
                            <FileCheck className="w-6 h-6" />
                            <span>Verifikasi Biodata</span>
                        </Button>
                        <Button
                            className="h-20 flex-col gap-2"
                            variant="outline"
                            onClick={() => router.get('/operator/payment')}
                        >
                            <CreditCard className="w-6 h-6" />
                            <span>Verifikasi Pembayaran</span>
                        </Button>
                        <Button
                            className="h-20 flex-col gap-2"
                            variant="outline"
                            onClick={() => router.get('/exam-schedules')}
                        >
                            <Monitor className="w-6 h-6" />
                            <span>Kelola Jadwal Ujian</span>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
