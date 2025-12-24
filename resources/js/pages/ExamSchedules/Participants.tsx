import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { ArrowLeft, Calendar, CheckCircle, Clock, Users, XCircle } from 'lucide-react';

interface Participant {
    id: number;
    full_name: string;
    nik: string;
    exam_number: string;
    exam_started_at: string | null;
    exam_completed_at: string | null;
    exam_duration_minutes: number | null;
    exam_score: number | null;
    exam_status: 'pending' | 'passed' | 'failed';
}

interface Schedule {
    id: number;
    title: string;
    exam_mode: string;
    exam_date: string;
    start_time: string;
    end_time: string;
    location: string;
    capacity: number;
    registered_count: number;
    is_active: boolean;
}

interface ParticipantsProps {
    schedule: Schedule;
    participants: Participant[];
}

export default function ExamScheduleParticipants({ schedule, participants }: ParticipantsProps) {
    const getStatusBadge = (participant: Participant) => {
        if (participant.exam_completed_at) {
            return <Badge className="bg-blue-600"><CheckCircle className="w-3 h-3 mr-1" />Selesai</Badge>;
        } else if (participant.exam_started_at) {
            return <Badge className="bg-yellow-600"><Clock className="w-3 h-3 mr-1" />Sedang Ujian</Badge>;
        } else {
            return <Badge variant="outline">Belum Mulai</Badge>;
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const formatTime = (dateString: string | null) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const completedCount = participants.filter(p => p.exam_completed_at).length;
    const ongoingCount = participants.filter(p => p.exam_started_at && !p.exam_completed_at).length;
    const notStartedCount = participants.filter(p => !p.exam_started_at).length;

    return (
        <AppLayout breadcrumbs={[
            { title: 'Kelola Jadwal Ujian', href: '/exam-schedules' },
            { title: schedule.title, href: `/exam-schedules/${schedule.id}/participants` }
        ]}>
            <Head title={`Peserta - ${schedule.title}`} />

            <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <Button variant="ghost" onClick={() => router.get('/exam-schedules')} className="mb-2">
                            <ArrowLeft className="w-4 h-4 mr-2" /> Kembali
                        </Button>
                        <h1 className="text-3xl font-bold">{schedule.title}</h1>
                        <p className="text-gray-600 mt-1">Detail peserta terdaftar</p>
                    </div>
                    <Badge className={schedule.is_active ? 'bg-green-600' : 'bg-gray-400'}>
                        {schedule.is_active ? 'Aktif' : 'Tidak Aktif'}
                    </Badge>
                </div>

                {/* Schedule Info */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Informasi Jadwal</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <p className="text-sm text-gray-500">Tanggal</p>
                                <p className="font-semibold flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    {formatDate(schedule.exam_date)}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Waktu</p>
                                <p className="font-semibold flex items-center gap-2">
                                    <Clock className="w-4 h-4" />
                                    {schedule.start_time} - {schedule.end_time} WITA
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Lokasi</p>
                                <p className="font-semibold">{schedule.location}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Mode</p>
                                <Badge className={schedule.exam_mode === 'online' ? 'bg-blue-600' : 'bg-purple-600'}>
                                    {schedule.exam_mode === 'online' ? 'Online' : 'Offline'}
                                </Badge>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Kapasitas</p>
                                <p className="font-semibold flex items-center gap-2">
                                    <Users className="w-4 h-4" />
                                    {schedule.registered_count} / {schedule.capacity || '∞'}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-center">
                                <Users className="w-8 h-8 mx-auto text-blue-600 mb-2" />
                                <p className="text-3xl font-bold">{participants.length}</p>
                                <p className="text-sm text-gray-600">Total Peserta</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-center">
                                <XCircle className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                                <p className="text-3xl font-bold">{notStartedCount}</p>
                                <p className="text-sm text-gray-600">Belum Mulai</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-center">
                                <Clock className="w-8 h-8 mx-auto text-yellow-600 mb-2" />
                                <p className="text-3xl font-bold">{ongoingCount}</p>
                                <p className="text-sm text-gray-600">Sedang Ujian</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="text-center">
                                <CheckCircle className="w-8 h-8 mx-auto text-green-600 mb-2" />
                                <p className="text-3xl font-bold">{completedCount}</p>
                                <p className="text-sm text-gray-600">Selesai</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Participants Table */}
                <Card>
                    <CardHeader>
                        <CardTitle>Daftar Peserta ({participants.length} orang)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {participants.length === 0 ? (
                            <div className="text-center py-12">
                                <Users className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                                <p className="text-gray-500">Belum ada peserta terdaftar di jadwal ini</p>
                            </div>
                        ) : (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>No</TableHead>
                                        <TableHead>Nomor Ujian</TableHead>
                                        <TableHead>Nama</TableHead>
                                        <TableHead>NIK</TableHead>
                                        <TableHead>Mulai</TableHead>
                                        <TableHead>Selesai</TableHead>
                                        <TableHead>Durasi</TableHead>
                                        <TableHead>Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {participants.map((participant, index) => (
                                        <TableRow key={participant.id}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell className="font-mono font-bold">{participant.exam_number}</TableCell>
                                            <TableCell className="font-medium">{participant.full_name}</TableCell>
                                            <TableCell>{participant.nik}</TableCell>
                                            <TableCell>{formatTime(participant.exam_started_at)}</TableCell>
                                            <TableCell>{formatTime(participant.exam_completed_at)}</TableCell>
                                            <TableCell>
                                                {participant.exam_duration_minutes ?
                                                    `${participant.exam_duration_minutes} menit` : '-'}
                                            </TableCell>
                                            <TableCell>{getStatusBadge(participant)}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
