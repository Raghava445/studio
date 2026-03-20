"use client"

import { useState, useEffect } from "react";
import { TopHeader } from "@/components/dashboard/top-header";
import { KPICard } from "@/components/dashboard/kpi-card";
import { ProductionCharts } from "@/components/dashboard/production-charts";
import { AnomalyDetector } from "@/components/dashboard/anomaly-detector";
import { LineStatusGrid } from "@/components/dashboard/line-status-grid";
import { generateProductionData, PROGRAMS, QUALITY_EVENTS, SUPPLY_CHAIN, LINE_STATUSES, RMA_REPAIRS } from "@/lib/mock-data";
import { 
  Activity, 
  ShieldCheck, 
  Clock, 
  RefreshCw,
  TrendingUp,
  Package,
  AlertTriangle,
  FileText,
  Settings,
  Download,
  Plus,
  ArrowRight,
  ClipboardCheck,
  Truck,
  History,
  Wrench
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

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
      title: "Precision Data Synced",
      description: "Neural weights and manufacturing telemetry updated successfully.",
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
          </div>
        );

      case "programs":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold font-headline">Program Portfolio Strategy</h2>
              <Button onClick={() => toast({ title: "New Program", description: "Opening configuration wizard..." })} className="gap-2">
                <Plus className="size-4" /> Initialize New Program
              </Button>
            </div>
            <Card className="border-border/50">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead>Program ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Health</TableHead>
                      <TableHead>Site</TableHead>
                      <TableHead>Phase</TableHead>
                      <TableHead>Completion</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {PROGRAMS.map((p) => (
                      <TableRow key={p.id} className="hover:bg-muted/10">
                        <TableCell className="font-mono text-xs font-bold">{p.id}</TableCell>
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
                        <TableCell className="text-sm">{p.site}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="text-[10px]">{p.phase}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3 w-32">
                            <Progress value={p.progress} className="h-1.5" />
                            <span className="text-[10px] font-bold">{p.progress}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" onClick={() => toast({ title: "Project Trace", description: `Loading artifacts for ${p.id}...` })}>
                            <ArrowRight className="size-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        );

      case "production":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-primary/5 border-primary/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-bold uppercase text-muted-foreground">Global WIP Output</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-black font-headline">4,520 Units</div>
                  <p className="text-xs text-emerald-600 font-bold mt-1">▲ 8.2% from target</p>
                </CardContent>
              </Card>
              <Card className="bg-secondary/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-bold uppercase text-muted-foreground">Active Work Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-black font-headline">218</div>
                  <p className="text-xs text-muted-foreground font-bold mt-1">Across 4 Facilities</p>
                </CardContent>
              </Card>
              <Card className="bg-amber-500/5 border-amber-500/10">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-bold uppercase text-muted-foreground">Yield Loss Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-black font-headline text-amber-600">0.82%</div>
                  <p className="text-xs text-amber-600 font-bold mt-1">▼ 0.05% improvement</p>
                </CardContent>
              </Card>
            </div>
            <div className="space-y-4">
              <h3 className="font-bold flex items-center gap-2">
                <Activity className="size-4 text-primary" /> Live Manufacturing Nodes
              </h3>
              <LineStatusGrid />
            </div>
          </div>
        );

      case "quality":
        return (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <Card className="xl:col-span-2 border-border/50">
              <CardHeader className="flex flex-row items-center justify-between border-b bg-muted/20">
                <div>
                  <CardTitle>NCR & CAPA Management</CardTitle>
                  <CardDescription>Consolidated quality exception tracking</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => toast({ title: "New Log", description: "Redirecting to Issue Management System..." })}>
                  <Plus className="size-4 mr-2" /> Log Exception
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Event ID</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {QUALITY_EVENTS.map(event => (
                      <TableRow key={event.id}>
                        <TableCell className="font-mono text-xs font-bold text-primary">{event.id}</TableCell>
                        <TableCell>
                          <Badge className={cn(
                            event.severity === 'High' ? "bg-destructive" : "bg-primary"
                          )}>{event.severity}</Badge>
                        </TableCell>
                        <TableCell className="max-w-[300px] truncate font-medium">{event.description}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-[10px]">{event.status}</Badge>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">{event.date}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" onClick={() => toast({ title: "NCR Detail", description: `Loading technical evidence for ${event.id}...` })}>
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">Compliance Library</CardTitle>
                  <CardDescription>Industry certifications and audit packs</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { cert: 'ISO 9001:2015', expiry: 'Dec 2025' },
                    { cert: 'AS9100D (Aerospace)', expiry: 'Oct 2024' },
                    { cert: 'IATF 16949 (Auto)', expiry: 'Jan 2026' }
                  ].map(item => (
                    <div key={item.cert} className="flex items-center justify-between p-3 rounded-xl border bg-white shadow-sm hover:border-primary/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                          <ClipboardCheck className="size-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold">{item.cert}</p>
                          <p className="text-[10px] text-muted-foreground">Exp: {item.expiry}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => toast({ title: "Download", description: `Fetching compliance bundle for ${item.cert}...` })}>
                        <Download className="size-4" />
                      </Button>
                    </div>
                  ))}
                  <Button className="w-full mt-4 bg-secondary text-foreground hover:bg-secondary/80 font-bold" onClick={() => toast({ title: "Audit Portal", description: "Loading external audit credentials..." })}>
                    Manage Audits
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case "supply-chain":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Inventory Value', val: '$128.4M', trend: '+2.1%', icon: Package },
                { label: 'Open Purchase Orders', val: '412', trend: '+15', icon: Truck },
                { label: 'Risk Items (EOL)', val: '24', trend: '-2', icon: AlertTriangle },
                { label: 'Supplier Scorecard', val: '94.2', trend: '+0.5', icon: ShieldCheck }
              ].map(item => (
                <Card key={item.label} className="bg-white border-border/50">
                  <CardContent className="p-4 flex flex-col justify-between h-24">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-wider">{item.label}</span>
                      <item.icon className="size-4 text-primary opacity-50" />
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-xl font-black font-headline">{item.val}</span>
                      <span className="text-[10px] font-bold text-emerald-600">{item.trend}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Card className="border-border/50">
              <CardHeader className="flex flex-row items-center justify-between border-b">
                <CardTitle>Inventory & Material Health</CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => toast({ title: "CSV Export", description: "Preparing warehouse ledger..." })}>
                    <Download className="size-4 mr-2" /> Export
                  </Button>
                  <Button size="sm" onClick={() => toast({ title: "Materials", description: "Opening ERP Material Master..." })}>
                    Manage Materials
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead>Part #</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead>Lead Time</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {SUPPLY_CHAIN.map(item => (
                      <TableRow key={item.id} className="hover:bg-muted/10">
                        <TableCell className="font-mono text-xs font-bold">{item.id}</TableCell>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell><Badge variant="secondary" className="text-[10px]">{item.category}</Badge></TableCell>
                        <TableCell>
                          <Badge variant={item.status === 'Active' ? 'default' : 'destructive'} className="text-[10px]">
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-mono text-xs font-bold">{item.stock.toLocaleString()}</TableCell>
                        <TableCell className="text-xs">{item.leadTime}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" onClick={() => toast({ title: "Material Trace", description: `Loading inventory history for ${item.id}...` })}>
                            <History className="size-4" />
                          </Button>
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
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Active RMA & Repair Pipeline</CardTitle>
                  <CardDescription>Global service queue monitoring</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => toast({ title: "New RMA", description: "Initializing RMA wizard..." })}>
                  <Plus className="size-4 mr-2" /> New Request
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {RMA_REPAIRS.map(rma => (
                  <div key={rma.id} className="p-4 rounded-xl border bg-white flex items-center justify-between group hover:border-primary/50 transition-colors">
                    <div className="flex gap-4">
                      <div className="size-12 rounded-lg bg-secondary flex items-center justify-center text-primary font-black">
                        <Wrench className="size-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h5 className="font-bold text-sm">{rma.id} - {rma.product}</h5>
                          {rma.priority === 'High' && <Badge className="bg-destructive text-[9px] uppercase">Urgent</Badge>}
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">Customer: {rma.customer} | Stage: {rma.status}</p>
                        <p className="text-[10px] font-bold text-primary mt-1">SLA Deadline: {rma.date}</p>
                      </div>
                    </div>
                    <Button variant="ghost" onClick={() => toast({ title: "Technical Log", description: `Loading diagnostic dump for ${rma.id}...` })}>
                      View Diagnostics
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
            <div className="space-y-6">
              <Card className="border-border/50 bg-primary/5">
                <CardHeader>
                  <CardTitle className="text-lg">Service KPIs</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold text-muted-foreground">
                      <span>AVERAGE TURNAROUND</span>
                      <span className="text-primary">4.2 DAYS</span>
                    </div>
                    <Progress value={75} className="h-1.5" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold text-muted-foreground">
                      <span>CSAT SCORE</span>
                      <span className="text-emerald-500">4.9/5.0</span>
                    </div>
                    <Progress value={95} className="h-1.5" />
                  </div>
                  <Button className="w-full font-bold shadow-lg" onClick={() => toast({ title: "Support Ticket", description: "Redirecting to help desk portal..." })}>
                    Open Support Ticket
                  </Button>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="text-sm">Spare Parts Inventory</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-black font-headline text-primary">8,421</div>
                  <p className="text-xs text-muted-foreground mt-1">SKUs available across 12 depots</p>
                  <Button variant="link" className="px-0 h-auto mt-3 text-xs font-bold" onClick={() => toast({ title: "Parts Catalog", description: "Loading global parts database..." })}>
                    Browse Spare Parts →
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      default:
        return <div>Module Under Development</div>;
    }
  };

  return (
    <div className="flex flex-col min-h-screen w-full bg-slate-50/50">
      <TopHeader activeModule={activeModule} onModuleChange={setActiveModule} />
      
      <main className="flex-1 p-6 space-y-8 max-w-[1600px] mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-4xl font-black font-headline tracking-tighter text-foreground capitalize">
              {activeModule.replace("-", " ")}
            </h1>
            <p className="text-sm text-muted-foreground font-medium">Precision visibility for manufacturing excellence and strategic coordination.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-end mr-4 hidden sm:flex">
              <span className="text-[9px] font-black uppercase text-muted-foreground tracking-[0.2em]">Neural Precision Sync</span>
              <div className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[11px] font-bold">CONNECTED LIVE</span>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleRefresh}
              className="bg-white border-border shadow-sm gap-2 h-10 px-4 text-xs font-bold hover:bg-primary hover:text-white transition-all group"
            >
              <RefreshCw className="size-4 text-primary group-hover:text-white transition-colors" />
              Force Precision Sync
            </Button>
          </div>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          {renderModule()}
        </div>

        <footer className="pt-12 pb-6 flex items-center justify-between text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] border-t border-border/50">
          <p>© 2024 Nexgile FactoryIQ v5.0.0-PRECISION</p>
          <p>Last Precise Sync: {lastUpdated.toLocaleTimeString()} | Multi-Site Mode: ACTIVE</p>
        </footer>
      </main>
    </div>
  );
}
