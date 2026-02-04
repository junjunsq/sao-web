import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { resolveUrl } from '@/lib/utils';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import {
    FileCheck,
    AlertTriangle,
    Building,
    Calendar,
    HelpCircle,
    FileText,
    Megaphone,
    Lightbulb,
    MessageSquare,
} from 'lucide-react';

const saoNavItems: NavItem[] = [
    {
        title: 'Clearances',
        href: '/sao/clearances',
        icon: FileCheck,
    },
    {
        title: 'Organizations',
        href: '/sao/organizations',
        icon: Building,
    },
    {
        title: 'Events',
        href: '/sao/events',
        icon: Calendar,
    },
    {
        title: 'Activities',
        href: '/sao/activities',
        icon: Lightbulb,
    },
    {
        title: 'Concerns',
        href: '/sao/concerns',
        icon: HelpCircle,
    },
    {
        title: 'Documents',
        href: '/sao/documents',
        icon: FileText,
    },
    {
        title: 'Discipline',
        href: '/sao/discipline',
        icon: AlertTriangle,
    },
    {
        title: 'Announcements',
        href: '/sao/announcements',
        icon: Megaphone,
    },
    {
        title: 'Messages',
        href: '/sao/chat',
        icon: MessageSquare,
    },
];

export function NavSAO() {
    const page = usePage();
    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarGroupLabel>Student Affairs Office</SidebarGroupLabel>
            <SidebarMenu>
                {saoNavItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton
                            asChild
                            isActive={page.url.startsWith(
                                resolveUrl(item.href),
                            )}
                            tooltip={{ children: item.title }}
                        >
                            <Link href={item.href} prefetch>
                                {item.icon && <item.icon />}
                                <span>{item.title}</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </SidebarGroup>
    );
}
