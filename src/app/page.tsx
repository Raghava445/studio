"use client"

import { useState, useEffect } from "react";
import { DashboardSidebar } from "@/components/dashboard/sidebar-nav";
import { TopHeader } from "@/components/dashboard/top-header";
import { KPICard } from "@/components/dashboard/kpi-card";
import { ProductionCharts } from "@/components/dashboard/production-charts";
import { AnomalyDetector } from "@/components/dashboard/anomaly-detector";
import { LineStatusGrid } from "@/components/dashboard/line-status-grid";
import { generateProductionData, PROGRAMS, QUALITY_EVENTS, SUPPLY_CHAIN } from "@/lib/mock-data";
import { SidebarInset } from "@/components/ui/sidebar";
import { 
  Zap, 
  Activity, 
  ShieldCheck, 
  Clock, 
  RefreshCw,
  TrendingUp,
  Package,
  AlertTriangle,
  History,
  FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "@/hooks/use-toast";

export default function FactoryIQPortal() {
  const [activeModule, setActiveModule] = useState("dashboard");
  const [productionData, setProductionData] = useState(generateProductionData());
  const [lastUpdated, setLastUpdated] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setProductionData(generateProductionData());
      setLastUpdated(new Date());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const current = productionData[productionData.length - 1];

  const handleRefresh = () => {
    setProductionData(generateProductionData());
    setLastUpdated(new Date());
    toast({
      title: "Data Synced",
      description: "Successfully fetched latest manufacturing telemetry.",
    });
  };

  const renderModule = () => {
    switch (activeModule) {
      case "dashboard":
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              <KPICard title="Global OEE" value={current.oee} unit="%" trend={2.42} icon={Activity} color="primary" />
              <KPICard title="Portfolio Health" value="82.4" unit="%" trend={0.55} icon={TrendingUp} color="success" />
              <KPICard title="Quality Index" value={(100 - current.defectRate * 100).toFixed(4)} unit="%" trend={0.12} icon={ShieldCheck} color="info" />
              <KPICard title="WIP Valuation" value="4.2M" unit="$" trend={1.22} icon={Package} color="accent" />
              <KPICard title="NCR Volume" value="12" unit="active" trend={-5.22} icon={AlertTriangle} color="destructive" />
              <KPICard title="Cycle Variance" value="0.14" unit="s" trend={0.05} icon={Clock} color="warning" />
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2"><ProductionCharts data={productionData} /></div>
              <div className="xl:col-span-1"><AnomalyDetector productionData={productionData} /></div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold font-headline flex items-center gap-2">Live Line Telemetry</h2>
                <Button variant="outline" size="sm" onClick={() => toast({ title: "Opening Logs", description: "Loading historical trace data..." })}>View Full Logs</Button>
              </div>
              <LineStatusGrid />
            </div>
          </div>
        );
      case "programs":
        return (
          <div className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-xl font-bold">Program Portfolio Tracker</CardTitle>
                <CardDescription>Consolidated view of R&D, NPI, and Active Production Projects</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Program ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Health</TableHead>
                      <TableHead>Phase</TableHead>
                      <TableHead>Site</TableHead>
                      <TableHead>Milestone</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {PROGRAMS.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell className="font-mono text-xs">{p.id}</TableCell>
                        <TableCell className="font-semibold">{p.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={cn(
                            "font-bold uppercase text-[10px]",
                            p.health === 'Green' ? "bg-emerald-50 text-emerald-600 border-emerald-200" :
                            p.health === 'Yellow' ? "bg-amber-50 text-amber-600 border-amber-200" :
                            "bg-destructive/5 text-destructive border-destructive/20"
                          )}>
                            {p.health}
                          </Badge>
                        </TableCell>
                        <TableCell>{p.status}</TableCell>
                        <TableCell>{p.site}</TableCell>
                        <TableCell>{p.milestone}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" onClick={() => toast({ title: "Program Details", description: `Loading artifacts for ${p.id}` })}>Explore</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        );
      case "quality":
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>NCR & CAPA Management</CardTitle>
                <CardDescription>Critical quality events and remediation tracking</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {QUALITY_EVENTS.map(event => (
                    <div key={event.id} className="p-4 rounded-lg border bg-secondary/5 flex items-center justify-between group hover:border-primary/50 transition-colors">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-primary">{event.id}</span>
                          <Badge variant="secondary" className="text-[9px] uppercase">{event.type}</Badge>
                        </div>
                        <p className="text-sm font-medium">{event.description}</p>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">{event.date} • {event.status}</p>
                      </div>
                      <Badge className={cn(
                        event.severity === 'High' ? "bg-destructive" : "bg-primary"
                      )}>{event.severity}</Badge>
                    </div>
                  ))}
                  <Button className="w-full mt-2" variant="outline" onClick={() => toast({ title: "New Issue", description: "Opening quality event logger..." })}>Log New Quality Event</Button>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Compliance Library</CardTitle>
                <CardDescription>Industry certifications and audit-ready artifacts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {['ISO 9001:2015', 'AS9100D', 'ISO 13485', 'IATF 16949'].map(cert => (
                  <div key={cert} className="flex items-center justify-between p-3 rounded-lg border bg-white shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded bg-primary/10 flex items-center justify-center">
                        <FileText className="size-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">{cert}</p>
                        <p className="text-[10px] text-muted-foreground">Expires: Dec 2025</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => toast({ title: "Document Download", description: `Fetching compliance pack for ${cert}` })}>Download</Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        );
      case "supply-chain":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <h4 className="text-xs font-bold uppercase text-muted-foreground tracking-widest mb-1">Global Stock Value</h4>
                  <p className="text-3xl font-extrabold font-headline">$128.4M</p>
                </CardContent>
              </Card>
              <Card className="bg-emerald-50 border-emerald-200">
                <CardContent className="p-6">
                  <h4 className="text-xs font-bold uppercase text-muted-foreground tracking-widest mb-1">Incoming POs</h4>
                  <p className="text-3xl font-extrabold font-headline">412</p>
                </CardContent>
              </Card>
              <Card className="bg-amber-50 border-amber-200">
                <CardContent className="p-6">
                  <h4 className="text-xs font-bold uppercase text-muted-foreground tracking-widest mb-1">Risk Items</h4>
                  <p className="text-3xl font-extrabold font-headline">24</p>
                </CardContent>
              </Card>
            </div>
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Inventory & Material Health</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Part #</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Stock Level</TableHead>
                      <TableHead>Lead Time</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {SUPPLY_CHAIN.map(item => (
                      <TableRow key={item.id}>
                        <TableCell className="font-mono text-xs">{item.id}</TableCell>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell>
                          <Badge variant={item.status === 'Active' ? 'default' : 'outline'}>{item.status}</Badge>
                        </TableCell>
                        <TableCell className="font-mono">{item.stock.toLocaleString()}</TableCell>
                        <TableCell>{item.leadTime}</TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm" onClick={() => toast({ title: "Material Detail", description: `Opening warehouse view for ${item.id}` })}>View Bin</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        );
      case "after-sales":
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 border-border/50">
              <CardHeader>
                <CardTitle>Active RMA & Repair Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-xl border bg-secondary/5">
                      <div className="flex gap-4">
                        <div className="size-10 rounded-full bg-secondary flex items-center justify-center text-xs font-bold">RMA</div>
                        <div>
                          <h5 className="font-bold text-sm">RMA-990{i} - Sensor Controller V2</h5>
                          <p className="text-xs text-muted-foreground">Status: Triage | Customer: Apex Systems</p>
                          <p className="text-[10px] mt-1 text-primary font-bold">Expected Ship Date: March 24, 2024</p>
                        </div>
                      </div>
                      <Button variant="ghost" onClick={() => toast({ title: "Repair Log", description: "Loading technical diagnostics report..." })}>View Status</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Service KPIs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase text-muted-foreground">
                    <span>Average Turnaround</span>
                    <span className="text-primary">4.2 Days</span>
                  </div>
                  <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[75%]" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase text-muted-foreground">
                    <span>Customer Satisfaction</span>
                    <span className="text-emerald-500">4.9/5.0</span>
                  </div>
                  <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-[95%]" />
                  </div>
                </div>
                <Button className="w-full" onClick={() => toast({ title: "Support Ticket", description: "Redirecting to help desk portal..." })}>Create Support Ticket</Button>
              </CardContent>
            </Card>
          </div>
        );
      default:
        return <div>Module Under Development</div>;
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-white">
      <DashboardSidebar activeModule={activeModule} onModuleChange={setActiveModule} />
      <SidebarInset className="bg-white">
        <TopHeader />
        
        <main className="p-6 space-y-8 max-w-[1600px] mx-auto w-full">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-extrabold font-headline tracking-tight text-foreground capitalize">
                {activeModule.replace("-", " ")} Overview
              </h1>
              <p className="text-sm text-muted-foreground">Precision visibility for manufacturing excellence and portfolio coordination.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end mr-2">
                <span className="text-[9px] font-black uppercase text-muted-foreground tracking-[0.2em]">Data Sync</span>
                <div className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[11px] font-bold">CONNECTED</span>
                </div>
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleRefresh}
                className="bg-white border-border shadow-sm gap-2 h-9 text-xs font-bold"
              >
                <RefreshCw className="size-3.5 text-primary" />
                Sync Telemetry
              </Button>
            </div>
          </div>

          {renderModule()}

          <footer className="pt-8 pb-4 border-t border-border flex items-center justify-between text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            <p>Nexgile FactoryIQ v4.2.0-ENTERPRISE</p>
            <p>Last Precision Sync: {lastUpdated.toLocaleTimeString()}</p>
          </footer>
        </main>
      </SidebarInset>
    </div>
  );
}
