import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Toaster } from '@/components/ui/toaster';
import AppLayout from '@/layouts/app-layout';
import { Head, router, useForm } from '@inertiajs/react';
import { CheckCircle2, ChevronLeft, Save, Send } from 'lucide-react';
import { useState } from 'react';

// Types
interface Participant {
    id: number;
    biodata: {
        id: number;
        user: { name: string; email: string };
        accepted_prodi: string | null;
        announcement_published: boolean;
        prodi_1: string | null;
        prodi_2: string | null;
        prodi_3: string | null;
    };
    exam_score: number | null;
    exam_status: 'pending' | 'passed' | 'failed';
    exam_started_at: string | null;
    exam_completed_at: string | null;
}

interface GradePageProps {
    schedule: any;
    participants: Participant[];
}

export default function GradePage({ schedule, participants }: GradePageProps) {
    const [editingId, setEditingId] = useState<number | null>(null);

    const handlePublishAll = () => {
        if (confirm('Apakah Anda yakin ingin menerbitkan pengumuman untuk SEMUA peserta di jadwal ini? Peserta akan dapat melihat hasil mereka.')) {
            router.post(`/operator/exam-results/bulk-publish/${schedule.id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={[
            { title: 'Hasil Ujian', href: '/operator/exam-results' },
            { title: schedule.title, href: '#' }
        ]}>
            <Head title={`Input Nilai - ${schedule.title}`} />

            <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <Button variant="ghost" className="pl-0 hover:bg-transparent" onClick={() => router.get('/operator/exam-results')}>
                            <ChevronLeft className="w-4 h-4 mr-2" />
                            Kembali
                        </Button>
                        <h1 className="text-2xl font-bold text-gray-900 mt-2">{schedule.title}</h1>
                        <p className="text-gray-500 text-sm">Input nilai dan status kelulusan peserta.</p>
                    </div>
                    <Button
                        onClick={handlePublishAll}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                        <Send className="w-4 h-4 mr-2" />
                        Terbitkan Semua Pengumuman
                    </Button>
                </div>

                {/* Table */}
                <Card>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Nama Peserta</TableHead>
                                    <TableHead>Email</TableHead>
                                    <TableHead>Nilai Ujian</TableHead>
                                    <TableHead>Status Kelulusan</TableHead>
                                    <TableHead>Prodi Diterima</TableHead>
                                    <TableHead>Pengumuman</TableHead>
                                    <TableHead className="text-right">Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {participants.map((participant) => (
                                    <ParticipantRow key={participant.id} participant={participant} />
                                ))}
                                {participants.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                                            Tidak ada peserta pendaftar di jadwal ini.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
            <Toaster />
        </AppLayout>
    );
}

function ParticipantRow({ participant }: { participant: Participant }) {
    const { data, setData, put, processing, wasSuccessful } = useForm({
        exam_score: participant.exam_score || '',
        exam_status: participant.exam_status || 'pending',
        accepted_prodi: participant.biodata.accepted_prodi || '',
    });

    const handleSave = () => {
        put(`/operator/exam-results/${participant.biodata.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                // Optional: show toast
            }
        });
    };

    const handlePublish = () => {
        if (confirm(`Terbitkan pengumuman untuk ${participant.biodata.user.name}?`)) {
            router.post(`/operator/exam-results/publish/${participant.biodata.id}`, {}, { preserveScroll: true });
        }
    };

    return (
        <TableRow className={participant.exam_completed_at ? 'bg-green-50/30' : ''}>
            <TableCell>
                <div className="font-medium">{participant.biodata.user.name}</div>
                <div className="text-xs text-gray-500 mt-1">
                    {participant.exam_completed_at ? (
                        <span className="text-green-600 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> Selesai
                        </span>
                    ) : participant.exam_started_at ? (
                        <span className="text-blue-600 flex items-center gap-1">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                            </span>
                            Sedang Mengerjakan
                        </span>
                    ) : (
                        <span className="text-gray-400">Belum Ujian</span>
                    )}
                </div>
            </TableCell>
            <TableCell className="text-gray-500">{participant.biodata.user.email}</TableCell>
            <TableCell>
                <Input
                    type="number"
                    className="w-20"
                    value={data.exam_score}
                    onChange={e => setData('exam_score', e.target.value)}
                    placeholder="0-100"
                    disabled={!participant.exam_completed_at} // Disable if not finished
                />
            </TableCell>
            <TableCell>
                <Select
                    value={data.exam_status}
                    onValueChange={(val: any) => setData('exam_status', val)}
                >
                    <SelectTrigger className="w-[140px]">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="pending">Menunggu</SelectItem>
                        <SelectItem value="passed" className="text-green-600 font-medium">LULUS</SelectItem>
                        <SelectItem value="failed" className="text-red-600 font-medium">TIDAK LULUS</SelectItem>
                    </SelectContent>
                </Select>
            </TableCell>
            <TableCell>
                {data.exam_status === 'passed' && (
                    <Select
                        value={data.accepted_prodi}
                        onValueChange={(val: string) => setData('accepted_prodi', val)}
                    >
                        <SelectTrigger className="w-[200px]">
                            <SelectValue placeholder="Pilih Prodi" />
                        </SelectTrigger>
                        <SelectContent>
                            {participant.biodata.prodi_1 && (
                                <SelectItem value={participant.biodata.prodi_1}>
                                    {participant.biodata.prodi_1}
                                </SelectItem>
                            )}
                            {participant.biodata.prodi_2 && (
                                <SelectItem value={participant.biodata.prodi_2}>
                                    {participant.biodata.prodi_2}
                                </SelectItem>
                            )}
                            {participant.biodata.prodi_3 && (
                                <SelectItem value={participant.biodata.prodi_3}>
                                    {participant.biodata.prodi_3}
                                </SelectItem>
                            )}
                        </SelectContent>
                    </Select>
                )}
            </TableCell>
            <TableCell>
                {participant.biodata.announcement_published ? (
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Terbit</Badge>
                ) : (
                    <Badge variant="outline" className="text-gray-500">Draft</Badge>
                )}
            </TableCell>
            <TableCell className="text-right space-x-2">
                <Button size="icon" variant="ghost" onClick={handleSave} disabled={processing} title="Simpan Nilai">
                    {processing ? <span className="animate-spin">⏳</span> : <Save className="w-4 h-4 text-blue-600" />}
                </Button>
                {!participant.biodata.announcement_published && (
                    <Button size="icon" variant="ghost" onClick={handlePublish} title="Terbitkan">
                        <Send className="w-4 h-4 text-teal-600" />
                    </Button>
                )}
            </TableCell>
        </TableRow>
    );
}
