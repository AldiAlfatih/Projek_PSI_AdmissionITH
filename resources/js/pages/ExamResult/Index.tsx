import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { ArrowRight, Calendar, Users } from 'lucide-react';

interface ExamSchedule {
    id: number;
    title: string;
    exam_date: string;
    start_time: string;
    end_time: string;
    participants_count: number;
    mode: 'online' | 'offline';
}

export default function ExamResultIndex({ schedules }: { schedules: ExamSchedule[] }) {
    return (
        <AppLayout breadcrumbs={[{ title: 'Dashboard', href: '/dashboard' }, { title: 'Hasil Ujian', href: '/operator/exam-results' }]}>
            <Head title="Kelola Hasil Ujian" />

            <div className="p-4 md:p-6 max-w-7xl mx-auto space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Kelola Hasil Ujian</h1>
                    <p className="text-gray-500">Pilih jadwal ujian untuk menginput nilai dan menerbitkan pengumuman.</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {schedules.map((schedule) => (
                        <Card key={schedule.id} className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div className="space-y-1">
                                        <CardTitle className="text-lg text-teal-700">{schedule.title}</CardTitle>
                                        <CardDescription className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            {schedule.exam_date}
                                        </CardDescription>
                                    </div>
                                    <Badge variant={schedule.mode === 'online' ? 'default' : 'secondary'}>
                                        {schedule.mode}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-sm text-gray-600 space-y-2">
                                    <div className="flex items-center gap-2">
                                        <Users className="w-4 h-4 text-orange-600" />
                                        <span>{schedule.participants_count} Peserta Terdaftar</span>
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="bg-gray-50 border-t flex justify-end">
                                <Button
                                    size="sm"
                                    className="bg-teal-600 hover:bg-teal-700"
                                    onClick={() => router.get(`/operator/exam-results/${schedule.id}`)}
                                >
                                    Input Nilai
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}

                    {schedules.length === 0 && (
                        <div className="col-span-full text-center py-12 bg-gray-50 rounded-lg">
                            <p className="text-gray-500">Belum ada jadwal ujian yang dibuat.</p>
                            <Button variant="link" onClick={() => router.get('/exam-schedules')}>
                                Buat Jadwal Baru
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
