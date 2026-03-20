
"use client"

import { 
  LayoutDashboard, 
  Factory, 
  BarChart3, 
  AlertTriangle, 
  Settings, 
  History, 
  Zap,
  ChevronRight
} from "lucide-react";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem 
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const navigationItems = [
  { title: "Dashboard", icon: LayoutDashboard, active: true },
  { title: "Production Lines", icon: Factory },
  { title: "Analytics", icon: BarChart3 },
  { title: "Alert Logs", icon: AlertTriangle },
  { title: "History", icon: History },
];

export function DashboardSidebar() {
  return (
    <Sidebar className="border-r border-border/50">
      <SidebarHeader className="h-16 flex items-center px-6 border-b border-border/50">
        <div className="flex items-center gap-2">
          <div className="size-8 bg-primary rounded-lg flex items-center justify-center primary-glow">
            <Zap className="size-5 text-white fill-white" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight">
            Pulse<span className="text-primary">Suite</span>
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Monitoring
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    isActive={item.active}
                    className={cn(
                      "h-11 px-4 transition-all duration-200 group",
                      item.active ? "bg-sidebar-accent/10" : "hover:bg-sidebar-accent/5"
                    )}
                  >
                    <item.icon className={cn(
                      "size-5 mr-2",
                      item.active ? "text-accent" : "text-muted-foreground group-hover:text-primary"
                    )} />
                    <span className={cn(
                      "font-medium",
                      item.active ? "text-foreground" : "text-muted-foreground"
                    )}>{item.title}</span>
                    {item.active && <ChevronRight className="ml-auto size-4 text-accent" />}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            System
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton className="h-11 px-4 hover:bg-sidebar-accent/5">
                  <Settings className="size-5 mr-2 text-muted-foreground" />
                  <span className="font-medium text-muted-foreground">Configuration</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
