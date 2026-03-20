"use client"

import { 
  LayoutDashboard, 
  Target, 
  Factory, 
  ShieldCheck, 
  Truck, 
  Settings, 
  LifeBuoy,
  ChevronRight,
  Zap,
  FolderKanban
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

interface SidebarProps {
  activeModule: string;
  onModuleChange: (module: string) => void;
}

const navigationItems = [
  { id: "dashboard", title: "Executive Dashboard", icon: LayoutDashboard },
  { id: "programs", title: "Program Tracking", icon: FolderKanban },
  { id: "production", title: "Multi-site Production", icon: Factory },
  { id: "quality", title: "Quality & Compliance", icon: ShieldCheck },
  { id: "supply-chain", title: "Supply Chain", icon: Truck },
  { id: "after-sales", title: "After-Sales Support", icon: LifeBuoy },
];

export function DashboardSidebar({ activeModule, onModuleChange }: SidebarProps) {
  return (
    <Sidebar className="border-r border-border/50">
      <SidebarHeader className="h-16 flex items-center px-6 border-b border-border/50">
        <div className="flex items-center gap-2">
          <div className="size-8 bg-primary rounded-lg flex items-center justify-center shadow-sm">
            <Zap className="size-5 text-white fill-white" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight text-foreground">
            Factory<span className="text-primary">IQ</span>
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Operations Portal
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton 
                    isActive={activeModule === item.id}
                    onClick={() => onModuleChange(item.id)}
                    className={cn(
                      "h-11 px-4 transition-all duration-200 group",
                      activeModule === item.id ? "bg-primary/5" : "hover:bg-accent"
                    )}
                  >
                    <item.icon className={cn(
                      "size-5 mr-2 transition-colors",
                      activeModule === item.id ? "text-primary" : "text-muted-foreground group-hover:text-primary"
                    )} />
                    <span className={cn(
                      "font-medium",
                      activeModule === item.id ? "text-foreground" : "text-muted-foreground"
                    )}>{item.title}</span>
                    {activeModule === item.id && <ChevronRight className="ml-auto size-4 text-primary" />}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Configuration
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton className="h-11 px-4 hover:bg-accent">
                  <Settings className="size-5 mr-2 text-muted-foreground" />
                  <span className="font-medium text-muted-foreground">System Admin</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
