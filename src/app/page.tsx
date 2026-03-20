"use client"

import { useState, useEffect } from "react";
import { DashboardSidebar } from "@/components/dashboard/sidebar-nav";
import { TopHeader } from "@/components/dashboard/top-header";
import { KPICard } from "@/components/dashboard/kpi-card";
import { ProductionCharts } from "@/components/dashboard/production-charts";
import { AnomalyDetector } from "@/components/dashboard/anomaly-detector";
import { LineStatusGrid } from "@/components/dashboard/line-status-grid";
import { generateProductionData } from "@/lib/mock-data";
import { SidebarInset } from "@/components/ui/sidebar";
import { 
  Zap, 
  Activity, 
  ShieldCheck, 
  Clock, 
  RefreshCw,
  Thermometer,
  Waves
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const [productionData, setProductionData] = useState(generateProductionData());
  const [lastUpdated, setLastUpdated] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setProductionData(generateProductionData());
      setLastUpdated(new Date());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  // Calculate current precise values for top KPIs
  const current = productionData[productionData.length - 1];

  return (
    <div className="flex min-h-screen w-full bg-background">
      <DashboardSidebar />
      <SidebarInset className="bg-background">
        <TopHeader />
        
        <main className="p-6 space-y-8 max-w-[1600px] mx-auto w-full">
          {/* Dashboard Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-2xl font-extrabold font-headline tracking-tight text-foreground">Production Intelligence</h1>
              <p className="text-sm text-muted-foreground">High-precision telemetry and AI-driven operational diagnostics.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end mr-2">
                <span className="text-[9px] font-black uppercase text-muted-foreground tracking-[0.2em]">Network Status</span>
                <div className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_hsl(var(--chart-3))]" />
                  <span className="text-[11px] font-bold">L-NODE OPERATIONAL</span>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setProductionData(generateProductionData())}
                className="bg-white border-border shadow-sm gap-2 h-9 text-xs font-bold"
              >
                <RefreshCw className="size-3.5 text-primary" />
                Refresh
              </Button>
            </div>
          </div>

          {/* KPI Grid - Top Placement */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            <KPICard 
              title="Global OEE" 
              value={current.oee} 
              unit="%" 
              trend={2.42} 
              icon={Activity} 
              color="primary"
            />
            <KPICard 
              title="Precision Throughput" 
              value={current.unitsProduced} 
              unit="u/hr" 
              trend={12.54} 
              icon={Zap} 
              color="accent"
            />
            <KPICard 
              title="Quality Index" 
              value={(100 - current.defectRate * 100).toFixed(4)} 
              unit="%" 
              trend={0.81} 
              icon={ShieldCheck} 
              color="success"
            />
            <KPICard 
              title="Downtime Offset" 
              value="42.5" 
              unit="min" 
              trend={-5.22} 
              icon={Clock} 
              color="destructive"
            />
            <KPICard 
              title="Core Temp" 
              value={current.temperature} 
              unit="°C" 
              trend={1.15} 
              icon={Thermometer} 
              color="warning"
            />
            <KPICard 
              title="Vibration" 
              value={current.vibrationLevel} 
              unit="mm/s" 
              trend={-0.85} 
              icon={Waves} 
              color="info"
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <ProductionCharts data={productionData} />
            </div>
            <div className="xl:col-span-1">
              <AnomalyDetector productionData={productionData} />
            </div>
          </div>

          {/* Production Line Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold font-headline flex items-center gap-2">
                <div className="size-1.5 rounded-full bg-primary" />
                Line-Specific Telemetry
              </h2>
              <Button variant="link" className="text-primary text-xs font-bold uppercase tracking-wider">Expand Detailed Logs</Button>
            </div>
            <LineStatusGrid />
          </div>

          {/* Footer Metadata */}
          <footer className="pt-8 pb-4 border-t border-border flex items-center justify-between text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            <p>PulseSuite v2.5.0-PRO-PRECISION</p>
            <p>Last Precision Sync: {lastUpdated.toLocaleTimeString()}</p>
          </footer>
        </main>
      </SidebarInset>
    </div>
  );
}
