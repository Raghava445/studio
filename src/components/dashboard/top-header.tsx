"use client"

import { Search, Bell, Zap, LayoutDashboard, FolderKanban, Factory, ShieldCheck, Truck, LifeBuoy, User, LogOut } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from "@/components/ui/dropdown-menu";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface TopHeaderProps {
  activeModule: string;
  onModuleChange: (module: string) => void;
  onLogout: () => void;
}

const navigationItems = [
  { id: "dashboard", title: "Executive Dashboard", icon: LayoutDashboard },
  { id: "programs", title: "Program Tracking", icon: FolderKanban },
  { id: "production", title: "Site Production", icon: Factory },
  { id: "quality", title: "Quality & Compliance", icon: ShieldCheck },
  { id: "supply-chain", title: "Supply Chain", icon: Truck },
  { id: "after-sales", title: "Service & Support", icon: LifeBuoy },
];

export function TopHeader({ activeModule, onModuleChange, onLogout }: TopHeaderProps) {
  return (
    <header className="h-16 border-b border-white/10 bg-slate-950 sticky top-0 z-50 flex items-center px-6 gap-8 shadow-2xl transition-all duration-300">
      <div className="flex items-center gap-3 shrink-0 border-r border-white/10 pr-8 h-10">
        <div className="size-9 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
          <Zap className="size-5 text-white fill-white" />
        </div>
        <div className="flex flex-col -space-y-1">
          <span className="font-black text-xl tracking-tighter text-white">
            Factory<span className="text-primary">IQ</span>
          </span>
          <span className="text-[7px] font-black uppercase text-slate-400 tracking-[0.3em]">Excellence Portal</span>
        </div>
      </div>

      <nav className="hidden lg:flex items-center gap-1 flex-1 h-full pt-1 overflow-hidden">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onModuleChange(item.id)}
            className={cn(
              "flex items-center gap-2 px-3 h-full relative transition-all text-[9px] font-black uppercase tracking-widest whitespace-nowrap group",
              activeModule === item.id 
                ? "text-primary" 
                : "text-slate-400 hover:text-white"
            )}
          >
            <item.icon className={cn(
              "size-3.5 transition-transform group-hover:scale-110",
              activeModule === item.id ? "text-primary" : "text-slate-500 group-hover:text-primary"
            )} />
            {item.title}
            {activeModule === item.id && (
              <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary rounded-t-full shadow-[0_-2px_8px_hsl(var(--primary)/0.6)]" />
            )}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-4 ml-auto">
        <div className="relative max-w-[150px] hidden xl:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3 text-slate-500" />
          <Input 
            placeholder="Quick search..." 
            className="pl-9 bg-white/5 border-none h-8 text-white focus-visible:ring-primary/50 text-[10px] font-bold rounded-lg placeholder:text-slate-600"
            onKeyDown={(e) => e.key === 'Enter' && toast({ title: "Global Search", description: "Querying manufacturing artifacts..." })}
          />
        </div>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative h-9 w-9 hover:bg-white/10 rounded-lg group">
                <Bell className="size-4 text-slate-400 group-hover:text-white" />
                <span className="absolute top-2.5 right-2.5 size-1.5 bg-destructive rounded-full border border-slate-950" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 p-0 rounded-xl overflow-hidden shadow-2xl border-none bg-slate-900 text-white">
              <div className="p-4 bg-primary text-white">
                <h3 className="font-black text-[10px] uppercase tracking-widest">Precision Alerts</h3>
              </div>
              <div className="p-2 space-y-1">
                <DropdownMenuItem className="p-4 rounded-lg focus:bg-white/5 cursor-pointer flex flex-col items-start gap-1" onClick={() => toast({ title: "Critical Alert", description: "Yield variance detected on Line C." })}>
                  <div className="flex justify-between w-full">
                    <span className="text-[10px] font-black text-destructive uppercase tracking-widest">Quality Escape</span>
                    <span className="text-[9px] text-slate-400">2m ago</span>
                  </div>
                  <p className="text-[11px] font-medium text-slate-300 leading-relaxed">NCR-8821: Critical component mismatch in SMT line.</p>
                </DropdownMenuItem>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg bg-primary/10 hover:bg-primary/20 group transition-all">
                <User className="size-4 text-primary" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 p-2 rounded-xl border-none bg-slate-900 text-white shadow-2xl">
              <DropdownMenuLabel className="text-[10px] font-black uppercase text-slate-400 px-3 py-2">Account Control</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-white/10" />
              <DropdownMenuItem className="rounded-lg focus:bg-white/5 cursor-pointer py-2 px-3 flex items-center gap-3">
                <User className="size-4 text-slate-400" />
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold">Admin Profile</span>
                  <span className="text-[9px] text-slate-500">Nexgile Superuser</span>
                </div>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-white/10" />
              <DropdownMenuItem 
                className="rounded-lg focus:bg-destructive/20 cursor-pointer py-3 px-3 flex items-center gap-3 text-destructive"
                onClick={onLogout}
              >
                <LogOut className="size-4" />
                <span className="text-[11px] font-black uppercase tracking-widest">Terminate Session</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
