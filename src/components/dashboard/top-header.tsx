"use client"

import { Search, Bell, Filter, Calendar, User, Zap, LayoutDashboard, FolderKanban, Factory, ShieldCheck, Truck, LifeBuoy } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface TopHeaderProps {
  activeModule: string;
  onModuleChange: (module: string) => void;
}

const navigationItems = [
  { id: "dashboard", title: "Dashboard", icon: LayoutDashboard },
  { id: "programs", title: "Programs", icon: FolderKanban },
  { id: "production", title: "Production", icon: Factory },
  { id: "quality", title: "Quality", icon: ShieldCheck },
  { id: "supply-chain", title: "Supply Chain", icon: Truck },
  { id: "after-sales", title: "Support", icon: LifeBuoy },
];

export function TopHeader({ activeModule, onModuleChange }: TopHeaderProps) {
  return (
    <header className="h-20 border-b border-border/50 bg-white/80 backdrop-blur-md sticky top-0 z-50 flex items-center px-6 gap-8">
      <div className="flex items-center gap-2 shrink-0 border-r border-border/50 pr-8 h-10">
        <div className="size-8 bg-primary rounded-lg flex items-center justify-center shadow-sm">
          <Zap className="size-5 text-white fill-white" />
        </div>
        <span className="font-headline font-bold text-xl tracking-tight text-foreground">
          Factory<span className="text-primary">IQ</span>
        </span>
      </div>

      <nav className="hidden lg:flex items-center gap-1 flex-1 h-full pt-1">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onModuleChange(item.id)}
            className={cn(
              "flex items-center gap-2 px-4 h-full relative transition-all text-sm font-semibold whitespace-nowrap",
              activeModule === item.id 
                ? "text-primary" 
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <item.icon className="size-4" />
            {item.title}
            {activeModule === item.id && (
              <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary rounded-t-full" />
            )}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-4 ml-auto">
        <div className="relative max-w-[200px] hidden xl:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input 
            placeholder="Search precision data..." 
            className="pl-10 bg-secondary/30 border-none h-9 focus-visible:ring-primary/50 text-xs"
          />
        </div>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative h-9 w-9">
                <Bell className="size-5 text-muted-foreground" />
                <span className="absolute top-2 right-2 size-2 bg-destructive rounded-full border-2 border-white" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <div className="p-4 border-b border-border/50">
                <h3 className="font-semibold text-sm">System Alerts</h3>
              </div>
              <DropdownMenuItem className="p-4 focus:bg-destructive/5" onClick={() => toast({ title: "Critical Alert", description: "Escalated to Quality Manager." })}>
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between">
                    <span className="text-sm font-bold text-destructive">Quality Escape (Line C)</span>
                    <span className="text-[10px] text-muted-foreground">3m ago</span>
                  </div>
                  <p className="text-xs text-muted-foreground">NCR-8821 triggered: Critical defect identified.</p>
                </div>
              </DropdownMenuItem>
              <div className="p-2 border-t border-border/50 text-center">
                <Button variant="link" size="sm" className="text-xs text-primary">View All Notifications</Button>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full bg-secondary/30 hover:bg-primary/10 group transition-colors">
            <User className="size-5 text-muted-foreground group-hover:text-primary" />
          </Button>
        </div>
      </div>
    </header>
  );
}
