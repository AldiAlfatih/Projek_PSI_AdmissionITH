import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head, router, useForm } from '@inertiajs/react';
import { CheckCircle, Edit, Megaphone, Search, XCircle } from 'lucide-react';
import { useState } from 'react';

interface Participant {
    id: number;
    full_name: string;
    nik: string;
    exam_number: string;
    exam_score: number | null;
    exam_status: 'pending' | 'passed' | 'failed';
    accepted_prodi: string | null;
    prodi_1: string;
    prodi_2: string | null;
    prodi_3: string | null;
}

interface ExamResultsProps {
    participants: {
        data: Participant[];
        links: any;
    };
    filters: {
        exam_status?: string;
        search?: string;
    };
}

export default function ExamResults({ participants, filters }: ExamResultsProps) {
    const [statusFilter, setStatusFilter] = useState(filters.exam_status || 'all');
    const [searchQuery, setSearchQuery] = useState(filters.search || '');
    const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(null);

    const { data, setData, put, processing, reset } = useForm({
        exam_score: 0,
        accepted_prodi: '',
    });

    const handleFilter = () => {
        router.get('/operator/exam-results', {
            exam_status: statusFilter === 'all' ? '' : statusFilter,
            search: searchQuery
        }, { preserveState: true });
    };

    const handleOpenScoreModal = (participant: Participant) => {
        setSelectedParticipant(participant);
        setData({
            exam_score: participant.exam_score || 0,
            accepted_prodi: participant.accepted_prodi || participant.prodi_1,
        });
    };

    const handleSubmitScore = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedParticipant) {
            put(`/operator/exam-results/${selectedParticipant.id}`, {
                onSuccess: () => {
                    reset();
                    setSelectedParticipant(null);
                }
            });
        }
    };

    const publishAnnouncement = () => {
        if (confirm('Publish pengumuman untuk semua peserta?')) {
            router.post('/operator/exam-results/publish');
        }
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'passed':
                return <Badge className="bg-green-600"><CheckCircle className="w-3 h-3 mr-1" />LULUS</Badge>;
            case 'failed':
                return <Badge className="bg-red-600"><XCircle className="w-3 h-3 mr-1" />TIDAK LULUS</Badge>;
            default:
                return <Badge variant="outline">Belum Dinilai</Badge>;
        }
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Dashboard', href: '/dashboard' }, { title: 'Hasil Ujian', href: '/operator/exam-results' }]}>
            <Head title="Hasil Ujian" />

            <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Hasil Ujian</h1>
                        <p className="text-gray-600 mt-1">Input nilai dan kelola pengumuman</p>
                    </div>
                    <Button onClick={publishAnnouncement} className="bg-blue-600">
                        <Megaphone className="w-4 h-4 mr-2" /> Publish Pengumuman
                    </Button>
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
                                        <SelectItem value="all">Semua Status</SelectItem>
                                        <SelectItem value="pending">Belum Dinilai</SelectItem>
                                        <SelectItem value="passed">Lulus</SelectItem>
                                        <SelectItem value="failed">Tidak Lulus</SelectItem>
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

                {/* Results Table */}
                <Card>
                    <CardHeader>
                        <CardTitle>Daftar Peserta ({participants.data.length} items)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nomor Ujian</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>NIK</TableHead>
                                    <TableHead>Nilai</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Prodi Diterima</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {participants.data.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                                            Tidak ada data
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    participants.data.map((participant) => (
                                        <TableRow key={participant.id}>
                                            <TableCell className="font-mono font-bold">{participant.exam_number}</TableCell>
                                            <TableCell className="font-medium">{participant.full_name}</TableCell>
                                            <TableCell>{participant.nik}</TableCell>
                                            <TableCell>
                                                {participant.exam_score !== null ? (
                                                    <span className="font-bold">{participant.exam_score}</span>
                                                ) : (
                                                    <span className="text-gray-400">-</span>
                                                )}
                                            </TableCell>
                                            <TableCell>{getStatusBadge(participant.exam_status)}</TableCell>
                                            <TableCell>
                                                {participant.accepted_prodi || <span className="text-gray-400">-</span>}
                                            </TableCell>
                                            <TableCell>
                                                <Dialog>
                                                    <DialogTrigger asChild>
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() => handleOpenScoreModal(participant)}
                                                        >
                                                            <Edit className="w-4 h-4" />
                                                        </Button>
                                                    </DialogTrigger>
                                                    <DialogContent>
                                                        <DialogHeader>
                                                            <DialogTitle>Input Nilai - {selectedParticipant?.full_name}</DialogTitle>
                                                        </DialogHeader>
                                                        {selectedParticipant && (
                                                            <form onSubmit={handleSubmitScore} className="space-y-4">
                                                                <div>
                                                                    <Label>Nomor Ujian</Label>
                                                                    <Input value={selectedParticipant.exam_number} disabled className="font-mono" />
                                                                </div>

                                                                <div>
                                                                    <Label>Nilai (0-100)</Label>
                                                                    <Input
                                                                        type="number"
                                                                        min="0"
                                                                        max="100"
                                                                        value={data.exam_score}
                                                                        onChange={(e) => setData('exam_score', parseInt(e.target.value))}
                                                                        required
                                                                    />
                                                                    <p className="text-sm text-gray-500 mt-1">
                                                                        Passing grade: 65 (≥65 = Lulus, &lt;65 = Tidak Lulus)
                                                                    </p>
                                                                </div>

                                                                <div>
                                                                    <Label>Prodi Diterima</Label>
                                                                    <Select value={data.accepted_prodi} onValueChange={(val) => setData('accepted_prodi', val)}>
                                                                        <SelectTrigger>
                                                                            <SelectValue />
                                                                        </SelectTrigger>
                                                                        <SelectContent>
                                                                            <SelectItem value={selectedParticipant.prodi_1}>{selectedParticipant.prodi_1}</SelectItem>
                                                                            {selectedParticipant.prodi_2 && (
                                                                                <SelectItem value={selectedParticipant.prodi_2}>{selectedParticipant.prodi_2}</SelectItem>
                                                                            )}
                                                                            {selectedParticipant.prodi_3 && (
                                                                                <SelectItem value={selectedParticipant.prodi_3}>{selectedParticipant.prodi_3}</SelectItem>
                                                                            )}
                                                                        </SelectContent>
                                                                    </Select>
                                                                </div>

                                                                <div className="flex gap-2">
                                                                    <Button type="submit" className="flex-1" disabled={processing}>
                                                                        {processing ? 'Menyimpan...' : 'Simpan Nilai'}
                                                                    </Button>
                                                                </div>
                                                            </form>
                                                        )}
                                                    </DialogContent>
                                                </Dialog>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>

                        {participants.links && (
                            <div className="flex items-center justify-center gap-2 mt-4">
                                {participants.links.map((link: any, index: number) => (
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
