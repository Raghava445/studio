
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
  RefreshCw 
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const [productionData, setProductionData] = useState(generateProductionData());
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Real-time data simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setProductionData(generateProductionData());
      setLastUpdated(new Date());
    }, 30000); // Update every 30 seconds for simulation
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex min-h-screen w-full">
      <DashboardSidebar />
      <SidebarInset className="bg-background">
        <TopHeader />
        
        <main className="p-6 space-y-8 max-w-[1600px] mx-auto w-full">
          {/* Dashboard Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold font-headline tracking-tight">System Overview</h1>
              <p className="text-muted-foreground">Real-time telemetry and predictive operational insights.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end mr-2">
                <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">Live Status</span>
                <div className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-medium">All systems operational</span>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setProductionData(generateProductionData())}
                className="bg-secondary/30 border-border/50 gap-2 h-9"
              >
                <RefreshCw className="size-3.5" />
                <span className="text-xs">Refresh Data</span>
              </Button>
            </div>
          </div>

          {/* KPI Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard 
              title="Overall Efficiency (OEE)" 
              value={87.4} 
              unit="%" 
              trend={2.4} 
              icon={Activity} 
              color="primary"
            />
            <KPICard 
              title="Throughput Rate" 
              value="3,240" 
              unit="units/hr" 
              trend={12.5} 
              icon={Zap} 
              color="accent"
            />
            <KPICard 
              title="Quality Yield" 
              value={99.2} 
              unit="%" 
              trend={0.8} 
              icon={ShieldCheck} 
              color="primary"
            />
            <KPICard 
              title="Downtime Total" 
              value="42" 
              unit="min" 
              trend={-5.2} 
              icon={Clock} 
              color="primary"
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
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold font-headline">Line-Level Status</h2>
              <Button variant="link" className="text-accent text-sm font-semibold">View Detail Report</Button>
            </div>
            <LineStatusGrid />
          </div>

          {/* Footer Metadata */}
          <footer className="pt-8 pb-4 border-t border-border/50 flex items-center justify-between text-xs text-muted-foreground">
            <p>© 2024 Production Pulse Suite v2.4.0</p>
            <p>Last heartbeat received: {lastUpdated.toLocaleTimeString()}</p>
          </footer>
        </main>
      </SidebarInset>
    </div>
  );
}
