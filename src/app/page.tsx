"use client"

import { useState, useEffect } from "react";
import { TopHeader } from "@/components/dashboard/top-header";
import { KPICard } from "@/components/dashboard/kpi-card";
import { ProductionCharts } from "@/components/dashboard/production-charts";
import { AnomalyDetector } from "@/components/dashboard/anomaly-detector";
import { LineStatusGrid } from "@/components/dashboard/line-status-grid";
import { generateProductionData, PROGRAMS, QUALITY_EVENTS, SUPPLY_CHAIN, LINE_STATUSES, RMA_REPAIRS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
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
  BarChart3 as StatsIcon,
  Wrench as RepairIcon,
  Globe as GlobeIcon
} from "lucide-react";

export default function FactoryIQPortal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [activeModule, setActiveModule] = useState("dashboard");
  const [productionData, setProductionData] = useState(generateProductionData(48)); // Increased density
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const [loginData, setLoginData] = useState({
    email: "admin@factoryiq.nexgile.com",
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
        title: "Authentication Successful",
        description: "Secure terminal access granted. Synchronizing global manufacturing nodes...",
      });
    }, 1500);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    toast({
      title: "Session Terminated",
      description: "Secure terminal access revoked. Cleaning neural cache...",
    });
  };

  const current = productionData[productionData.length - 1];

  const handleRefresh = () => {
    setProductionData(generateProductionData(48));
    setLastUpdated(new Date());
    toast({
      title: "Neural Sync Complete",
      description: "Production telemetry and precision metrics successfully updated.",
    });
  };

  if (!isLoggedIn) {
    return (
      <div className="h-screen w-full flex bg-slate-950 overflow-hidden font-body relative">
        {/* Left Side: Branding (Animated) */}
        <div className="hidden lg:flex w-[60%] bg-slate-900 items-center justify-center relative overflow-hidden animate-in fade-in slide-in-from-left duration-1000">
           {/* Animated Background Layers */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-slate-950 to-accent/20 opacity-60" />
            
            {/* Pulsing Neural Glows */}
            <div className="absolute top-[-10%] left-[-10%] size-[600px] rounded-full bg-primary/20 blur-[120px] animate-pulse-subtle" />
            <div className="absolute bottom-[-10%] right-[-10%] size-[500px] rounded-full bg-accent/20 blur-[100px] animate-pulse-subtle delay-700" />
            
            {/* Technical Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            
            {/* Floating Technical Lines */}
            <div className="absolute top-1/4 left-0 w-full h-[1px] bg-white/5" />
            <div className="absolute top-3/4 left-0 w-full h-[1px] bg-white/5" />
            <div className="absolute left-1/4 top-0 w-[1px] h-full bg-white/5" />
            <div className="absolute left-3/4 top-0 w-[1px] h-full bg-white/5" />
          </div>

          <div className="relative z-10 flex flex-col items-start text-left px-24 space-y-12">
            <div className="space-y-6">
              <div className="size-32 bg-primary rounded-[2.5rem] flex items-center justify-center shadow-[0_0_80px_rgba(var(--primary),0.5)] group hover:scale-105 transition-transform duration-700 cursor-pointer border border-white/20">
                <ZapIcon className="size-16 text-white fill-white" />
              </div>
              <div className="space-y-2">
                <h1 className="text-9xl font-black tracking-tighter text-white uppercase font-headline leading-none">
                  Factory<span className="text-primary">IQ</span>
                </h1>
                <p className="text-lg font-black uppercase tracking-[0.8em] text-primary/80 font-body pl-2">
                  Precision Nexus
                </p>
              </div>
            </div>

            <div className="max-w-xl space-y-8">
              <div className="h-px w-32 bg-primary/40" />
              <p className="text-slate-300 text-xl font-medium leading-relaxed font-body">
                Advanced manufacturing oversight for global enterprise coordination. Real-time telemetry, AI risk engines, and strategic precision.
              </p>
              
              <div className="grid grid-cols-3 gap-12 pt-8">
                <div className="flex flex-col items-start gap-2">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <GlobeIcon className="size-6 text-primary" />
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">9 Global Sites</span>
                </div>
                <div className="flex flex-col items-start gap-2">
                   <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <ActivityIcon className="size-6 text-primary" />
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Live Telemetry</span>
                </div>
                <div className="flex flex-col items-start gap-2">
                   <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                    <ShieldIcon className="size-6 text-primary" />
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Secure Core</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Login Form (Fixed Frame) */}
        <div className="w-full lg:w-[40%] flex items-center justify-center p-8 lg:p-16 relative z-10 animate-in fade-in slide-in-from-right duration-700 bg-slate-950">
          <div className="w-full max-w-[480px] space-y-8 relative">
            {/* Mobile Branding (only visible on small screens) */}
            <div className="lg:hidden flex flex-col items-center text-center space-y-3 mb-12">
               <div className="size-16 bg-primary rounded-xl flex items-center justify-center shadow-lg">
                <ZapIcon className="size-8 text-white fill-white" />
              </div>
              <h1 className="text-4xl font-black tracking-tighter text-white uppercase font-headline">
                Factory<span className="text-primary">IQ</span>
              </h1>
            </div>

            <div className="space-y-2 mb-10">
              <h2 className="text-3xl font-bold text-white font-headline tracking-tight">Operator Login</h2>
              <p className="text-slate-500 text-sm font-medium uppercase tracking-widest">Secure Terminal Session Access</p>
            </div>

            <Card className="border-white/5 shadow-2xl overflow-hidden bg-slate-900/40 backdrop-blur-3xl border border-slate-800 rounded-3xl">
              <div className="h-1.5 w-full bg-gradient-to-r from-primary via-accent to-primary animate-pulse" />
              <CardContent className="p-8 space-y-8">
                <form onSubmit={handleLogin} className="space-y-6">
                  <div className="space-y-3">
                    <Label htmlFor="email" className="text-[11px] font-black uppercase text-slate-400 tracking-widest pl-1">Authorized Identity</Label>
                    <div className="relative">
                      <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 size-5 text-slate-500" />
                      <Input 
                        id="email" 
                        type="email" 
                        value={loginData.email}
                        onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                        className="pl-14 h-16 bg-slate-950/60 border-slate-800 focus:border-primary text-white rounded-2xl placeholder:text-slate-700 transition-all text-lg font-medium" 
                        placeholder="operator@nexgile.io"
                        required 
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center px-1">
                      <Label htmlFor="password" className="text-[11px] font-black uppercase text-slate-400 tracking-widest">Precision Access Key</Label>
                    </div>
                    <div className="relative">
                      <LockIcon className="absolute left-5 top-1/2 -translate-y-1/2 size-5 text-slate-500" />
                      <Input 
                        id="password" 
                        type="password" 
                        value={loginData.password}
                        onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                        className="pl-14 h-16 bg-slate-950/60 border-slate-800 focus:border-primary text-white rounded-2xl transition-all text-lg font-medium" 
                        required 
                      />
                    </div>
                  </div>
                  <Button 
                    type="submit" 
                    disabled={isLoggingIn}
                    className="w-full h-16 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-[0.25em] text-[13px] shadow-[0_10px_40px_rgba(var(--primary),0.3)] rounded-2xl group transition-all duration-300 transform active:scale-[0.98]"
                  >
                    {isLoggingIn ? (
                      <div className="flex items-center gap-3">
                        <LoaderIcon className="size-5 animate-spin" />
                        Initializing Encryption...
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        Connect to Node
                        <ArrowIcon className="size-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    )}
                  </Button>
                </form>
              </CardContent>
              <CardFooter className="bg-slate-950/40 border-t border-white/5 py-8 flex flex-col items-center">
                <div className="flex items-center gap-2.5 text-[11px] font-black text-emerald-500 uppercase tracking-widest">
                  <ShieldIcon className="size-4" />
                  Terminal Identity Verified
                </div>
              </CardFooter>
            </Card>

            <div className="flex items-center justify-between text-[10px] font-black text-slate-700 uppercase tracking-[0.3em] pt-4">
              <span>© 2024 NEXGILE TECHNOLOGIES</span>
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
            {/* Top Data Grid: KPI Row - Anchored Top with High Precision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
              <KPICard title="Global OEE" value={current.oee} unit="%" trend={1.84} icon={ActivityIcon} color="primary" />
              <KPICard title="Portfolio Health" value="84.225" unit="%" trend={0.12} icon={TrendingIcon} color="success" />
              <KPICard title="Quality Index" value={(100 - current.defectRate * 100).toFixed(4)} unit="%" trend={0.05} icon={ShieldIcon} color="info" />
              <KPICard title="WIP Valuation" value="4.82M" unit="$" trend={2.45} icon={PackageIcon} color="accent" />
              <KPICard title="Active NCRs" value={QUALITY_EVENTS.filter(e => e.status === 'Open').length} unit="active" trend={-8.12} icon={AlertIcon} color="destructive" />
              <KPICard title="Cycle Variance" value="0.1242" unit="s" trend={0.02} icon={ClockIcon} color="warning" />
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              <div className="xl:col-span-8"><ProductionCharts data={productionData} /></div>
              <div className="xl:col-span-4"><AnomalyDetector productionData={productionData} /></div>
            </div>
          </div>
        );

      case "programs":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-700">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <Card className="lg:col-span-8 border-slate-200/60 shadow-sm overflow-hidden bg-white">
                <CardHeader className="flex flex-row items-center justify-between border-b bg-slate-50/50 py-4">
                  <div className="space-y-1">
                    <CardTitle className="text-xl font-bold text-slate-900 font-headline">Program Portfolio Tracking</CardTitle>
                    <CardDescription className="text-xs font-body">End-to-end milestone visibility from R&D to Mass Production.</CardDescription>
                  </div>
                  <Button onClick={() => toast({ title: "New Program", description: "Launching NPI Configuration Wizard..." })} className="gap-2 bg-primary font-bold shadow-lg shadow-primary/20">
                    <PlusIcon className="size-4" /> Initialize Program
                  </Button>
                </CardHeader>
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50/50 hover:bg-slate-50/50 border-b">
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 py-4 font-body">ID</TableHead>
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Program Name</TableHead>
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Health</TableHead>
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Site</TableHead>
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Phase</TableHead>
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Progress</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {PROGRAMS.map((p) => (
                      <TableRow key={p.id} className="hover:bg-slate-50/80 transition-colors border-b">
                        <TableCell className="font-mono text-[10px] font-black text-primary">{p.id}</TableCell>
                        <TableCell className="font-bold text-slate-800 font-body">{p.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={cn(
                            "font-black uppercase text-[9px] px-2 py-0.5 border-none",
                            p.health === 'Green' ? "bg-emerald-100 text-emerald-700" :
                            p.health === 'Yellow' ? "bg-amber-100 text-amber-700" :
                            "bg-destructive/10 text-destructive"
                          )}>
                            {p.health}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm font-medium text-slate-600 font-body">{p.site}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="text-[9px] font-bold uppercase tracking-tighter bg-slate-200 text-slate-700 font-body">{p.phase}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3 w-36">
                            <Progress value={p.progress} className="h-1.5 bg-slate-100" />
                            <span className="text-[10px] font-black text-slate-900 font-body">{p.progress}%</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>

              <div className="lg:col-span-4 space-y-6">
                <Card className="border-slate-200/60 bg-white shadow-sm overflow-hidden">
                  <CardHeader className="bg-slate-50/50 border-b py-4">
                    <CardTitle className="text-sm font-black uppercase tracking-widest text-slate-500 flex items-center gap-2 font-headline">
                      <StatsIcon className="size-4 text-primary" /> Phase Distribution
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="h-[240px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={[
                          { name: 'R&D', count: PROGRAMS.filter(p => p.phase === 'R&D').length },
                          { name: 'NPI', count: PROGRAMS.filter(p => p.phase === 'NPI').length },
                          { name: 'Production', count: PROGRAMS.filter(p => p.phase === 'Production').length },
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
                <Card className="bg-primary text-white shadow-xl shadow-primary/20 border-none rounded-2xl overflow-hidden group">
                  <CardContent className="p-6 relative">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform">
                      <TrendingIcon className="size-24" />
                    </div>
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-2 font-body">Portfolio Velocity</h3>
                    <div className="text-4xl font-black font-headline tracking-tighter">14.2% ↑</div>
                    <p className="text-[11px] font-bold mt-2 opacity-90 font-body">AVERAGE NPI PROGRESS INCREASE SINCE LAST SYNC</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );

      case "production":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-700">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Total WIP Nodes', val: '8,421', sub: 'Across 9 sites', trend: '+14%', color: 'primary' },
                { label: 'Site Capacity', val: '94.2%', sub: 'Global utilization', trend: '+2.4%', color: 'success' },
                { label: 'Active Yield', val: '98.85%', sub: 'First pass rate', trend: '-0.02%', color: 'info' },
                { label: 'Cycle Average', val: '3.82s', sub: 'Per core operation', trend: '-0.1s', color: 'accent' }
              ].map((item, idx) => (
                <Card key={idx} className="bg-white border-slate-200/60 shadow-sm overflow-hidden">
                  <CardContent className="p-6">
                    <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest font-body">{item.label}</span>
                    <div className="text-3xl font-black font-headline tracking-tighter text-slate-900 mt-2">{item.val}</div>
                    <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-tighter font-body">{item.sub}</p>
                    <div className={cn(
                      "mt-4 text-[10px] font-black px-2 py-0.5 rounded-full w-fit uppercase font-body",
                      item.trend.startsWith('+') ? "bg-emerald-100 text-emerald-700" : "bg-destructive/10 text-destructive"
                    )}>{item.trend} VS SHIFT TARGET</div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="space-y-4">
              <h3 className="font-black text-xs uppercase tracking-widest text-slate-900 flex items-center gap-2 px-1 font-headline">
                <ActivityIcon className="size-4 text-primary" /> Live Multi-Site Telemetry Grid
              </h3>
              <LineStatusGrid />
            </div>
          </div>
        );

      case "quality":
        return (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 animate-in fade-in slide-in-from-right-8 duration-700">
            <Card className="xl:col-span-8 border-slate-200/60 shadow-sm overflow-hidden bg-white">
              <CardHeader className="flex flex-row items-center justify-between border-b bg-slate-50/50 py-4">
                <div className="space-y-1">
                  <CardTitle className="text-xl font-bold text-slate-900 font-headline">NCR & CAPA Quality Ledger</CardTitle>
                  <CardDescription className="text-xs font-body">Real-time exception tracking and remediation workflows.</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="font-bold border-slate-300" onClick={() => toast({ title: "Issue Logger", description: "Redirecting to Quality Management System..." })}>
                  <PlusIcon className="size-4 mr-2" /> Log Exception
                </Button>
              </CardHeader>
              <Table>
                <TableHeader>
                  <TableRow className="border-b">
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
                          "text-[9px] font-black px-2 uppercase border-none",
                          event.severity === 'High' ? "bg-destructive text-white" : "bg-primary text-white"
                        )}>{event.severity}</Badge>
                      </TableCell>
                      <TableCell className="max-w-[320px] truncate font-bold text-slate-800 text-xs font-body">{event.description}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-[9px] font-bold border-slate-200 text-slate-600 font-body">{event.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right pr-6">
                        <Button variant="ghost" size="sm" className="hover:text-primary" onClick={() => toast({ title: "Evidence Trace", description: `Loading technical logs for ${event.id}...` })}>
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
                <CardHeader className="bg-slate-50/50 border-b py-4">
                  <CardTitle className="text-sm font-black uppercase tracking-widest text-slate-500 font-headline">Severity Pareto</CardTitle>
                </CardHeader>
                <CardContent className="pt-8">
                  <div className="h-[240px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'High', value: QUALITY_EVENTS.filter(e => e.severity === 'High').length },
                            { name: 'Medium', value: QUALITY_EVENTS.filter(e => e.severity === 'Medium').length },
                            { name: 'Low', value: QUALITY_EVENTS.filter(e => e.severity === 'Low').length },
                          ]}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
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
                </CardContent>
              </Card>
              <Card className="border-slate-200/60 shadow-sm bg-white">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-slate-900 font-headline">Compliance & Certs</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {['ISO 9001:2015', 'AS9100D', 'IATF 16949'].map(cert => (
                    <div key={cert} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 bg-slate-50/50">
                      <div className="flex items-center gap-3">
                        <ComplianceIcon className="size-4 text-primary" />
                        <span className="text-[11px] font-black text-slate-800 font-body">{cert}</span>
                      </div>
                      <Badge className="bg-emerald-500 text-white text-[8px] font-black border-none uppercase font-body">Active</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case "supply-chain":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-700">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              <Card className="xl:col-span-8 border-slate-200/60 shadow-sm overflow-hidden bg-white">
                <CardHeader className="flex flex-row items-center justify-between border-b py-4">
                  <CardTitle className="text-xl font-bold text-slate-900 font-headline">Inventory & Material Master</CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="font-bold" onClick={() => toast({ title: "Export Ledger", description: "Generating encrypted CSV material report..." })}>
                      <DownloadIcon className="size-4 mr-2" /> Export
                    </Button>
                    <Button size="sm" className="font-bold bg-primary shadow-md shadow-primary/20" onClick={() => toast({ title: "Material Portal", description: "Accessing Enterprise Material Master..." })}>
                      Manage Materials
                    </Button>
                  </div>
                </CardHeader>
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50/50">
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Material #</TableHead>
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Asset Name</TableHead>
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Category</TableHead>
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">Status</TableHead>
                      <TableHead className="font-bold text-[10px] uppercase text-slate-500 font-body">On-Hand</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {SUPPLY_CHAIN.map(item => (
                      <TableRow key={item.id} className="hover:bg-slate-50/80 transition-colors">
                        <TableCell className="font-mono text-[10px] font-black text-primary">{item.id}</TableCell>
                        <TableCell className="font-bold text-slate-800 text-xs font-body">{item.name}</TableCell>
                        <TableCell><Badge variant="secondary" className="text-[9px] font-bold bg-slate-200 text-slate-700 font-body">{item.category}</Badge></TableCell>
                        <TableCell>
                          <Badge className={cn(
                            "text-[9px] font-black px-2 py-0.5 border-none",
                            item.status === 'Active' ? "bg-emerald-100 text-emerald-700" : "bg-destructive/10 text-destructive"
                          )}>
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-mono text-[11px] font-black text-slate-900">{item.stock.toLocaleString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>

              <div className="xl:col-span-4 space-y-6">
                <Card className="border-slate-200/60 bg-white shadow-sm overflow-hidden">
                  <CardHeader className="bg-slate-50/50 border-b py-4">
                    <CardTitle className="text-sm font-black uppercase tracking-widest text-slate-500 font-headline">Valuation by Category</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-8">
                    <div className="h-[240px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={[
                          { name: 'Electronic', val: SUPPLY_CHAIN.filter(s => s.category === 'Electronic').reduce((acc, curr) => acc + curr.value, 0) / 1000 },
                          { name: 'Mechanical', val: SUPPLY_CHAIN.filter(s => s.category === 'Mechanical').reduce((acc, curr) => acc + curr.value, 0) / 1000 },
                          { name: 'Assembly', val: SUPPLY_CHAIN.filter(s => s.category === 'Assembly').reduce((acc, curr) => acc + curr.value, 0) / 1000 },
                        ]}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 9, fontWeight: 700}} />
                          <YAxis axisLine={false} tickLine={false} tick={{fontSize: 9, fontWeight: 700}} unit="k" />
                          <RechartsTooltip />
                          <Bar dataKey="val" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-slate-200 bg-amber-50 shadow-sm border-l-4 border-l-amber-500">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-[10px] font-black uppercase text-amber-600 tracking-widest flex items-center gap-2 font-body">
                      <AlertIcon className="size-3.5" /> Obsolescence Risk
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-black font-headline tracking-tighter text-amber-700">34 Items</div>
                    <p className="text-[10px] text-amber-600 font-bold mt-1 font-body">REQUIRING IMMEDIATE LTB/REDESIGN REVIEW</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );

      case "after-sales":
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in slide-in-from-right-8 duration-700">
            <Card className="lg:col-span-8 border-slate-200/60 shadow-sm bg-white overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between py-5 border-b bg-slate-50/50">
                <div>
                  <CardTitle className="text-xl font-bold text-slate-900 font-headline">Active RMA Pipeline</CardTitle>
                  <CardDescription className="text-xs font-body">Precision diagnostics and repair queue management.</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="font-bold border-slate-300" onClick={() => toast({ title: "Service Request", description: "Initializing global RMA wizard..." })}>
                  <PlusIcon className="size-4 mr-2" /> New Request
                </Button>
              </CardHeader>
              <CardContent className="p-0">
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
                            {rma.priority === 'High' && <Badge className="bg-destructive text-[7px] font-black text-white uppercase tracking-widest px-1.5 border-none">Urgent</Badge>}
                          </div>
                          <p className="text-[10px] text-slate-500 font-bold mt-0.5 font-body">{rma.customer} | STATUS: <span className="text-primary">{rma.status}</span></p>
                        </div>
                      </div>
                      <Button variant="ghost" className="font-black text-[9px] uppercase text-slate-500 hover:text-primary h-8" onClick={() => toast({ title: "Diagnostic Sync", description: `Loading technical dump for ${rma.id}...` })}>
                        Trace
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <div className="lg:col-span-4 space-y-6">
              <Card className="border-slate-200/60 bg-white shadow-sm overflow-hidden">
                <CardHeader className="bg-slate-50/50 border-b py-4">
                  <CardTitle className="text-sm font-black uppercase tracking-widest text-slate-500 font-headline">SLA Distribution</CardTitle>
                </CardHeader>
                <CardContent className="pt-8">
                  <div className="h-[240px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Met', value: 88 },
                            { name: 'At Risk', value: 12 },
                          ]}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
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
                </CardContent>
              </Card>
              <Card className="border-slate-200/60 bg-slate-900 text-white shadow-xl rounded-2xl">
                <CardContent className="p-6">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-4 font-body">Service Excellence</h3>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="flex justify-between text-[9px] font-black uppercase tracking-widest font-body">
                        <span>REPAIR TURNAROUND</span>
                        <span className="text-primary">3.8 DAYS</span>
                      </div>
                      <Progress value={88} className="h-1 bg-white/10" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[9px] font-black uppercase tracking-widest font-body">
                        <span>CSAT SCORE</span>
                        <span className="text-emerald-500">4.94/5.0</span>
                      </div>
                      <Progress value={98} className="h-1 bg-white/10" />
                    </div>
                  </div>
                </CardContent>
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
        {/* Module Header & Refresh Anchor */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6 mb-2">
          <div className="space-y-1">
            <h1 className="text-4xl font-black font-headline tracking-tighter text-slate-900 uppercase animate-in slide-in-from-left duration-500">
              {activeModule.replace("-", " ")}
            </h1>
            <p className="text-sm text-slate-500 font-medium tracking-tight animate-in slide-in-from-left duration-700">Nexgile FactoryIQ: Precision visibility for manufacturing excellence and strategic coordination.</p>
          </div>
          <div className="flex items-center gap-4 animate-in slide-in-from-right duration-500">
            <div className="flex flex-col items-end hidden sm:flex">
              <span className="text-[9px] font-black uppercase text-slate-400 tracking-[0.3em]">Neural Data Sync</span>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_hsl(var(--success)/0.6)]" />
                <span className="text-[11px] font-bold text-slate-900">CONNECTED LIVE</span>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleRefresh}
              className="bg-white border-slate-300 shadow-sm gap-2 h-10 px-5 text-[10px] font-black uppercase tracking-widest hover:bg-slate-950 hover:text-white transition-all duration-300 group"
            >
              <RefreshIcon className="size-4 text-primary group-hover:rotate-180 transition-transform duration-700" />
              Force Precision Sync
            </Button>
          </div>
        </div>

        {/* Dynamic Module Content */}
        <div className="pb-12">
          {renderModule()}
        </div>

        {/* Site Footer */}
        <footer className="pt-12 pb-8 flex flex-col md:flex-row items-center justify-between text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] border-t border-slate-200 mt-auto">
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
