import { ExamScheduleNav } from '@/components/exam-schedule-nav';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import {
    Award,
    BarChart3,
    Calendar,
    ClipboardList,
    CreditCard,
    FileCheck,
    HelpCircle,
    LayoutGrid,
    Megaphone,
    Settings,
    Shield,
    Trophy,
    UserCheck,
    Users
} from 'lucide-react';

// Participant Menu Items
// Participant Menu Items
const participantNavItems: NavItem[] = [
    {
        title: 'Beranda',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Biodata Peserta',
        href: '/biodata',
        icon: FileCheck,
    },
    {
        title: 'Pilih Prodi',
        href: '/selection/prodi',
        icon: Trophy,
    },
    {
        title: 'Pembayaran',
        href: '/payment',
        icon: CreditCard,
    },
    {
        title: 'Pengumuman',
        href: '/announcement',
        icon: Megaphone,
    },
    {
        title: 'Daftar Ulang',
        href: '/re-registration',
        icon: UserCheck,
    },
];

// Operator Menu Items
const operatorNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Verifikasi Biodata',
        href: '/operator/biodata',
        icon: FileCheck,
    },
    {
        title: 'Verifikasi Pembayaran',
        href: '/operator/payment',
        icon: CreditCard,
    },
    {
        title: 'Hasil Ujian',
        href: '/operator/exam-results',
        icon: Award,
    },
    {
        title: 'Kelola Jadwal Ujian',
        href: '/exam-schedules',
        icon: Calendar,
    },
    {
        title: 'Laporan',
        href: '#',
        icon: ClipboardList,
    },
];

// Admin Menu Items
const adminNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Kelola User',
        href: '#',
        icon: Users,
    },
    {
        title: 'Analytics',
        href: '#',
        icon: BarChart3,
    },
    {
        title: 'Konfigurasi Sistem',
        href: '#',
        icon: Settings,
    },
    {
        title: 'Security & Audit',
        href: '#',
        icon: Shield,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Bantuan / FAQ',
        href: '#',
        icon: HelpCircle,
    },
];

export function AppSidebar({ biodata }: { biodata?: any }) {
    const { auth } = usePage().props as any;
    const user = auth?.user;

    // Determine which nav items to show based on role
    let mainNavItems: NavItem[] = participantNavItems;

    if (user?.roles) {
        if (user.roles.some((r: any) => r.name === 'admin')) {
            mainNavItems = adminNavItems;
        } else if (user.roles.some((r: any) => r.name === 'operator')) {
            mainNavItems = operatorNavItems;
        }
    }

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader className="bg-[#003366] text-white">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild className="hover:bg-[#002244] hover:text-white data-[active=true]:bg-[#002244] data-[active=true]:text-white">
                            <Link href="/dashboard" prefetch className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-white font-bold">
                                    SM
                                </div>
                                <div className="grid flex-1 text-left text-sm leading-tight">
                                    <span className="truncate font-semibold">SM ITH 2025</span>
                                    <span className="truncate text-xs text-gray-300">
                                        {user?.roles?.some((r: any) => r.name === 'admin') ? 'Admin Portal' :
                                            user?.roles?.some((r: any) => r.name === 'operator') ? 'Operator Portal' :
                                                'Portal Seleksi Mandiri'}
                                    </span>
                                </div>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                {/* Show exam schedule for participants only */}
                {!user?.roles?.some((r: any) => ['admin', 'operator'].includes(r.name)) && (
                    <ExamScheduleNav biodata={biodata} />
                )}
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
