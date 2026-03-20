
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
  color?: "primary" | "accent" | "destructive";
}

export function KPICard({ title, value, unit, trend, icon: Icon, color = "primary" }: KPICardProps) {
  const isPositive = trend > 0;
  
  return (
    <Card className="glass-card overflow-hidden group hover:border-primary/30 transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className={cn(
            "p-2.5 rounded-xl transition-transform group-hover:scale-110 duration-300",
            color === "primary" ? "bg-primary/20 text-primary primary-glow" :
            color === "accent" ? "bg-accent/20 text-accent accent-glow" :
            "bg-destructive/20 text-destructive"
          )}>
            <Icon className="size-5" />
          </div>
          <div className={cn(
            "flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full",
            isPositive ? "bg-emerald-500/10 text-emerald-400" : "bg-destructive/10 text-destructive"
          )}>
            {isPositive ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
            {Math.abs(trend)}%
          </div>
        </div>
        
        <div className="space-y-1">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{title}</h3>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold font-headline">{value}</span>
            {unit && <span className="text-sm font-medium text-muted-foreground">{unit}</span>}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
