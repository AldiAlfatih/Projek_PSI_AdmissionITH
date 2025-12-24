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
import { Check, Eye, Search, X } from 'lucide-react';
import { useState } from 'react';

interface Applicant {
    id: number;
    user_id: number;
    full_name: string;
    nik: string;
    email: string;
    phone: string;
    school_origin: string;
    graduation_year: number | null;
    status: 'submitted' | 'verified' | 'rejected';
    payment_status: string;
    exam_number: string | null;
    created_at: string;
}

interface BiodataVerificationProps {
    applicants: {
        data: Applicant[];
        links: any;
        current_page: number;
        last_page: number;
    };
    filters: {
        status?: string;
        search?: string;
    };
}

export default function BiodataVerification({ applicants, filters }: BiodataVerificationProps) {
    const [statusFilter, setStatusFilter] = useState(filters.status || 'all');
    const [searchQuery, setSearchQuery] = useState(filters.search || '');
    const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);

    const handleFilter = () => {
        router.get('/operator/biodata', {
            status: statusFilter === 'all' ? '' : statusFilter,
            search: searchQuery
        }, { preserveState: true });
    };

    const handleReset = () => {
        setStatusFilter('all');
        setSearchQuery('');
        router.get('/operator/biodata');
    };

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
        <AppLayout breadcrumbs={[{ title: 'Dashboard', href: '/dashboard' }, { title: 'Verifikasi Biodata', href: '/operator/biodata' }]}>
            <Head title="Verifikasi Biodata" />

            <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Verifikasi Biodata</h1>
                        <p className="text-gray-600 mt-1">Kelola dan verifikasi biodata peserta pendaftar</p>
                    </div>
                </div>

                {/* Filters */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Filters & Search</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="space-y-2">
                                <Label>Status</Label>
                                <Select value={statusFilter} onValueChange={setStatusFilter}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="All Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Status</SelectItem>
                                        <SelectItem value="submitted">Submitted</SelectItem>
                                        <SelectItem value="verified">Verified</SelectItem>
                                        <SelectItem value="rejected">Rejected</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2 md:col-span-2">
                                <Label>Search</Label>
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                    <Input
                                        className="pl-10"
                                        placeholder="Cari nama, NIK, atau email..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleFilter()}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2 flex items-end gap-2">
                                <Button onClick={handleFilter} className="flex-1">
                                    <Search className="w-4 h-4 mr-2" /> Filter
                                </Button>
                                <Button variant="outline" onClick={handleReset}>
                                    Reset
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Table */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Daftar Pendaftar ({applicants.data.length} items)</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nama Lengkap</TableHead>
                                    <TableHead>NIK</TableHead>
                                    <TableHead>Asal Sekolah</TableHead>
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
                                            <TableCell>{applicant.school_origin}</TableCell>
                                            <TableCell>{getStatusBadge(applicant.status)}</TableCell>
                                            <TableCell>
                                                <div className="flex gap-2">
                                                    <Dialog>
                                                        <DialogTrigger asChild>
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                onClick={() => setSelectedApplicant(applicant)}
                                                            >
                                                                <Eye className="w-4 h-4" />
                                                            </Button>
                                                        </DialogTrigger>
                                                        <DialogContent className="max-w-2xl">
                                                            <DialogHeader>
                                                                <DialogTitle>Detail Biodata</DialogTitle>
                                                            </DialogHeader>
                                                            {selectedApplicant && (
                                                                <div className="space-y-4">
                                                                    <div className="grid grid-cols-2 gap-4">
                                                                        <div>
                                                                            <Label>Nama Lengkap</Label>
                                                                            <p className="font-medium">{selectedApplicant.full_name}</p>
                                                                        </div>
                                                                        <div>
                                                                            <Label>NIK</Label>
                                                                            <p className="font-medium">{selectedApplicant.nik}</p>
                                                                        </div>
                                                                        <div>
                                                                            <Label>Email</Label>
                                                                            <p className="font-medium">{selectedApplicant.email}</p>
                                                                        </div>
                                                                        <div>
                                                                            <Label>Phone</Label>
                                                                            <p className="font-medium">{selectedApplicant.phone}</p>
                                                                        </div>
                                                                        <div>
                                                                            <Label>Asal Sekolah</Label>
                                                                            <p className="font-medium">{selectedApplicant.school_origin}</p>
                                                                        </div>
                                                                        <div>
                                                                            <Label>Status</Label>
                                                                            <p>{getStatusBadge(selectedApplicant.status)}</p>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </DialogContent>
                                                    </Dialog>

                                                    {applicant.status === 'submitted' && (
                                                        <>
                                                            <Button
                                                                size="sm"
                                                                className="bg-green-600 hover:bg-green-700"
                                                                onClick={() => router.post(`/biodata/${applicant.id}/verify`)}
                                                            >
                                                                <Check className="w-4 h-4" />
                                                            </Button>
                                                            <Button
                                                                size="sm"
                                                                variant="destructive"
                                                                onClick={() => router.post(`/biodata/${applicant.id}/reject`)}
                                                            >
                                                                <X className="w-4 h-4" />
                                                            </Button>
                                                        </>
                                                    )}
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>

                        {/* Pagination */}
                        {applicants.last_page > 1 && (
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
