
"use client"

import { useState, useEffect } from "react";
import { TopHeader } from "@/components/dashboard/top-header";
import { KPICard } from "@/components/dashboard/kpi-card";
import { ProductionCharts } from "@/components/dashboard/production-charts";
import { AnomalyDetector } from "@/components/dashboard/anomaly-detector";
import { LineStatusGrid } from "@/components/dashboard/line-status-grid";
import { generateProductionData, PROGRAMS, QUALITY_EVENTS, SUPPLY_CHAIN, LINE_STATUSES, RMA_REPAIRS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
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
  Cell,
  LineChart,
  Line,
} from "recharts";

import { 
  Activity as ActivityIcon, 
  ShieldCheck as ShieldIcon, 
  Clock as ClockIcon, 
  RefreshCw as RefreshIcon,
  TrendingUp as TrendingIcon,
  Package as PackageIcon,
  AlertTriangle as AlertIcon,
  Zap as ZapIcon,
  Lock as LockIcon,
  User as UserIcon,
  Loader2 as LoaderIcon,
  Wrench as RepairIcon,
  Globe as GlobeIcon,
  Database as MasterIcon,
  Download as DownloadIcon,
  History as HistoryIcon,
  MapPin as MapIcon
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
      const headers = ["Material #", "Name", "Status", "Category", "On-Hand", "Value ($)", "Warehouse", "Min Stock"];
      const rows = SUPPLY_CHAIN.map(item => [
        item.id, 
        item.name, 
        item.status, 
        item.category, 
        item.stock, 
        item.value, 
        item.location, 
        item.minStock
      ]);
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
        {/* Branding Pane */}
        <div className="hidden lg:flex w-[55%] bg-slate-50 items-center justify-center relative overflow-hidden border-r border-slate-100">
          <div className="absolute inset-0">
            {/* Dynamic Background Diagram */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-white to-primary/5 opacity-80" />
            <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, #0f172a 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
            
            {/* Unique Technical SVG Diagram */}
            <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.08]" viewBox="0 0 1000 1000" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M100 100 L900 100 L900 900 L100 900 Z" stroke="currentColor" strokeWidth="0.5" />
              <path d="M500 100 V900 M100 500 H900" stroke="currentColor" strokeWidth="0.5" strokeDasharray="10 10" />
              <circle cx="500" cy="500" r="300" stroke="currentColor" strokeWidth="1" />
              <circle cx="500" cy="500" r="150" stroke="currentColor" strokeWidth="1" />
              <path d="M200 200 L800 800 M800 200 L200 800" stroke="currentColor" strokeWidth="0.5" />
              <rect x="450" y="50" width="100" height="100" rx="10" stroke="currentColor" fill="none" />
              <rect x="450" y="850" width="100" height="100" rx="10" stroke="currentColor" fill="none" />
              <rect x="50" y="450" width="100" height="100" rx="10" stroke="currentColor" fill="none" />
              <rect x="850" y="450" width="100" height="100" rx="10" stroke="currentColor" fill="none" />
              {/* Animated pulses along lines */}
              <circle r="4" fill="hsl(var(--primary))">
                <animateMotion path="M500 100 V900" dur="8s" repeatCount="indefinite" />
              </circle>
              <circle r="4" fill="hsl(var(--primary))">
                <animateMotion path="M100 500 H900" dur="10s" repeatCount="indefinite" />
              </circle>
            </svg>
          </div>

          <div className="relative z-10 flex flex-col items-start px-16 space-y-6 animate-in fade-in slide-in-from-left duration-1000">
            <div className="space-y-4">
              <div className="size-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
                <ZapIcon className="size-8 text-white fill-white" />
              </div>
              <div className="space-y-0.5">
                <h1 className="text-7xl font-black tracking-tighter text-slate-900 uppercase font-headline leading-none">
                  Factory<span className="text-primary">IQ</span>
                </h1>
                <p className="text-[12px] font-black uppercase tracking-[0.5em] text-primary pl-1">
                  Excellence Portal
                </p>
              </div>
            </div>

            <div className="max-w-md space-y-4">
              <div className="h-1 w-12 bg-primary/20" />
              <p className="text-slate-500 text-lg font-medium leading-relaxed">
                Integrated oversight for global manufacturing coordination. Real-time precision, AI diagnostics, and strategic visibility.
              </p>
              
              <div className="flex items-center gap-10 pt-4">
                <div className="flex flex-col gap-1">
                  <GlobeIcon className="size-5 text-slate-400" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">9 Nodes</span>
                </div>
                <div className="flex flex-col gap-1">
                  <ActivityIcon className="size-5 text-slate-400" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Live Telemetry</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Login Pane */}
        <div className="w-full lg:w-[45%] flex items-center justify-center p-8 bg-white relative">
          <div className="w-full max-w-[420px] space-y-8 animate-in fade-in slide-in-from-right duration-700">
            <div className="space-y-2 mb-2 text-center lg:text-left">
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight font-headline">Operator Access</h2>
              <p className="text-[11px] font-black uppercase text-slate-500 tracking-[0.2em]">Authorized Terminal Session</p>
            </div>

            <Card className="border-slate-100 bg-white rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200/50">
              <div className="h-1.5 w-full bg-primary" />
              <CardContent className="p-10 space-y-8">
                <form onSubmit={handleLogin} className="space-y-6">
                  <div className="space-y-3">
                    <Label htmlFor="email" className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Identity Node</Label>
                    <div className="relative group">
                      <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                      <Input 
                        id="email" 
                        type="email" 
                        value={loginData.email}
                        onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                        className="pl-12 h-14 bg-slate-50 border-slate-100 focus:border-primary text-slate-900 rounded-2xl placeholder:text-slate-300 transition-all text-sm font-medium" 
                        placeholder="operator@nexgile.io"
                        required 
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="password" className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Access Key</Label>
                    <div className="relative group">
                      <LockIcon className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                      <Input 
                        id="password" 
                        type="password" 
                        value={loginData.password}
                        onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                        className="pl-12 h-14 bg-slate-50 border-slate-100 focus:border-primary text-slate-900 rounded-2xl transition-all text-sm font-medium" 
                        required 
                      />
                    </div>
                  </div>
                  <Button 
                    type="submit" 
                    disabled={isLoggingIn}
                    className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-primary/30 rounded-2xl transition-all transform active:scale-[0.98]"
                  >
                    {isLoggingIn ? (
                      <div className="flex items-center gap-2">
                        <LoaderIcon className="size-5 animate-spin" />
                        Syncing...
                      </div>
                    ) : (
                      "Connect to Node"
                    )}
                  </Button>
                </form>
              </CardContent>
              <CardFooter className="bg-slate-50/80 border-t border-slate-100 py-6 flex justify-center">
                <div className="flex items-center gap-2 text-[10px] font-black text-emerald-600 uppercase tracking-widest">
                  <ShieldIcon className="size-4" />
                  Secure Encryption Active
                </div>
              </CardFooter>
            </Card>

            <div className="flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest pt-4 border-t border-slate-100">
              <span>© 2024 NEXGILE</span>
              <span>v5.4.2-PRECISION</span>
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
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              <div className="xl:col-span-8 space-y-4">
                <div className="flex items-center justify-between px-1">
                   <div className="space-y-1">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 font-headline">Enterprise Program Portfolio</h3>
                    <p className="text-[10px] text-slate-400 font-medium font-body">Structural visibility across R&D, NPI, and Production milestones.</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {PROGRAMS.map((p) => (
                    <Card key={p.id} className="border-slate-200/60 shadow-sm hover:border-primary/40 transition-all bg-white overflow-hidden group">
                      <div className="p-4 space-y-4">
                        <div className="flex justify-between items-start">
                          <div className="space-y-0.5">
                            <span className="font-mono text-[9px] font-black text-primary uppercase">{p.id}</span>
                            <h4 className="font-bold text-slate-900 text-xs font-body group-hover:text-primary transition-colors">{p.name}</h4>
                          </div>
                          <Badge className={cn(
                            "text-[8px] font-black uppercase px-2 border-none",
                            p.health === 'Green' ? "bg-emerald-100 text-emerald-700" :
                            p.health === 'Yellow' ? "bg-amber-100 text-amber-700" :
                            "bg-destructive/10 text-destructive"
                          )}>{p.health}</Badge>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between items-end">
                            <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest">{p.milestone}</span>
                            <span className="text-[10px] font-black text-slate-900 font-mono">{p.progress}%</span>
                          </div>
                          <Progress value={p.progress} className="h-1 bg-slate-50" />
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                          <div className="flex flex-col">
                             <span className="text-[7px] font-black uppercase text-slate-400">Site Node</span>
                             <span className="text-[9px] font-bold text-slate-600 uppercase">{p.site}</span>
                          </div>
                          <div className="flex flex-col items-end">
                             <span className="text-[7px] font-black uppercase text-slate-400">Current Phase</span>
                             <Badge variant="secondary" className="text-[7px] font-black uppercase bg-slate-50 text-slate-500 border-none">{p.phase}</Badge>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="xl:col-span-4 space-y-6">
                <Card className="bg-white border-slate-200/60 shadow-sm">
                  <CardHeader className="p-4 border-b bg-slate-50/50">
                    <CardTitle className="text-xs font-black uppercase tracking-widest text-slate-500 font-headline">Phase Distribution</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="h-[200px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={[
                          { name: 'R&D', count: PROGRAMS.filter(p => p.phase === 'R&D').length },
                          { name: 'NPI', count: PROGRAMS.filter(p => p.phase === 'NPI').length },
                          { name: 'Prod', count: PROGRAMS.filter(p => p.phase === 'Production').length },
                        ]}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700}} />
                          <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700}} />
                          <RechartsTooltip />
                          <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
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

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white border-slate-200/60 shadow-sm overflow-hidden">
                <CardHeader className="p-4 border-b bg-slate-50/50 flex flex-row items-center justify-between">
                  <CardTitle className="text-xs font-black uppercase tracking-widest text-slate-500 font-headline">Site Yield Variance</CardTitle>
                  <Badge variant="outline" className="text-[8px] border-emerald-500/20 text-emerald-600 bg-emerald-50">Active Sampling</Badge>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={LINE_STATUSES.map(l => ({ name: l.id.split('-').pop(), yield: l.health }))}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 9, fontWeight: 700}} />
                        <YAxis domain={[80, 100]} axisLine={false} tickLine={false} tick={{fontSize: 9, fontWeight: 700}} />
                        <RechartsTooltip />
                        <Bar dataKey="yield" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white border-slate-200/60 shadow-sm overflow-hidden">
                <CardHeader className="p-4 border-b bg-slate-50/50 flex flex-row items-center justify-between">
                  <CardTitle className="text-xs font-black uppercase tracking-widest text-slate-500 font-headline">Real-time OEE Aggregate</CardTitle>
                  <Badge variant="outline" className="text-[8px] border-primary/20 text-primary bg-primary/5">Node Sync: ON</Badge>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={productionData.slice(-12).map(d => ({ time: new Date(d.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), oee: d.oee }))}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fontSize: 9, fontWeight: 700}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize: 9, fontWeight: 700}} />
                        <RechartsTooltip />
                        <Line type="monotone" dataKey="oee" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4, fill: 'hsl(var(--primary))' }} activeDot={{ r: 6 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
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
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-700">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              <div className="xl:col-span-8 space-y-4">
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 font-headline">Structural Exception Ledger</h3>
                  <Badge className="bg-primary/10 text-primary text-[8px] border-none">Live Trace Active</Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {QUALITY_EVENTS.map(event => (
                    <Card key={event.id} className="border-slate-200/60 shadow-sm hover:border-primary/40 transition-all group bg-white">
                      <div className={cn(
                        "h-1 w-full rounded-t-lg",
                        event.severity === 'High' ? "bg-destructive" : "bg-primary"
                      )} />
                      <CardContent className="p-4 space-y-3">
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <span className="font-mono text-[9px] font-black text-primary">{event.id}</span>
                            <h4 className="font-bold text-slate-900 text-sm leading-tight font-body">{event.description}</h4>
                          </div>
                          <Badge className={cn(
                            "text-[8px] font-black uppercase px-2",
                            event.severity === 'High' ? "bg-destructive text-white" : "bg-primary text-white"
                          )}>{event.severity}</Badge>
                        </div>
                        <div className="flex items-center justify-between text-[10px] pt-2 border-t border-slate-50">
                          <div className="flex items-center gap-2 text-slate-500 font-bold uppercase tracking-tighter">
                            <HistoryIcon className="size-3" /> {event.date}
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-[8px] font-bold uppercase border-slate-100 text-slate-500">{event.status}</Badge>
                            <Button variant="ghost" size="sm" className="h-6 text-[9px] font-black uppercase text-primary hover:bg-primary/5 px-2" onClick={() => toast({ title: "Evidence Trace", description: `Loading technical logs for ${event.id}...` })}>
                              Trace
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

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

                <Card className="border-slate-200/60 bg-white shadow-sm overflow-hidden">
                  <div className="p-4 border-b bg-slate-50/50">
                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 font-headline">Audit Success Rate</h3>
                  </div>
                  <div className="p-6 flex flex-col items-center justify-center">
                    <div className="text-4xl font-black text-emerald-600 font-headline">94.8%</div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">YTD Aggregate Compliance</p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        );

      case "supply-chain":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-700">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              <div className="xl:col-span-8 space-y-4">
                <div className="flex items-center justify-between px-1">
                  <div className="space-y-1">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 font-headline">Inventory Part Matrix</h3>
                    <p className="text-[10px] text-slate-400 font-medium font-body">Structural visibility across Part-Number (PN) segments.</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="h-8 text-[9px] font-black uppercase tracking-widest" onClick={handleExportSupplyChain}>
                      <DownloadIcon className="size-3 mr-2" /> Export CSV
                    </Button>
                    
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" className="h-8 text-[9px] font-black uppercase tracking-widest bg-primary shadow-md shadow-primary/20">
                          <MasterIcon className="size-3 mr-2" /> Manage Master
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="font-headline font-bold text-2xl">Enterprise Material Master</DialogTitle>
                          <DialogDescription>Comprehensive inventory ledger with expanded site-specific data nodes.</DialogDescription>
                        </DialogHeader>
                        <div className="py-4 space-y-4">
                          {SUPPLY_CHAIN.map(item => (
                            <div key={item.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 flex flex-col md:flex-row gap-4 justify-between items-center group hover:border-primary/20 transition-all">
                              <div className="flex items-center gap-4">
                                <div className="size-10 rounded-lg bg-white shadow-sm flex items-center justify-center text-primary font-mono font-black text-[10px]">
                                  {item.id.split('-')[0]}
                                </div>
                                <div>
                                  <h5 className="font-black text-xs text-slate-900 font-body uppercase">{item.id} — {item.name}</h5>
                                  <div className="flex items-center gap-4 mt-1">
                                    <span className="flex items-center gap-1 text-[9px] text-slate-400 font-bold uppercase tracking-widest"><MapIcon className="size-2.5" /> {item.location}</span>
                                    <span className="flex items-center gap-1 text-[9px] text-slate-400 font-bold uppercase tracking-widest"><ClockIcon className="size-2.5" /> {item.leadTime}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-6">
                                <div className="text-center">
                                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] block">Stock Level</span>
                                  <span className="text-sm font-black font-mono text-slate-900">{item.stock.toLocaleString()}</span>
                                </div>
                                <div className="text-center">
                                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em] block">Audit Sync</span>
                                  <span className="text-xs font-bold text-slate-600 uppercase">{item.lastAudit}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {SUPPLY_CHAIN.slice(0, 9).map(item => (
                    <Card key={item.id} className="border-slate-200/60 shadow-sm hover:border-accent/40 transition-all bg-white overflow-hidden group">
                      <div className="p-4 space-y-4">
                        <div className="flex justify-between items-start">
                          <div className="space-y-0.5">
                            <span className="font-mono text-[9px] font-black text-primary uppercase">{item.id}</span>
                            <h4 className="font-bold text-slate-900 text-xs font-body group-hover:text-primary transition-colors">{item.name}</h4>
                          </div>
                          <Badge variant="secondary" className="text-[8px] font-black uppercase bg-slate-50 text-slate-500 border-none">{item.category}</Badge>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between items-end">
                            <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Inventory Health</span>
                            <span className="text-[10px] font-black text-slate-900 font-mono">{item.stock.toLocaleString()} <span className="text-slate-400">/ {item.minStock * 5}</span></span>
                          </div>
                          <Progress value={(item.stock / (item.minStock * 5)) * 100} className="h-1 bg-slate-50" />
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                          <Badge className={cn(
                            "text-[7px] font-black uppercase px-1.5",
                            item.status === 'Active' ? "bg-emerald-100 text-emerald-700 border-none" : "bg-destructive/10 text-destructive border-none"
                          )}>{item.status}</Badge>
                          <span className="text-[9px] font-bold text-slate-400 uppercase">{item.location}</span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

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

                <Card className="border-slate-200/60 bg-white shadow-sm overflow-hidden">
                  <div className="p-4 border-b bg-slate-50/50">
                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 font-headline">Category Distribution</h3>
                  </div>
                  <div className="p-6">
                    <div className="h-[200px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={[
                              { name: 'Electronic', value: SUPPLY_CHAIN.filter(s => s.category === 'Electronic').length },
                              { name: 'Mechanical', value: SUPPLY_CHAIN.filter(s => s.category === 'Mechanical').length },
                              { name: 'Assembly', value: SUPPLY_CHAIN.filter(s => s.category === 'Assembly').length },
                            ]}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={60}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            <Cell fill="hsl(var(--primary))" />
                            <Cell fill="hsl(var(--accent))" />
                            <Cell fill="hsl(var(--chart-3))" />
                          </Pie>
                          <RechartsTooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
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

              <Card className="border-slate-200/60 bg-white shadow-sm overflow-hidden">
                <div className="p-4 border-b bg-slate-50/50">
                  <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 font-headline">Repair Velocity</h3>
                </div>
                <div className="p-6">
                  <div className="text-3xl font-black text-primary font-headline">4.2 Days</div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Mean Time To Repair (MTTR)</p>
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
      <TopHeader activeModule={activeModule} onModuleChange={setActiveModule} onLogout={handleLogout} />
      
      <main className="flex-1 p-6 space-y-6 max-w-[1700px] mx-auto w-full">
        {/* Analytics Top Bar */}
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

        <div className="pb-12">
          {renderModule()}
        </div>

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
