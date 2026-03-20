
"use client"

import { Search, Bell, Filter, Calendar, User } from "lucide-react";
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

export function TopHeader() {
  return (
    <header className="h-16 border-b border-border/50 bg-background/50 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-6">
      <div className="flex items-center gap-4 flex-1">
        <SidebarTrigger />
        <div className="relative max-w-md w-full hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input 
            placeholder="Search lines, metrics, or events..." 
            className="pl-10 bg-secondary/50 border-none h-9 focus-visible:ring-primary/50"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden lg:flex items-center gap-2 border-r border-border/50 pr-4 mr-1">
          <Button variant="ghost" size="sm" className="text-muted-foreground gap-2">
            <Calendar className="size-4" />
            <span>Last 24 Hours</span>
          </Button>
          <Button variant="outline" size="sm" className="bg-secondary/30 border-border/50 gap-2">
            <Filter className="size-4 text-accent" />
            <span>Filters</span>
          </Button>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative h-10 w-10">
              <Bell className="size-5 text-muted-foreground" />
              <span className="absolute top-2.5 right-2.5 size-2 bg-destructive rounded-full border-2 border-background" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="p-4 border-b border-border/50">
              <h3 className="font-semibold">Recent Alerts</h3>
            </div>
            <DropdownMenuItem className="p-4 focus:bg-destructive/10">
              <div className="flex flex-col gap-1">
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-destructive">Critical Deviation</span>
                  <span className="text-xs text-muted-foreground">2m ago</span>
                </div>
                <p className="text-xs text-muted-foreground">Line C defect rate spiked to 12% in the last batch.</p>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="p-4">
              <div className="flex flex-col gap-1">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Maintenance Due</span>
                  <span className="text-xs text-muted-foreground">45m ago</span>
                </div>
                <p className="text-xs text-muted-foreground">Line B scheduled maintenance in 2 hours.</p>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-secondary/30 overflow-hidden">
          <User className="size-5 text-muted-foreground" />
        </Button>
      </div>
    </header>
  );
}
