"use client"

import { Search, Bell, Zap, LayoutDashboard, FolderKanban, Factory, ShieldCheck, Truck, LifeBuoy, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface TopHeaderProps {
  activeModule: string;
  onModuleChange: (module: string) => void;
}

const navigationItems = [
  { id: "dashboard", title: "Executive Dashboard", icon: LayoutDashboard },
  { id: "programs", title: "Program Tracking", icon: FolderKanban },
  { id: "production", title: "Site Production", icon: Factory },
  { id: "quality", title: "Quality & Compliance", icon: ShieldCheck },
  { id: "supply-chain", title: "Supply Chain", icon: Truck },
  { id: "after-sales", title: "Service & Support", icon: LifeBuoy },
];

export function TopHeader({ activeModule, onModuleChange }: TopHeaderProps) {
  return (
    <header className="h-20 border-b border-border/50 bg-white/95 backdrop-blur-md sticky top-0 z-50 flex items-center px-6 gap-8 shadow-sm">
      <div className="flex items-center gap-2 shrink-0 border-r border-border/50 pr-8 h-10">
        <div className="size-9 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
          <Zap className="size-5 text-white fill-white" />
        </div>
        <div className="flex flex-col -space-y-1">
          <span className="font-black text-xl tracking-tighter text-foreground">
            Factory<span className="text-primary">IQ</span>
          </span>
          <span className="text-[8px] font-black uppercase text-muted-foreground tracking-[0.2em]">Excellence Portal</span>
        </div>
      </div>

      <nav className="hidden lg:flex items-center gap-1 flex-1 h-full pt-1 overflow-x-auto no-scrollbar">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onModuleChange(item.id)}
            className={cn(
              "flex items-center gap-2 px-5 h-full relative transition-all text-xs font-black uppercase tracking-widest whitespace-nowrap group",
              activeModule === item.id 
                ? "text-primary" 
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <item.icon className={cn(
              "size-4 transition-transform group-hover:scale-110",
              activeModule === item.id ? "text-primary" : "text-muted-foreground group-hover:text-primary"
            )} />
            {item.title}
            {activeModule === item.id && (
              <span className="absolute bottom-0 left-5 right-5 h-1 bg-primary rounded-t-full shadow-[0_-2px_8px_hsl(var(--primary)/0.4)]" />
            )}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-4 ml-auto">
        <div className="relative max-w-[200px] hidden xl:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input 
            placeholder="Search precision data..." 
            className="pl-10 bg-slate-100 border-none h-10 focus-visible:ring-primary/50 text-[11px] font-bold rounded-xl"
            onKeyDown={(e) => e.key === 'Enter' && toast({ title: "Global Search", description: "Querying manufacturing artifacts..." })}
          />
        </div>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative h-10 w-10 hover:bg-slate-100 rounded-xl">
                <Bell className="size-5 text-muted-foreground" />
                <span className="absolute top-2.5 right-2.5 size-2 bg-destructive rounded-full border-2 border-white" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 p-0 rounded-2xl overflow-hidden shadow-2xl border-none">
              <div className="p-4 bg-primary text-white">
                <h3 className="font-black text-xs uppercase tracking-widest">Active System Alerts</h3>
              </div>
              <div className="p-2 space-y-1">
                <DropdownMenuItem className="p-4 rounded-xl focus:bg-destructive/5 cursor-pointer" onClick={() => toast({ title: "Critical Alert", description: "Yield variance detected on Line C." })}>
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between">
                      <span className="text-xs font-black text-destructive uppercase tracking-widest">Quality Escape</span>
                      <span className="text-[10px] text-muted-foreground">3m ago</span>
                    </div>
                    <p className="text-[11px] font-medium text-muted-foreground leading-relaxed">NCR-8821 triggered: Critical component mismatch in assembly node.</p>
                  </div>
                </DropdownMenuItem>
              </div>
              <div className="p-2 border-t border-border/50 text-center">
                <Button variant="link" size="sm" className="text-[10px] font-black uppercase text-primary" onClick={() => toast({ title: "Alerts", description: "Opening notification center..." })}>View All Alerts</Button>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl bg-slate-100 hover:bg-primary/10 group transition-all" onClick={() => toast({ title: "User Profile", description: "Loading system administrative access..." })}>
            <User className="size-5 text-muted-foreground group-hover:text-primary" />
          </Button>
        </div>
      </div>
    </header>
  );
}
