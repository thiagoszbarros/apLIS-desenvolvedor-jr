import { useNavigate, useRouterState } from '@tanstack/react-router'
import {
    Activity, Globe,
    Stethoscope,
    Users
} from 'lucide-react'
import { useI18n } from '../../contexts/I18nContext'
import { cn } from '../../lib/utils'
import {
    Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent,
    SidebarGroupLabel, SidebarHeader,
    SidebarMenu,
    SidebarMenuButton, SidebarMenuItem,
    SidebarRail, SidebarSeparator
} from '../ui/sidebar'

const NAV = [
    { path: '/pacientes', icon: Users, labelKey: 'pacientes' },
    { path: '/medicos', icon: Stethoscope, labelKey: 'medicos' },
]

export default function AppSidebar() {
    const navigate = useNavigate()
    const pathname = useRouterState({ select: (s) => s.location.pathname })
    const { t, locale, setLocale, SUPPORTED_LOCALES } = useI18n()
    return (
        <Sidebar collapsible="icon">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent">
                            <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                <Activity className="size-4" />
                            </div>
                            <div className="grid flex-1 text-left text-sm leading-tight">
                                <span className="truncate font-syne font-bold text-sidebar-accent-foreground tracking-wide">
                                    apLIS
                                </span>
                                <span className="truncate text-xs text-sidebar-foreground/60">Admin Panel</span>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>{t('nav_menu')}</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {NAV.map((item) => (
                                <SidebarMenuItem key={item.path}>
                                    <SidebarMenuButton
                                        tooltip={t(item.labelKey)}
                                        isActive={pathname === item.path}
                                        onClick={() => navigate({ to: item.path })}
                                        className={cn(
                                            pathname === item.path
                                                ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                                                : 'text-sidebar-foreground'
                                        )}
                                    >
                                        <item.icon />
                                        <span>{t(item.labelKey)}</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <SidebarSeparator />
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton tooltip={t('trocar_idioma')} size="sm">
                            <Globe className="size-4 text-sidebar-foreground/70" />
                            <select
                                value={locale}
                                onChange={(e) => setLocale(e.target.value)}
                                className="bg-transparent text-sidebar-foreground text-xs outline-none cursor-pointer w-full border py-1 rounded"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {SUPPORTED_LOCALES.map((loc) => (
                                    <option key={loc} value={loc} className="bg-sidebar text-sidebar-foreground">
                                        {loc}
                                    </option>
                                ))}
                            </select>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>

            <SidebarRail />
        </Sidebar>
    )
}