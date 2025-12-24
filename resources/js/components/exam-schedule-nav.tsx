import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { SidebarGroup, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { router } from '@inertiajs/react';
import { CalendarCheck, ChevronRight, Clock, MapPin, Monitor } from 'lucide-react';
import { useState } from 'react';

interface ExamScheduleNavProps {
    biodata: any;
}

export function ExamScheduleNav({ biodata }: ExamScheduleNavProps) {
    const [isOpen, setIsOpen] = useState(false);

    // Don't show if no exam schedule
    if (!biodata?.exam_mode || !biodata?.exam_schedule) {
        return null;
    }

    const schedule = biodata.exam_schedule;
    const examDate = new Date(schedule.exam_date);

    return (
        <SidebarGroup>
            <Collapsible open={isOpen} onOpenChange={setIsOpen} className="group/collapsible">
                <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                        <SidebarMenuButton tooltip="Jadwal Ujian">
                            <CalendarCheck className="h-4 w-4" />
                            <span>Jadwal Ujian</span>
                            <ChevronRight className={`ml-auto h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`} />
                        </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                        <div className="px-4 py-3 space-y-3 bg-orange-50/50 border-l-2 border-orange-500 ml-4 mt-1">
                            {/* Schedule Title */}
                            <div>
                                <p className="text-xs font-semibold text-orange-900">{schedule.title}</p>
                            </div>

                            {/* Mode */}
                            <div className="flex items-center gap-2 text-xs text-orange-700">
                                <Monitor className="h-3 w-3" />
                                <span className="font-medium">
                                    {biodata.exam_mode === 'online' ? 'Online' : 'Offline'}
                                </span>
                            </div>

                            {/* Date */}
                            <div className="flex items-center gap-2 text-xs text-orange-700">
                                <CalendarCheck className="h-3 w-3" />
                                <span>
                                    {examDate.toLocaleDateString('id-ID', {
                                        weekday: 'short',
                                        day: 'numeric',
                                        month: 'short',
                                        year: 'numeric'
                                    })}
                                </span>
                            </div>

                            {/* Time */}
                            <div className="flex items-center gap-2 text-xs text-orange-700">
                                <Clock className="h-3 w-3" />
                                <span>{schedule.start_time} - {schedule.end_time}</span>
                            </div>

                            {/* Location (if offline) */}
                            {biodata.exam_mode === 'offline' && schedule.location && (
                                <div className="flex items-center gap-2 text-xs text-orange-700">
                                    <MapPin className="h-3 w-3" />
                                    <span className="text-xs">{schedule.location}</span>
                                </div>
                            )}

                            {/* Enter Exam Button */}
                            {!biodata.exam_completed_at && (
                                <Button
                                    size="sm"
                                    className="w-full bg-orange-600 hover:bg-orange-700 text-white text-xs h-8"
                                    onClick={() => router.get('/exam/start')}
                                >
                                    Masuk Ruang Ujian
                                </Button>
                            )}

                            {biodata.exam_completed_at && (
                                <div className="text-xs text-center text-green-700 font-medium py-1 bg-green-100 rounded">
                                    ✓ Ujian Selesai
                                </div>
                            )}
                        </div>
                    </CollapsibleContent>
                </SidebarMenuItem>
            </Collapsible>
        </SidebarGroup>
    );
}
