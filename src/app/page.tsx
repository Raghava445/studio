"use client"

import { useState, useEffect } from "react";
import { TopHeader } from "@/components/dashboard/top-header";
import { KPICard } from "@/components/dashboard/kpi-card";
import { ProductionCharts } from "@/components/dashboard/production-charts";
import { AnomalyDetector } from "@/components/dashboard/anomaly-detector";
import { LineStatusGrid } from "@/components/dashboard/line-status-grid";
import { generateProductionData, PROGRAMS, QUALITY_EVENTS, SUPPLY_CHAIN, LINE_STATUSES, RMA_REPAIRS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer, 
  PieChart,
  Pie,
  Cell
} from "recharts";

import { 
  Activity as ActivityIcon, 
  ShieldCheck as ShieldIcon, 
  Clock as ClockIcon, 
  RefreshCw as RefreshIcon,
  TrendingUp as TrendingIcon,
  Package as PackageIcon,
  AlertTriangle as AlertIcon,
  Plus as PlusIcon,
  ArrowRight as ArrowIcon,
  ClipboardCheck as ComplianceIcon,
  Download as DownloadIcon,
  Zap as ZapIcon,
  Lock as LockIcon,
  User as UserIcon,
  Loader2 as LoaderIcon,
  Wrench as RepairIcon,
  Globe as GlobeIcon,
  Database as MasterIcon
} from "lucide-react";

export default function FactoryIQPortal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [activeModule, setActiveModule] = useState("dashboard");
  const [productionData, setProductionData] = useState(generateProductionData(48));
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const [loginData, setLoginData] = useState({
    email: "operator@nexgile.io",
    password: "••••••••"
  });

  useEffect(() => {
    if (isLoggedIn) {
      const interval = setInterval(() => {
        setProductionData(generateProductionData(48));
        setLastUpdated(new Date());
      }, 60000);
      return () => clearInterval(interval);
    }
  }, [isLoggedIn]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    
    setTimeout(() => {
      setIsLoggedIn(true);
      setIsLoggingIn(false);
      toast({
        title: "Access Granted",
        description: "Secure terminal session initialized. Multi-site sync complete.",
      });
    }, 1200);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    toast({
      title: "Session Terminated",
      description: "Secure terminal access revoked.",
    });
  };

  const handleExportSupplyChain = () => {
    toast({
      title: "Exporting Data",
      description: "Generating Material Master Ledger (CSV)...",
    });
    
    setTimeout(() => {
      const headers = ["Material #", "Name", "Status", "Category", "On-Hand", "Value ($)"];
      const rows = SUPPLY_CHAIN.map(item => [item.id, item.name, item.status, item.category, item.stock, item.value]);
      const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
      
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", `factoryiq_material_master_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast({
        title: "Export Complete",
        description: "Material Master CSV has been downloaded.",
      });
    }, 1000);
  };

  const current = productionData[productionData.length - 1];

  const handleRefresh = () => {
    setProductionData(generateProductionData(48));
    setLastUpdated(new Date());
    toast({
      title: "Neural Sync Complete",
      description: "Precision metrics successfully updated across all nodes.",
    });
  };

  if (!isLoggedIn) {
    return (
      <div className="h-screen w-full flex bg-white overflow-hidden font-body relative">
        {/* Left Pane: Branding - Balanced Decent Proportions */}
        <div className="hidden lg:flex w-[50%] bg-slate-50 items-center justify-center relative overflow-hidden border-r border-slate-100">
          <div className="absolute inset-0">
             {/* Dynamic Subtle Neural Background - Decent Professional Colors */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-white to-primary/5 opacity-80" />
            <div className="absolute top-[-10%] left-[-10%] size-[500px] rounded-full bg-primary/5 blur-[120px] animate-pulse-subtle" />
            
            {/* Precision Coordinate Grid */}
            <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, #0f172a 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
            
            {/* Structural Lines */}
            <div className="absolute top-1/4 left-0 w-full h-px bg-slate-200/50" />
            <div className="absolute left-1/4 top-0 w-px h-full bg-slate-200/50" />
          </div>

          <div className="relative z-10 flex flex-col items-start px-16 space-y-6 animate-in fade-in slide-in-from-left duration-1000">
            <div className="space-y-3">
              <div className="size-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
                <ZapIcon className="size-8 text-white fill-white" />
              </div>
              <div className="space-y-0.5">
                <h1 className="text-6xl font-black tracking-tighter text-slate-900 uppercase font-headline leading-none">
                  Factory<span className="text-primary">IQ</span>
                </h1>
                <p className="text-[10px] font-black uppercase tracking-[0.6em] text-primary pl-1">
                  Excellence Portal
                </p>
              </div>
            </div>

            <div className="max-w-md space-y-4">
              <div className="h-1 w-12 bg-primary/20" />
              <p className="text-slate-500 text-lg font-medium leading-relaxed">
                Integrated oversight for global manufacturing coordination. Real-time precision, AI diagnostics, and strategic visibility.
              </p>
              
              <div className="flex items-center gap-8 pt-2">
                <div className="flex flex-col gap-0.5">
                  <GlobeIcon className="size-4 text-slate-400" />
                  <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">9 Nodes</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <ActivityIcon className="size-4 text-slate-400" />
                  <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Live Telemetry</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Pane: Login Form - Balanced Medium Scale */}
        <div className="w-full lg:w-[50%] flex items-center justify-center p-8 bg-white relative">
          <div className="w-full max-w-[400px] space-y-6 animate-in fade-in slide-in-from-right duration-700">
            <div className="space-y-1 mb-6">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight font-headline">Operator Access</h2>
              <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em]">Authorized Terminal Session</p>
            </div>

            <Card className="border-slate-100 bg-white rounded-3xl overflow-hidden shadow-xl shadow-slate-100">
              <div className="h-1 w-full bg-primary" />
              <CardContent className="p-8 space-y-6">
                <form onSubmit={handleLogin} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Identity Node</Label>
                    <div className="relative">
                      <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                      <Input 
                        id="email" 
                        type="email" 
                        value={loginData.email}
                        onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                        className="pl-12 h-12 bg-slate-50 border-slate-100 focus:border-primary text-slate-900 rounded-xl placeholder:text-slate-300 transition-all text-sm font-medium" 
                        placeholder="operator@nexgile.io"
                        required 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Access Key</Label>
                    <div className="relative">
                      <LockIcon className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                      <Input 
                        id="password" 
                        type="password" 
                        value={loginData.password}
                        onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                        className="pl-12 h-12 bg-slate-50 border-slate-100 focus:border-primary text-slate-900 rounded-xl transition-all text-sm font-medium" 
                        required 
                      />
                    </div>
                  </div>
                  <Button 
                    type="submit" 
                    disabled={isLoggingIn}
                    className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-[0.2em] text-xs shadow-lg shadow-primary/20 rounded-xl transition-all transform active:scale-[0.98]"
                  >
                    {isLoggingIn ? (
                      <div className="flex items-center gap-2">
                        <LoaderIcon className="size-4 animate-spin" />
                        Syncing...
                      </div>
                    ) : (
                      "Connect to Node"
                    )}
                  </Button>
                </form>
              </CardContent>
              <CardFooter className="bg-slate-50/50 border-t border-slate-100 py-6 flex justify-center">
                <div className="flex items-center gap-2 text-[9px] font-black text-emerald-600 uppercase tracking-widest">
                  <ShieldIcon className="size-3" />
                  Terminal Secure
                </div>
              </CardFooter>
            </Card>

            <div className="flex items-center justify-between text-[9px] font-black text-slate-400 uppercase tracking-widest pt-2">
              <span>© 2024 NEXGILE</span>
              <span>v5.4.2-STABLE</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const renderModule = () => {
    switch (activeModule) {
      case "dashboard":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            {/* Top Anchor: KPI Row - Precise 6-column grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
              <KPICard title="Global OEE" value={current.oee} unit="%" trend={1.84} icon={ActivityIcon} color="primary" />
              <KPICard title="Portfolio Health" value="84.2" unit="%" trend={0.12} icon={TrendingIcon} color="success" />
              <KPICard title="Quality Index" value={(100 - current.defectRate * 100).toFixed(2)} unit="%" trend={0.05} icon={ShieldIcon} color="info" />
              <KPICard title="WIP Valuation" value="4.82M" unit="$" trend={2.45} icon={PackageIcon} color="accent" />
              <KPICard title="Active NCRs" value={QUALITY_EVENTS.filter(e => e.status === 'Open').length} unit="active" trend={-8.12} icon={AlertIcon} color="destructive" />
              <KPICard title="Cycle Variance" value="0.12s" trend={0.02} icon={ClockIcon} color="warning" />
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              <div className="xl:col-span-8"><ProductionCharts data={productionData} /></div>
              <div className="xl:col-span-4"><AnomalyDetector productionData={productionData} /></div>
            </div>
          </div>
        );

      case "programs":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-700">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <Card className="lg:col-span-8 border-slate-200/60 shadow-sm overflow-hidden bg-white">
                <div className="flex flex-row items-center justify-between border-b bg-slate-50/50 p-4">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-slate-900 font-headline">Program Portfolio Tracking</h3>
                    <p className="text-xs font-body text-slate-500">End-to-end milestone visibility across R&D, NPI, and Production.</p>
                  </div>
                  <Button onClick={() => toast({ title: "New Program", description: "Launching NPI Configuration Wizard..." })} size="sm" className="gap-2 bg-primary font-bold">
                    <PlusIcon className="size-4" /> Initialize Program
                  </Button>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50/50">
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">ID</TableHead>
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Name</TableHead>
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Health</TableHead>
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Site</TableHead>
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Progress</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {PROGRAMS.map((p) => (
                      <TableRow key={p.id} className="hover:bg-slate-50/80 transition-colors border-b">
                        <TableCell className="font-mono text-[10px] font-black text-primary">{p.id}</TableCell>
                        <TableCell className="font-bold text-slate-800 font-body text-xs">{p.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={cn(
                            "font-black uppercase text-[8px] px-2 border-none",
                            p.health === 'Green' ? "bg-emerald-100 text-emerald-700" :
                            p.health === 'Yellow' ? "bg-amber-100 text-amber-700" :
                            "bg-destructive/10 text-destructive"
                          )}>
                            {p.health}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs font-medium text-slate-600 font-body">{p.site}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3 w-32">
                            <Progress value={p.progress} className="h-1 bg-slate-100" />
                            <span className="text-[9px] font-black text-slate-900 font-body">{p.progress}%</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>

              <div className="lg:col-span-4 space-y-6">
                <Card className="border-slate-200/60 bg-white shadow-sm">
                  <div className="p-4 border-b bg-slate-50/50">
                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 font-headline">Phase Distribution</h3>
                  </div>
                  <div className="p-6">
                    <div className="h-[220px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={[
                          { name: 'R&D', count: PROGRAMS.filter(p => p.phase === 'R&D').length },
                          { name: 'NPI', count: PROGRAMS.filter(p => p.phase === 'NPI').length },
                          { name: 'Prod', count: PROGRAMS.filter(p => p.phase === 'Production').length },
                        ]}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 9, fontWeight: 700}} />
                          <YAxis axisLine={false} tickLine={false} tick={{fontSize: 9, fontWeight: 700}} />
                          <RechartsTooltip />
                          <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </Card>
                <Card className="bg-primary text-white shadow-lg border-none rounded-2xl overflow-hidden group">
                  <div className="p-6 relative">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                      <TrendingIcon className="size-20" />
                    </div>
                    <h3 className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-2 font-body">Portfolio Velocity</h3>
                    <div className="text-3xl font-black font-headline tracking-tighter">14.2% ↑</div>
                    <p className="text-[10px] font-bold mt-2 opacity-90 font-body">NPI PROGRESS DELTA (24H)</p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        );

      case "production":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-700">
             <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { label: 'Live WIP Nodes', val: '8,421', trend: '+14%', sub: '9 Global Sites' },
                { label: 'Site Capacity', val: '94.2%', trend: '+2.4%', sub: 'Global Utilization' },
                { label: 'First Pass Yield', val: '98.85%', trend: '-0.02%', sub: 'Aggregate' },
                { label: 'Cycle Average', val: '3.82s', trend: '-0.1s', sub: 'Per Node' }
              ].map((item, idx) => (
                <Card key={idx} className="bg-white border-slate-200/60 shadow-sm">
                  <div className="p-5">
                    <span className="text-[9px] font-black uppercase text-slate-500 tracking-widest font-body">{item.label}</span>
                    <div className="text-2xl font-black font-headline tracking-tighter text-slate-900 mt-1">{item.val}</div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-[9px] text-slate-400 font-bold uppercase font-body">{item.sub}</span>
                      <span className={cn(
                        "text-[9px] font-black px-1.5 rounded-full",
                        item.trend.startsWith('+') ? "bg-emerald-100 text-emerald-700" : "bg-destructive/10 text-destructive"
                      )}>{item.trend}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
            <div className="space-y-4">
              <h3 className="font-black text-[10px] uppercase tracking-widest text-slate-900 flex items-center gap-2 px-1 font-headline">
                <ActivityIcon className="size-3.5 text-primary" /> Multi-Site Live Telemetry Grid
              </h3>
              <LineStatusGrid />
            </div>
          </div>
        );

      case "quality":
        return (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 animate-in fade-in slide-in-from-right duration-700">
            <Card className="xl:col-span-8 border-slate-200/60 shadow-sm bg-white overflow-hidden">
              <div className="flex flex-row items-center justify-between border-b bg-slate-50/50 p-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-900 font-headline">NCR & CAPA Quality Ledger</h3>
                  <p className="text-xs font-body text-slate-500">Real-time exception tracking and remediation workflows.</p>
                </div>
                <Button variant="outline" size="sm" className="font-bold" onClick={() => toast({ title: "Issue Logger", description: "Redirecting to Quality Management System..." })}>
                  <PlusIcon className="size-4 mr-2" /> Log Exception
                </Button>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Event ID</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Severity</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Description</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Status</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500 text-right pr-6 font-body">Trace</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {QUALITY_EVENTS.map(event => (
                    <TableRow key={event.id} className="hover:bg-slate-50/50 transition-colors">
                      <TableCell className="font-mono text-[10px] font-black text-primary">{event.id}</TableCell>
                      <TableCell>
                        <Badge className={cn(
                          "text-[8px] font-black px-1.5 uppercase border-none",
                          event.severity === 'High' ? "bg-destructive text-white" : "bg-primary text-white"
                        )}>{event.severity}</Badge>
                      </TableCell>
                      <TableCell className="max-w-[300px] truncate font-bold text-slate-800 text-xs font-body">{event.description}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-[8px] font-bold border-slate-200 text-slate-600 font-body uppercase">{event.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right pr-6">
                        <Button variant="ghost" size="sm" className="h-8 text-[10px] font-bold text-slate-500 hover:text-primary" onClick={() => toast({ title: "Evidence Trace", description: `Loading technical logs for ${event.id}...` })}>
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>

            <div className="xl:col-span-4 space-y-6">
              <Card className="border-slate-200/60 bg-white shadow-sm overflow-hidden">
                <div className="p-4 border-b bg-slate-50/50">
                  <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 font-headline">Severity Pareto</h3>
                </div>
                <div className="p-6">
                  <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'High', value: QUALITY_EVENTS.filter(e => e.severity === 'High').length },
                            { name: 'Med', value: QUALITY_EVENTS.filter(e => e.severity === 'Medium').length },
                            { name: 'Low', value: QUALITY_EVENTS.filter(e => e.severity === 'Low').length },
                          ]}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={70}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          <Cell fill="hsl(var(--destructive))" />
                          <Cell fill="hsl(var(--primary))" />
                          <Cell fill="hsl(var(--accent))" />
                        </Pie>
                        <RechartsTooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </Card>
              <Card className="border-slate-200/60 shadow-sm bg-white">
                <div className="p-5 pb-2">
                  <h3 className="text-sm font-bold text-slate-900 font-headline">Compliance Ledger</h3>
                </div>
                <div className="p-5 space-y-2.5">
                  {['ISO 9001:2015', 'AS9100D', 'IATF 16949'].map(cert => (
                    <div key={cert} className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 bg-slate-50/50">
                      <div className="flex items-center gap-2">
                        <ComplianceIcon className="size-3.5 text-primary" />
                        <span className="text-[10px] font-black text-slate-800 font-body">{cert}</span>
                      </div>
                      <Badge className="bg-emerald-500 text-white text-[7px] font-black uppercase font-body border-none">Active</Badge>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        );

      case "supply-chain":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-700">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              <Card className="xl:col-span-8 border-slate-200/60 shadow-sm overflow-hidden bg-white">
                <div className="flex flex-row items-center justify-between border-b p-4 bg-slate-50/50">
                  <h3 className="text-xl font-bold text-slate-900 font-headline">Inventory & Material Master</h3>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="font-bold" onClick={handleExportSupplyChain}>
                      <DownloadIcon className="size-3.5 mr-2" /> Export CSV
                    </Button>
                    
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" className="font-bold bg-primary shadow-md shadow-primary/20">
                          <MasterIcon className="size-3.5 mr-2" /> Manage Master
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="font-headline font-bold text-2xl">Enterprise Material Master</DialogTitle>
                          <DialogDescription>Comprehensive inventory ledger with expanded site-specific data nodes.</DialogDescription>
                        </DialogHeader>
                        <div className="py-4">
                          <Table>
                            <TableHeader>
                              <TableRow className="bg-slate-50">
                                <TableHead className="font-black text-[10px] uppercase">Part #</TableHead>
                                <TableHead className="font-black text-[10px] uppercase">Description</TableHead>
                                <TableHead className="font-black text-[10px] uppercase">Warehouse</TableHead>
                                <TableHead className="font-black text-[10px] uppercase">Lead Time</TableHead>
                                <TableHead className="font-black text-[10px] uppercase">Min Stock</TableHead>
                                <TableHead className="font-black text-[10px] uppercase">Last Audit</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {SUPPLY_CHAIN.map(item => (
                                <TableRow key={item.id} className="text-xs">
                                  <TableCell className="font-mono font-bold text-primary">{item.id}</TableCell>
                                  <TableCell className="font-bold">{item.name}</TableCell>
                                  <TableCell className="font-medium text-slate-500">{item.location}</TableCell>
                                  <TableCell className="font-medium">{item.leadTime}</TableCell>
                                  <TableCell className="font-mono font-bold">{item.minStock}</TableCell>
                                  <TableCell className="font-medium text-slate-500">{item.lastAudit}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50/50">
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Material #</TableHead>
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Name</TableHead>
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Status</TableHead>
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Category</TableHead>
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 text-right pr-6 font-body">On-Hand</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {SUPPLY_CHAIN.slice(0, 8).map(item => (
                      <TableRow key={item.id} className="hover:bg-slate-50/80 transition-colors">
                        <TableCell className="font-mono text-[10px] font-black text-primary">{item.id}</TableCell>
                        <TableCell className="font-bold text-slate-800 text-xs font-body">{item.name}</TableCell>
                        <TableCell>
                          <Badge className={cn(
                            "text-[8px] font-black px-1.5 py-0.5 border-none",
                            item.status === 'Active' ? "bg-emerald-100 text-emerald-700" : "bg-destructive/10 text-destructive"
                          )}>
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell><Badge variant="secondary" className="text-[8px] font-bold bg-slate-100 text-slate-600 uppercase font-body">{item.category}</Badge></TableCell>
                        <TableCell className="font-mono text-[10px] font-black text-slate-900 text-right pr-6">{item.stock.toLocaleString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>

              <div className="xl:col-span-4 space-y-6">
                <Card className="border-slate-200/60 bg-white shadow-sm">
                  <div className="p-4 border-b bg-slate-50/50">
                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 font-headline">Asset Valuation (k$)</h3>
                  </div>
                  <div className="p-6">
                    <div className="h-[200px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={[
                          { name: 'Elec', val: SUPPLY_CHAIN.filter(s => s.category === 'Electronic').reduce((acc, curr) => acc + curr.value, 0) / 1000 },
                          { name: 'Mech', val: SUPPLY_CHAIN.filter(s => s.category === 'Mechanical').reduce((acc, curr) => acc + curr.value, 0) / 1000 },
                          { name: 'Assy', val: SUPPLY_CHAIN.filter(s => s.category === 'Assembly').reduce((acc, curr) => acc + curr.value, 0) / 1000 },
                        ]}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 9, fontWeight: 700}} />
                          <YAxis axisLine={false} tickLine={false} tick={{fontSize: 9, fontWeight: 700}} />
                          <RechartsTooltip />
                          <Bar dataKey="val" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </Card>
                <Card className="border-slate-200 bg-amber-50 shadow-sm border-l-4 border-l-amber-500">
                  <div className="p-4 pb-1">
                    <h3 className="text-[9px] font-black uppercase text-amber-600 tracking-widest flex items-center gap-2 font-body">
                      <AlertIcon className="size-3" /> Obsolescence Risk
                    </h3>
                  </div>
                  <div className="p-4">
                    <div className="text-2xl font-black font-headline tracking-tighter text-amber-700">34 Assets</div>
                    <p className="text-[9px] text-amber-600 font-bold mt-1 font-body">REQUIRING IMMEDIATE LTB REVIEW</p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        );

      case "after-sales":
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in slide-in-from-right duration-700">
            <Card className="lg:col-span-8 border-slate-200/60 shadow-sm bg-white overflow-hidden">
              <div className="flex flex-row items-center justify-between p-4 border-b bg-slate-50/50">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 font-headline">Active RMA Pipeline</h3>
                  <p className="text-xs font-body text-slate-500">Precision diagnostics and repair queue management.</p>
                </div>
                <Button variant="outline" size="sm" className="font-bold" onClick={() => toast({ title: "Service Request", description: "Initializing global RMA wizard..." })}>
                  <PlusIcon className="size-4 mr-2" /> New Request
                </Button>
              </div>
              <div className="divide-y">
                {RMA_REPAIRS.map(rma => (
                  <div key={rma.id} className="p-4 flex items-center justify-between group hover:bg-slate-50 transition-all">
                    <div className="flex gap-4">
                      <div className="size-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                        <RepairIcon className="size-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h5 className="font-black text-xs text-slate-900 font-body">{rma.id} - {rma.product}</h5>
                          {rma.priority === 'High' && <Badge className="bg-destructive text-[7px] font-black text-white uppercase px-1.5 border-none">Urgent</Badge>}
                        </div>
                        <p className="text-[10px] text-slate-500 font-bold mt-0.5 font-body">{rma.customer} | <span className="text-primary font-black uppercase tracking-tighter">{rma.status}</span></p>
                      </div>
                    </div>
                    <Button variant="ghost" className="font-black text-[9px] uppercase text-slate-500 hover:text-primary h-8" onClick={() => toast({ title: "Diagnostic Sync", description: `Loading technical dump for ${rma.id}...` })}>
                      Trace
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
            <div className="lg:col-span-4 space-y-6">
              <Card className="border-slate-200/60 bg-white shadow-sm overflow-hidden">
                <div className="p-4 border-b bg-slate-50/50">
                  <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 font-headline">SLA Compliance</h3>
                </div>
                <div className="p-6">
                  <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Met', value: 88 },
                            { name: 'Risk', value: 12 },
                          ]}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={70}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          <Cell fill="hsl(var(--success))" />
                          <Cell fill="hsl(var(--warning))" />
                        </Pie>
                        <RechartsTooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </Card>
              <Card className="bg-slate-900 text-white shadow-xl rounded-2xl border-none">
                <div className="p-6">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-5 font-body">Excellence Score</h3>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex justify-between text-[9px] font-black uppercase tracking-widest font-body">
                        <span>REPAIR CYCLE</span>
                        <span className="text-primary">3.8 DAYS</span>
                      </div>
                      <Progress value={88} className="h-1 bg-white/10" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[9px] font-black uppercase tracking-widest font-body">
                        <span>CSAT INDEX</span>
                        <span className="text-emerald-500">4.94/5.0</span>
                      </div>
                      <Progress value={98} className="h-1 bg-white/10" />
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        );

      default:
        return <div className="p-12 text-center text-slate-400 font-bold font-body">Module Under Neural Construction</div>;
    }
  };

  return (
    <div className="flex flex-col min-h-screen w-full bg-[#f8fafc] font-body">
      {/* Top Header - Anchored Black Navigation */}
      <TopHeader activeModule={activeModule} onModuleChange={setActiveModule} onLogout={handleLogout} />
      
      <main className="flex-1 p-6 space-y-6 max-w-[1700px] mx-auto w-full">
        {/* Module Header & Refresh Anchor - Fixed at top of page content */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6 mb-2">
          <div className="space-y-1">
            <h1 className="text-3xl font-black font-headline tracking-tighter text-slate-900 uppercase animate-in slide-in-from-left duration-500">
              {activeModule.replace("-", " ")}
            </h1>
            <p className="text-xs text-slate-500 font-medium tracking-tight animate-in slide-in-from-left duration-700">FactoryIQ Terminal: Precision visibility for manufacturing excellence and strategic multi-site coordination.</p>
          </div>
          <div className="flex items-center gap-4 animate-in slide-in-from-right duration-500">
            <div className="flex flex-col items-end hidden sm:flex">
              <span className="text-[8px] font-black uppercase text-slate-400 tracking-[0.3em]">Neural Data Sync</span>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_hsl(var(--success)/0.6)]" />
                <span className="text-[10px] font-bold text-slate-900 uppercase">Connected Live</span>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleRefresh}
              className="bg-white border-slate-300 shadow-sm gap-2 h-9 px-4 text-[9px] font-black uppercase tracking-widest hover:bg-slate-950 hover:text-white transition-all group"
            >
              <RefreshIcon className="size-3.5 text-primary group-hover:rotate-180 transition-transform duration-700" />
              Force Precision Sync
            </Button>
          </div>
        </div>

        {/* Dynamic Module Content */}
        <div className="pb-12">
          {renderModule()}
        </div>

        {/* Site Footer */}
        <footer className="pt-8 pb-8 flex flex-col md:flex-row items-center justify-between text-[8px] font-black text-slate-400 uppercase tracking-[0.3em] border-t border-slate-200 mt-auto">
          <div className="flex gap-4">
            <p>© 2024 NEXGILE FACTORYIQ v5.4.2-PRECISION</p>
            <span className="opacity-30">|</span>
            <p>LICENSED FOR ENTERPRISE DEPLOYMENT</p>
          </div>
          <div className="mt-4 md:mt-0">
            <p>LAST NEURAL SYNC: {lastUpdated.toLocaleTimeString()} | MULTI-SITE CLUSTER: ACTIVE</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
