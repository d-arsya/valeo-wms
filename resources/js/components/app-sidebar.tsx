import { Link, usePage } from '@inertiajs/react';
import {
    ArrowLeftRight,
    BarChart3,
    ClipboardList,
    Cpu,
    Printer,
    QrCode,
    ScanLine,
    Warehouse,
    Users,
    Tag,
    FolderOpen,
    Layers,
    Database,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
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
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: BarChart3,
    },
    {
        title: 'Spareparts',
        href: '/spareparts',
        icon: Warehouse,
    },
    {
        title: 'Material Requests',
        href: '/material-requests',
        icon: ClipboardList,
    },
    {
        title: 'BOM Mesin',
        href: '/bom',
        icon: Cpu,
    },
    {
        title: 'Masterdata',
        href: '/brands',
        icon: Database,
        children: [
            {
                title: 'Brands',
                href: '/brands',
                icon: Tag,
            },
            {
                title: 'Categories',
                href: '/categories',
                icon: FolderOpen,
            },
            {
                title: 'Racks',
                href: '/racks',
                icon: Layers,
            },
        ],
    },
    {
        title: 'Scanner',
        href: '/scanner',
        icon: ScanLine,
    },
    {
        title: 'Reports',
        href: '/reports',
        icon: QrCode,
    },
    {
        title: 'Cetak QR Code',
        href: '/qr-codes/print',
        icon: Printer,
    },
    {
        title: 'Users',
        href: '/users',
        icon: Users,
    },
];

export function AppSidebar() {
    const pageProps = usePage().props as {
        auth: { user?: { role?: string } };
        manusync?: { portal_url?: string; pending_mr_count?: number };
    };
    const { auth, manusync } = pageProps;
    const isAdmin = auth.user?.role === 'admin';

    const filteredNavItems = mainNavItems.filter((item) => {
        if (item.href === '/users' || item.href === '/bom') {
            return isAdmin;
        }

        if (item.title === 'Masterdata') {
            return isAdmin;
        }

        if (item.href === '/qr-codes/print') {
            return isAdmin;
        }

        return true;
    });

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={filteredNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild tooltip="Kembali ke ManuSync Portal">
                            <a href={manusync?.portal_url ?? 'http://portal.manusync.localhost:8080/dashboard'}>
                                <ArrowLeftRight className="size-4" />
                                <span>ManuSync Portal</span>
                            </a>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
