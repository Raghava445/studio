"use client"

import { Search, Bell, Filter, Calendar, User, LayoutGrid } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";

export function TopHeader() {
  return (
    <header className="h-16 border-b border-border/50 bg-white/80 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-6">
      <div className="flex items-center gap-4 flex-1">
        <SidebarTrigger />
        <div className="relative max-w-md w-full hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input 
            placeholder="Search programs, serial numbers, artifacts..." 
            className="pl-10 bg-secondary/30 border-none h-9 focus-visible:ring-primary/50"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden lg:flex items-center gap-2 border-r border-border/50 pr-4 mr-1">
          <Button variant="ghost" size="sm" className="text-muted-foreground gap-2" onClick={() => toast({ title: "Date Range", description: "Select reporting period..." })}>
            <Calendar className="size-4" />
            <span>Shift Range: Last 24h</span>
          </Button>
          <Button variant="outline" size="sm" className="bg-secondary/30 border-border/50 gap-2" onClick={() => toast({ title: "Filters", description: "Showing global multi-site view." })}>
            <Filter className="size-4 text-primary" />
            <span>Site Filter</span>
          </Button>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative h-10 w-10">
              <Bell className="size-5 text-muted-foreground" />
              <span className="absolute top-2.5 right-2.5 size-2 bg-destructive rounded-full border-2 border-white" />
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
                <p className="text-xs text-muted-foreground">NCR-8821 triggered: Critical defect Mode 4 identified in assembly batch.</p>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="p-4" onClick={() => toast({ title: "Schedule Update", description: "Maintenance window confirmed." })}>
              <div className="flex flex-col gap-1">
                <div className="flex justify-between">
                  <span className="text-sm font-bold">Planned Maintenance</span>
                  <span className="text-[10px] text-muted-foreground">1h ago</span>
                </div>
                <p className="text-xs text-muted-foreground">Line B scheduled for downtime in 4 hours for precision calibration.</p>
              </div>
            </DropdownMenuItem>
            <div className="p-2 border-t border-border/50 text-center">
              <Button variant="link" size="sm" className="text-xs text-primary">View All Notifications</Button>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-secondary/30 hover:bg-primary/10 group transition-colors">
          <User className="size-5 text-muted-foreground group-hover:text-primary" />
        </Button>
      </div>
    </header>
  );
}
