import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { Head, router, useForm } from '@inertiajs/react';
import { Calendar, Clock, Edit, MapPin, Plus, Power, Trash2, Users } from 'lucide-react';
import { useState } from 'react';

interface ExamSchedule {
    id: number;
    title: string;
    exam_date: string;
    start_time: string;
    end_time: string;
    mode: 'online' | 'offline';
    location: string | null;
    capacity: number;
    is_active: boolean;
    notes: string | null;
    created_by: number;
    creator: {
        name: string;
    };
    participants_count?: number;
}

interface ExamScheduleIndexProps {
    schedules: ExamSchedule[];
}

export default function ExamScheduleIndex({ schedules }: ExamScheduleIndexProps) {
    const [showCreateDialog, setShowCreateDialog] = useState(false);
    const [editingSchedule, setEditingSchedule] = useState<ExamSchedule | null>(null);

    const { data, setData, post, put, processing, reset, errors } = useForm({
        title: '',
        exam_date: '',
        start_time: '',
        end_time: '',
        mode: 'online',
        location: '',
        capacity: 100,
        notes: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingSchedule) {
            put(`/ exam - schedules / ${editingSchedule.id} `, {
                onSuccess: () => {
                    setEditingSchedule(null);
                    reset();
                }
            });
        } else {
            post('/exam-schedules', {
                onSuccess: () => {
                    setShowCreateDialog(false);
                    reset();
                }
            });
        }
    };

    const handleEdit = (schedule: ExamSchedule) => {
        setData({
            title: schedule.title,
            exam_date: schedule.exam_date,
            start_time: schedule.start_time,
            end_time: schedule.end_time,
            mode: schedule.mode,
            location: schedule.location || '',
            capacity: schedule.capacity,
            notes: schedule.notes || '',
        });
        setEditingSchedule(schedule);
    };

    const handleToggleActive = (id: number, isActive: boolean) => {
        router.post(`/exam-schedules/${id}/toggle`, { is_active: !isActive });
    };

    const handleDelete = (id: number) => {
        if (confirm('Yakin ingin menghapus jadwal ini?')) {
            router.delete(`/exam-schedules/${id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Dashboard', href: '/dashboard' }, { title: 'Kelola Jadwal Ujian', href: '/exam-schedules' }]}>
            <Head title="Kelola Jadwal Ujian" />

            <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Kelola Jadwal Ujian</h1>
                        <p className="text-gray-600 mt-1">Atur jadwal ujian untuk peserta</p>
                    </div>
                    <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                        <DialogTrigger asChild>
                            <Button className="bg-blue-600 hover:bg-blue-700">
                                <Plus className="w-4 h-4 mr-2" />
                                Tambah Jadwal
                            </Button>
                        </DialogTrigger>
                        <ScheduleFormDialog
                            data={data}
                            setData={setData}
                            handleSubmit={handleSubmit}
                            processing={processing}
                            errors={errors}
                            isEditing={false}
                        />
                    </Dialog>
                </div>

                {/* Schedule List */}
                <div className="grid grid-cols-1 gap-4">
                    {schedules.length === 0 ? (
                        <Card>
                            <CardContent className="py-12 text-center">
                                <Calendar className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                                <p className="text-gray-600">Belum ada jadwal ujian</p>
                                <p className="text-sm text-gray-500 mt-1">Klik tombol "Tambah Jadwal" untuk membuat jadwal baru</p>
                            </CardContent>
                        </Card>
                    ) : (
                        schedules.map((schedule) => (
                            <Card key={schedule.id} className={`${!schedule.is_active && 'opacity-60'}`}>
                                <CardHeader>
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3">
                                                <CardTitle className="text-xl">{schedule.title}</CardTitle>
                                                <Badge className={schedule.is_active ? 'bg-green-500' : 'bg-gray-500'}>
                                                    {schedule.is_active ? 'Aktif' : 'Nonaktif'}
                                                </Badge>
                                                <Badge className={schedule.mode === 'online' ? 'bg-blue-500' : 'bg-purple-500'}>
                                                    {schedule.mode === 'online' ? '🖥️ Online' : '🏫 Offline'}
                                                </Badge>
                                            </div>
                                            <CardDescription className="mt-1">
                                                Dibuat oleh: {schedule.creator.name}
                                            </CardDescription>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div className="flex items-center gap-2 text-gray-700">
                                            <Calendar className="w-4 h-4 text-blue-600" />
                                            <span className="font-medium">{new Date(schedule.exam_date).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-700">
                                            <Clock className="w-4 h-4 text-green-600" />
                                            <span>{schedule.start_time} - {schedule.end_time} WITA</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-700">
                                            <MapPin className="w-4 h-4 text-purple-600" />
                                            <span>{schedule.location || 'Online'}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between gap-2 text-gray-700 mt-3">
                                        <div className="flex items-center gap-2">
                                            <Users className="w-4 h-4 text-orange-600" />
                                            <span>Kapasitas: {schedule.capacity} peserta • Terdaftar: {schedule.participants_count || 0}</span>
                                        </div>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => router.get(`/exam-schedules/${schedule.id}/participants`)}
                                        >
                                            <Users className="w-4 h-4 mr-1" />
                                            Lihat Peserta
                                        </Button>
                                    </div>
                                    {schedule.notes && (
                                        <div className="mt-3 p-3 bg-gray-50 rounded text-sm text-gray-600">
                                            <strong>Catatan:</strong> {schedule.notes}
                                        </div>
                                    )}
                                </CardContent>
                                <CardFooter className="flex justify-end gap-2 bg-gray-50 border-t">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => handleToggleActive(schedule.id, schedule.is_active)}
                                        className={schedule.is_active ? 'text-green-600 hover:bg-green-50' : 'text-gray-500 hover:bg-gray-100'}
                                    >
                                        <Power className="w-4 h-4 mr-1" />
                                        {schedule.is_active ? 'Tutup Kelas' : 'Buka Kelas'}
                                    </Button>
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <Button variant="ghost" size="sm" onClick={() => handleEdit(schedule)}>
                                                <Edit className="w-4 h-4 mr-1" />
                                                Edit
                                            </Button>
                                        </DialogTrigger>
                                        <ScheduleFormDialog
                                            data={data}
                                            setData={setData}
                                            handleSubmit={handleSubmit}
                                            processing={processing}
                                            errors={errors}
                                            isEditing={true}
                                        />
                                    </Dialog>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                        onClick={() => handleDelete(schedule.id)}
                                    >
                                        <Trash2 className="w-4 h-4 mr-1" />
                                        Hapus
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))
                    )}
                </div>
            </div>
        </AppLayout>
    );
}

// Schedule Form Dialog Component
function ScheduleFormDialog({ data, setData, handleSubmit, processing, errors, isEditing }: any) {
    return (
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <form onSubmit={handleSubmit}>
                <DialogHeader>
                    <DialogTitle>{isEditing ? 'Edit Jadwal Ujian' : 'Tambah Jadwal Ujian'}</DialogTitle>
                    <DialogDescription>
                        {isEditing ? 'Perbarui informasi jadwal ujian' : 'Buat jadwal ujian baru untuk peserta'}
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label htmlFor="title">Judul Jadwal *</Label>
                        <Input
                            id="title"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            placeholder="e.g., Ujian Mandiri Batch 1"
                            required
                        />
                        {errors.title && <p className="text-sm text-red-600">{errors.title}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="exam_date">Tanggal Ujian *</Label>
                            <Input
                                id="exam_date"
                                type="date"
                                value={data.exam_date}
                                onChange={(e) => setData('exam_date', e.target.value)}
                                required
                            />
                            {errors.exam_date && <p className="text-sm text-red-600">{errors.exam_date}</p>}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="mode">Mode Ujian *</Label>
                            <Select value={data.mode} onValueChange={(value) => setData('mode', value)}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="online">🖥️ Online</SelectItem>
                                    <SelectItem value="offline">🏫 Offline</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="start_time">Waktu Mulai *</Label>
                            <Input
                                id="start_time"
                                type="time"
                                value={data.start_time}
                                onChange={(e) => setData('start_time', e.target.value)}
                                required
                            />
                            {errors.start_time && <p className="text-sm text-red-600">{errors.start_time}</p>}
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="end_time">Waktu Selesai *</Label>
                            <Input
                                id="end_time"
                                type="time"
                                value={data.end_time}
                                onChange={(e) => setData('end_time', e.target.value)}
                                required
                            />
                            {errors.end_time && <p className="text-sm text-red-600">{errors.end_time}</p>}
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="location">Lokasi {data.mode === 'offline' && '*'}</Label>
                        <Input
                            id="location"
                            value={data.location}
                            onChange={(e) => setData('location', e.target.value)}
                            placeholder={data.mode === 'online' ? 'e.g., Platform Zoom ITH' : 'e.g., Ruang Ujian A'}
                            required={data.mode === 'offline'}
                        />
                        {errors.location && <p className="text-sm text-red-600">{errors.location}</p>}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="capacity">Kapasitas Peserta *</Label>
                        <Input
                            id="capacity"
                            type="number"
                            value={data.capacity}
                            onChange={(e) => setData('capacity', parseInt(e.target.value))}
                            min="1"
                            required
                        />
                        {errors.capacity && <p className="text-sm text-red-600">{errors.capacity}</p>}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="notes">Catatan (Optional)</Label>
                        <Textarea
                            id="notes"
                            value={data.notes}
                            onChange={(e) => setData('notes', e.target.value)}
                            placeholder="Informasi tambahan tentang ujian..."
                            rows={3}
                        />
                    </div>
                </div>

                <DialogFooter>
                    <Button type="submit" disabled={processing} className="bg-blue-600 hover:bg-blue-700">
                        {processing ? 'Menyimpan...' : isEditing ? 'Perbarui Jadwal' : 'Tambah Jadwal'}
                    </Button>
                </DialogFooter>
            </form>
        </DialogContent>
    );
}
