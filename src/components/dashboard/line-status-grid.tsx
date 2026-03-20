
"use client"

import { Card, CardContent } from "@/components/ui/card";
import { LINE_STATUSES } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { Settings, Play, Pause, AlertTriangle } from "lucide-react";

export function LineStatusGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {LINE_STATUSES.map((line) => (
        <Card key={line.id} className="glass-card hover:bg-secondary/20 transition-all group">
          <CardContent className="p-5">
            <div className="flex justify-between items-start mb-6">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-muted-foreground">{line.id}</span>
                <h3 className="font-bold font-headline">Assembly Core</h3>
              </div>
              <Badge 
                variant="outline" 
                className={cn(
                  "gap-1.5 px-2 py-0.5 text-[10px] font-bold uppercase",
                  line.status === 'Running' ? "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" :
                  line.status === 'Maintenance' ? "text-amber-400 bg-amber-400/10 border-amber-400/20" :
                  "text-destructive bg-destructive/10 border-destructive/20"
                )}
              >
                <span className={cn(
                  "size-1.5 rounded-full",
                  line.status === 'Running' ? "bg-emerald-400 animate-pulse" :
                  line.status === 'Maintenance' ? "bg-amber-400" :
                  "bg-destructive"
                )} />
                {line.status}
              </Badge>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Health Status</span>
                  <span className="font-medium">{line.health}%</span>
                </div>
                <Progress value={line.health} className="h-1 bg-secondary" />
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="space-y-0.5">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-tighter">Cycle Time</span>
                  <p className="text-sm font-semibold">{line.cycleTime}</p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-tighter">Daily Units</span>
                  <p className="text-sm font-semibold">{line.units}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-border/50 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="flex-1 h-8 rounded-md bg-secondary/50 flex items-center justify-center hover:bg-secondary transition-colors">
                <Settings className="size-3.5 text-muted-foreground" />
              </button>
              {line.status === 'Running' ? (
                <button className="flex-1 h-8 rounded-md bg-amber-500/10 text-amber-500 flex items-center justify-center hover:bg-amber-500/20 transition-colors">
                  <Pause className="size-3.5" />
                </button>
              ) : (
                <button className="flex-1 h-8 rounded-md bg-emerald-500/10 text-emerald-500 flex items-center justify-center hover:bg-emerald-500/20 transition-colors">
                  <Play className="size-3.5" />
                </button>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
