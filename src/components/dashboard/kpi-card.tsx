"use client"

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  unit?: string;
  trend: number;
  icon: LucideIcon;
  color?: "primary" | "accent" | "destructive" | "warning" | "info" | "success";
}

export function KPICard({ title, value, unit, trend, icon: Icon, color = "primary" }: KPICardProps) {
  const isPositive = trend > 0;
  
  const colorMap = {
    primary: "bg-primary/10 text-primary primary-glow",
    accent: "bg-accent/10 text-accent accent-glow",
    destructive: "bg-destructive/10 text-destructive",
    warning: "bg-amber-500/10 text-amber-600 warning-glow",
    info: "bg-sky-500/10 text-sky-600 info-glow",
    success: "bg-emerald-500/10 text-emerald-600",
  };

  return (
    <Card className="glass-card overflow-hidden group hover:border-primary/30 transition-all duration-300 animate-in fade-in zoom-in-95">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className={cn(
            "p-2.5 rounded-xl transition-transform group-hover:scale-110 duration-300",
            colorMap[color]
          )}>
            <Icon className="size-5" />
          </div>
          <div className={cn(
            "flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tight",
            isPositive ? "bg-emerald-500/10 text-emerald-600" : "bg-destructive/10 text-destructive"
          )}>
            {isPositive ? <TrendingUp className="size-2.5" /> : <TrendingDown className="size-2.5" />}
            {Math.abs(trend).toFixed(2)}%
          </div>
        </div>
        
        <div className="space-y-1">
          <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{title}</h3>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold font-headline tracking-tight">{value}</span>
            {unit && <span className="text-xs font-semibold text-muted-foreground ml-0.5">{unit}</span>}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
