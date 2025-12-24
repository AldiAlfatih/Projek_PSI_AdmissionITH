import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { Check, Eye, Search } from 'lucide-react';
import { useState } from 'react';

interface Applicant {
    id: number;
    full_name: string;
    nik: string;
    payment_status: string;
    payment_proof_path: string | null;
    exam_number: string | null;
    created_at: string;
}

interface PaymentVerificationProps {
    applicants: {
        data: Applicant[];
        links: any;
    };
    filters: {
        payment_status?: string;
        search?: string;
    };
}

export default function PaymentVerification({ applicants, filters }: PaymentVerificationProps) {
    const [statusFilter, setStatusFilter] = useState(filters.payment_status || 'all');
    const [searchQuery, setSearchQuery] = useState(filters.search || '');
    const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);

    const handleFilter = () => {
        router.get('/operator/payment', {
            payment_status: statusFilter === 'all' ? '' : statusFilter,
            search: searchQuery
        }, { preserveState: true });
    };

    const getPaymentStatusBadge = (status: string) => {
        switch (status) {
            case 'paid':
                return <Badge className="bg-green-500">Paid</Badge>;
            case 'pending':
                return <Badge className="bg-yellow-500">Pending</Badge>;
            default:
                return <Badge className="bg-gray-500">Unpaid</Badge>;
        }
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Dashboard', href: '/dashboard' }, { title: 'Verifikasi Pembayaran', href: '/operator/payment' }]}>
            <Head title="Verifikasi Pembayaran" />

            <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Verifikasi Pembayaran</h1>
                        <p className="text-gray-600 mt-1">Kelola dan verifikasi bukti pembayaran peserta</p>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Filters & Search</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="space-y-2">
                                <Label>Payment Status</Label>
                                <Select value={statusFilter} onValueChange={setStatusFilter}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="All Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Status</SelectItem>
                                        <SelectItem value="pending">Pending</SelectItem>
                                        <SelectItem value="paid">Paid</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2 md:col-span-2">
                                <Label>Search</Label>
                                <Input
                                    placeholder="Cari nama, NIK, atau nomor ujian..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>

                            <div className="space-y-2 flex items-end">
                                <Button onClick={handleFilter} className="w-full">
                                    <Search className="w-4 h-4 mr-2" /> Filter
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Daftar Pembayaran ({applicants.data.length} items)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>NIK</TableHead>
                                    <TableHead>Nomor Ujian</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {applicants.data.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                                            Tidak ada data
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    applicants.data.map((applicant) => (
                                        <TableRow key={applicant.id}>
                                            <TableCell className="font-medium">{applicant.full_name}</TableCell>
                                            <TableCell>{applicant.nik}</TableCell>
                                            <TableCell>{applicant.exam_number || '-'}</TableCell>
                                            <TableCell>{getPaymentStatusBadge(applicant.payment_status)}</TableCell>
                                            <TableCell>
                                                <div className="flex gap-2">
                                                    <Dialog>
                                                        <DialogTrigger asChild>
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                onClick={() => setSelectedApplicant(applicant)} >
                                                                <Eye className="w-4 h-4" />
                                                            </Button>
                                                        </DialogTrigger>
                                                        <DialogContent className="max-w-3xl">
                                                            <DialogHeader>
                                                                <DialogTitle>Bukti Pembayaran</DialogTitle>
                                                            </DialogHeader>
                                                            {selectedApplicant && selectedApplicant.payment_proof_path && (
                                                                <div className="space-y-4">
                                                                    {selectedApplicant.payment_proof_path.endsWith('.pdf') ? (
                                                                        <div className="space-y-3">
                                                                            <iframe
                                                                                src={`/storage/${selectedApplicant.payment_proof_path}`}
                                                                                className="w-full h-[500px] rounded border"
                                                                                title="Payment Proof PDF"
                                                                            />
                                                                            <Button
                                                                                variant="outline"
                                                                                className="w-full"
                                                                                onClick={() => window.open(`/storage/${selectedApplicant.payment_proof_path}`, '_blank')}
                                                                            >
                                                                                Buka PDF di Tab Baru
                                                                            </Button>
                                                                        </div>
                                                                    ) : (
                                                                        <img
                                                                            src={`/storage/${selectedApplicant.payment_proof_path}`}
                                                                            alt="Payment Proof"
                                                                            className="w-full rounded border"
                                                                        />
                                                                    )}
                                                                    <div className="grid grid-cols-2 gap-4">
                                                                        <div>
                                                                            <Label>Nama</Label>
                                                                            <p className="font-medium">{selectedApplicant.full_name}</p>
                                                                        </div>
                                                                        <div>
                                                                            <Label>NIK</Label>
                                                                            <p className="font-medium">{selectedApplicant.nik}</p>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </DialogContent>
                                                    </Dialog>

                                                    {applicant.payment_status === 'pending' && (
                                                        <Button
                                                            size="sm"
                                                            className="bg-green-600 hover:bg-green-700"
                                                            onClick={() => router.post(`/payment/${applicant.id}/verify`)}
                                                        >
                                                            <Check className="w-4 h-4 mr-1" /> Verify
                                                        </Button>
                                                    )}
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>

                        {applicants.links && (
                            <div className="flex items-center justify-center gap-2 mt-4">
                                {applicants.links.map((link: any, index: number) => (
                                    <Button
                                        key={index}
                                        variant={link.active ? 'default' : 'outline'}
                                        size="sm"
                                        disabled={!link.url}
                                        onClick={() => link.url && router.get(link.url)}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
