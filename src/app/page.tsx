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

// Real lucide-react icons check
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
  Truck as TruckIcon,
  History as HistoryIcon,
  Wrench as RepairIcon,
  Download as DownloadIcon,
  Zap as ZapIcon,
  Lock as LockIcon,
  User as UserIcon,
  Loader2 as LoaderIcon
} from "lucide-react";

export default function FactoryIQPortal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [activeModule, setActiveModule] = useState("dashboard");
  const [productionData, setProductionData] = useState(generateProductionData());
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const [loginData, setLoginData] = useState({
    email: "admin@factoryiq.nexgile.com",
    password: "••••••••"
  });

  useEffect(() => {
    if (isLoggedIn) {
      const interval = setInterval(() => {
        setProductionData(generateProductionData());
        setLastUpdated(new Date());
      }, 60000);
      return () => clearInterval(interval);
    }
  }, [isLoggedIn]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    
    // Simulate high-security authentication delay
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
    setProductionData(generateProductionData());
    setLastUpdated(new Date());
    toast({
      title: "Neural Sync Complete",
      description: "Production telemetry and precision metrics successfully updated.",
    });
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#f0f2f5] p-6 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-slate-950" />
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <ZapIcon className="size-96 text-slate-900" />
        </div>

        <div className="w-full max-w-[420px] space-y-8 animate-in fade-in zoom-in duration-700">
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="size-16 bg-slate-950 rounded-2xl flex items-center justify-center shadow-2xl mb-4 group hover:scale-105 transition-transform duration-500">
              <ZapIcon className="size-8 text-white fill-white" />
            </div>
            <h1 className="text-3xl font-black tracking-tighter text-slate-900 uppercase">
              Factory<span className="text-primary">IQ</span>
            </h1>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">
              Manufacturing Excellence Portal
            </p>
          </div>

          <Card className="border-none shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden bg-white/80 backdrop-blur-xl">
            <div className="h-1.5 w-full bg-gradient-to-r from-primary via-accent to-primary animate-pulse" />
            <CardHeader className="space-y-1 pb-8">
              <CardTitle className="text-xl font-bold">Secure Terminal Access</CardTitle>
              <CardDescription className="text-xs font-medium text-slate-500">
                Authorized Personnel Only. Enterprise Encrypted Connection.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Global Identity (Email)</Label>
                  <div className="relative">
                    <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                    <Input 
                      id="email" 
                      type="email" 
                      value={loginData.email}
                      onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                      className="pl-10 h-12 bg-slate-50 border-slate-200 focus:ring-primary/20" 
                      required 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label htmlFor="password" className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Precision Key (Password)</Label>
                    <button type="button" className="text-[10px] font-black text-primary uppercase tracking-tighter hover:underline">Reset Key</button>
                  </div>
                  <div className="relative">
                    <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                    <Input 
                      id="password" 
                      type="password" 
                      value={loginData.password}
                      onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                      className="pl-10 h-12 bg-slate-50 border-slate-200 focus:ring-primary/20" 
                      required 
                    />
                  </div>
                </div>
                <Button 
                  type="submit" 
                  disabled={isLoggingIn}
                  className="w-full h-12 bg-slate-950 hover:bg-slate-800 text-white font-black uppercase tracking-widest text-[11px] shadow-xl group"
                >
                  {isLoggingIn ? (
                    <div className="flex items-center gap-2">
                      <LoaderIcon className="size-4 animate-spin" />
                      Authenticating Access...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      Initialize Session
                      <ArrowIcon className="size-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  )}
                </Button>
              </form>
            </CardContent>
            <CardFooter className="bg-slate-50/50 border-t py-4 flex flex-col space-y-3">
              <div className="flex items-center gap-2 text-[9px] font-bold text-emerald-600 uppercase">
                <ShieldIcon className="size-3" />
                End-to-End Encryption Active
              </div>
            </CardFooter>
          </Card>

          <div className="text-center space-y-4">
            <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">
              © 2024 NEXGILE TECHNOLOGIES | SECURE PORTAL v5.4.2
            </p>
          </div>
        </div>
      </div>
    );
  }

  const renderModule = () => {
    switch (activeModule) {
      case "dashboard":
        return (
          <div className="space-y-6 animate-in fade-in duration-500">
            {/* PRECISE DATA ON TOP */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
              <KPICard title="Global OEE" value={current.oee} unit="%" trend={1.84} icon={ActivityIcon} color="primary" />
              <KPICard title="Portfolio Health" value="84.225" unit="%" trend={0.12} icon={TrendingIcon} color="success" />
              <KPICard title="Quality Index" value={(100 - current.defectRate * 100).toFixed(4)} unit="%" trend={0.05} icon={ShieldIcon} color="info" />
              <KPICard title="WIP Valuation" value="4.82M" unit="$" trend={2.45} icon={PackageIcon} color="accent" />
              <KPICard title="Active NCRs" value="14" unit="active" trend={-8.12} icon={AlertIcon} color="destructive" />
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
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h2 className="text-xl font-bold font-headline tracking-tight text-slate-900">Program Portfolio Tracking</h2>
                <p className="text-sm text-slate-500">End-to-end milestone visibility from R&D to Mass Production.</p>
              </div>
              <Button onClick={() => toast({ title: "New Program", description: "Launching NPI Configuration Wizard..." })} className="gap-2 bg-primary font-bold shadow-lg shadow-primary/20">
                <PlusIcon className="size-4" /> Initialize Program
              </Button>
            </div>
            <Card className="border-slate-200/60 shadow-sm overflow-hidden bg-white">
              <Table>
                <TableHeader>
                  <TableRow className="bg-slate-50/50 hover:bg-slate-50/50 border-b">
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500 py-4">ID</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500">Program Name</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500">Health</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500">Site</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500">Phase</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500">Progress</TableHead>
                    <TableHead className="text-right pr-6"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {PROGRAMS.map((p) => (
                    <TableRow key={p.id} className="hover:bg-slate-50/80 transition-colors border-b">
                      <TableCell className="font-mono text-[10px] font-black text-primary">{p.id}</TableCell>
                      <TableCell className="font-bold text-slate-800">{p.name}</TableCell>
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
                      <TableCell className="text-sm font-medium text-slate-600">{p.site}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="text-[9px] font-bold uppercase tracking-tighter bg-slate-200 text-slate-700">{p.phase}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3 w-36">
                          <Progress value={p.progress} className="h-1.5 bg-slate-100" />
                          <span className="text-[10px] font-black text-slate-900">{p.progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right pr-6">
                        <Button variant="ghost" size="sm" className="hover:bg-primary/10 hover:text-primary transition-all" onClick={() => toast({ title: "Technical Trace", description: `Fetching artifacts for ${p.id}...` })}>
                          <ArrowIcon className="size-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        );

      case "production":
        return (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-white border-slate-200/60 shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Global WIP Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-black font-headline tracking-tighter text-slate-900">8,421 Units</div>
                  <p className="text-[10px] text-emerald-600 font-black mt-1 flex items-center gap-1">
                    <TrendingIcon className="size-3" /> ▲ 14.82% FROM SHIFT TARGET
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-white border-slate-200/60 shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Active Manufacturing Nodes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-black font-headline tracking-tighter text-slate-900">{LINE_STATUSES.length} Lines</div>
                  <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">Across 8 Global Facilities</p>
                </CardContent>
              </Card>
              <Card className="bg-white border-slate-200/60 shadow-sm border-l-4 border-l-amber-500">
                <CardHeader className="pb-2">
                  <CardTitle className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Yield Variance Alert</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-black font-headline tracking-tighter text-amber-600">0.7852%</div>
                  <p className="text-[10px] text-amber-600 font-black mt-1">▼ 0.042% DEVIATION FROM SHIFT START</p>
                </CardContent>
              </Card>
            </div>
            <div className="space-y-4">
              <h3 className="font-black text-xs uppercase tracking-widest text-slate-900 flex items-center gap-2">
                <ActivityIcon className="size-4 text-primary" /> Multi-Site Live Telemetry
              </h3>
              <LineStatusGrid />
            </div>
          </div>
        );

      case "quality":
        return (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 animate-in slide-in-from-right-4 duration-500">
            <Card className="xl:col-span-8 border-slate-200/60 shadow-sm overflow-hidden bg-white">
              <CardHeader className="flex flex-row items-center justify-between border-b bg-slate-50/50 py-4">
                <div>
                  <CardTitle className="text-lg font-bold text-slate-900">NCR & CAPA Quality Ledger</CardTitle>
                  <CardDescription className="text-xs">Real-time exception tracking and remediation workflows.</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="font-bold border-slate-300" onClick={() => toast({ title: "Issue Logger", description: "Redirecting to Quality Management System..." })}>
                  <PlusIcon className="size-4 mr-2" /> Log Exception
                </Button>
              </CardHeader>
              <Table>
                <TableHeader>
                  <TableRow className="border-b">
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500">Event ID</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500">Severity</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500">Contextual Description</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500">Status</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500 text-right pr-6">Trace</TableHead>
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
                      <TableCell className="max-w-[320px] truncate font-bold text-slate-800 text-xs">{event.description}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-[9px] font-bold border-slate-200 text-slate-600">{event.status}</Badge>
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
              <Card className="border-slate-200/60 shadow-sm bg-white">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-slate-900">Compliance & Certifications</CardTitle>
                  <CardDescription className="text-xs">Industry credentials and audit-ready artifacts.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { cert: 'ISO 9001:2015', expiry: 'DEC 2025', type: 'Quality Management' },
                    { cert: 'AS9100D (Aerospace)', expiry: 'OCT 2024', type: 'Aerospace Standard' },
                    { cert: 'IATF 16949 (Auto)', expiry: 'JAN 2026', type: 'Automotive Quality' }
                  ].map(item => (
                    <div key={item.cert} className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-white hover:border-primary/50 transition-all shadow-sm group">
                      <div className="flex items-center gap-3">
                        <div className="size-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                          <ComplianceIcon className="size-5" />
                        </div>
                        <div>
                          <p className="text-sm font-black text-slate-900 leading-none">{item.cert}</p>
                          <p className="text-[9px] text-slate-500 font-bold mt-1 uppercase">{item.type} | EXP: {item.expiry}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="group-hover:text-primary" onClick={() => toast({ title: "Bundle Sync", description: `Downloading compliance pack for ${item.cert}...` })}>
                        <DownloadIcon className="size-4" />
                      </Button>
                    </div>
                  ))}
                  <Button className="w-full mt-4 bg-slate-900 text-white hover:bg-slate-800 font-black text-[10px] uppercase tracking-widest py-6 shadow-xl" onClick={() => toast({ title: "Portal Redirect", description: "Loading External Audit Dashboard..." })}>
                    Manage Global Audits
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      case "supply-chain":
        return (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { label: 'Total Inventory Assets', val: '$148.25M', trend: '+2.14%', icon: PackageIcon },
                { label: 'Inbound PO Queue', val: '512', trend: '+42', icon: TruckIcon },
                { label: 'Risk Inventory (EOL)', val: '34', trend: '-2', icon: AlertIcon },
                { label: 'Supplier OTD Score', val: '97.24', trend: '+0.15', icon: ShieldIcon }
              ].map(item => (
                <Card key={item.label} className="bg-white border-slate-200/60 shadow-sm group hover:border-primary/50 transition-all">
                  <CardContent className="p-4 flex flex-col justify-between h-28">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">{item.label}</span>
                      <item.icon className="size-4 text-slate-400 group-hover:text-primary transition-colors" />
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-2xl font-black font-headline tracking-tighter text-slate-900">{item.val}</span>
                      <span className="text-[10px] font-black text-emerald-600 uppercase">{item.trend}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Card className="border-slate-200/60 shadow-sm overflow-hidden bg-white">
              <CardHeader className="flex flex-row items-center justify-between border-b py-4">
                <CardTitle className="text-lg font-bold text-slate-900">Inventory & Material Master</CardTitle>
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
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500">Material #</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500">Asset Description</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500">Category</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500">Lifecycle</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500">On-Hand</TableHead>
                    <TableHead className="font-bold text-[10px] uppercase text-slate-500">Lead Time</TableHead>
                    <TableHead className="text-right pr-6"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {SUPPLY_CHAIN.map(item => (
                    <TableRow key={item.id} className="hover:bg-slate-50/80 transition-colors">
                      <TableCell className="font-mono text-[10px] font-black text-primary">{item.id}</TableCell>
                      <TableCell className="font-bold text-slate-800 text-xs">{item.name}</TableCell>
                      <TableCell><Badge variant="secondary" className="text-[9px] font-bold bg-slate-200 text-slate-700">{item.category}</Badge></TableCell>
                      <TableCell>
                        <Badge className={cn(
                          "text-[9px] font-black px-2 py-0.5 border-none",
                          item.status === 'Active' ? "bg-emerald-100 text-emerald-700" : "bg-destructive/10 text-destructive"
                        )}>
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-mono text-[11px] font-black text-slate-900">{item.stock.toLocaleString()}</TableCell>
                      <TableCell className="text-[10px] font-bold text-slate-500">{item.leadTime}</TableCell>
                      <TableCell className="text-right pr-6">
                        <Button variant="ghost" size="sm" className="hover:text-primary" onClick={() => toast({ title: "Asset History", description: `Loading material movements for ${item.id}...` })}>
                          <HistoryIcon className="size-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        );

      case "after-sales":
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in slide-in-from-right-4 duration-500">
            <Card className="lg:col-span-8 border-slate-200/60 shadow-sm bg-white">
              <CardHeader className="flex flex-row items-center justify-between py-5">
                <div>
                  <CardTitle className="text-lg font-bold text-slate-900">Active Service & RMA Pipeline</CardTitle>
                  <CardDescription className="text-xs">Precision diagnostics and repair queue management.</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="font-bold border-slate-300" onClick={() => toast({ title: "Service Request", description: "Initializing global RMA wizard..." })}>
                  <PlusIcon className="size-4 mr-2" /> New Request
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {RMA_REPAIRS.map(rma => (
                  <div key={rma.id} className="p-4 rounded-xl border border-slate-200 bg-white flex items-center justify-between group hover:border-primary/50 transition-all shadow-sm">
                    <div className="flex gap-4">
                      <div className="size-12 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                        <RepairIcon className="size-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h5 className="font-black text-sm text-slate-900">{rma.id} - {rma.product}</h5>
                          {rma.priority === 'High' && <Badge className="bg-destructive text-[8px] font-black text-white uppercase tracking-widest px-1.5 border-none">Urgent</Badge>}
                        </div>
                        <p className="text-[11px] text-slate-500 font-bold mt-0.5">CUSTOMER: {rma.customer} | STATUS: <span className="text-primary">{rma.status}</span></p>
                        <p className="text-[10px] font-black text-primary mt-1 uppercase tracking-tighter">SLA DEADLINE: {rma.date}</p>
                      </div>
                    </div>
                    <Button variant="ghost" className="font-black text-[10px] uppercase text-slate-500 hover:text-primary" onClick={() => toast({ title: "Diagnostic Sync", description: `Loading technical dump for ${rma.id}...` })}>
                      Diagnostics
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
            <div className="lg:col-span-4 space-y-6">
              <Card className="border-slate-200/60 bg-slate-50/50 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-slate-900">Global Service Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest">
                      <span>AVERAGE REPAIR TURNAROUND</span>
                      <span className="text-primary">3.8 DAYS</span>
                    </div>
                    <Progress value={88} className="h-1.5 bg-slate-200" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest">
                      <span>GLOBAL CSAT SCORE</span>
                      <span className="text-emerald-600">4.94 / 5.0</span>
                    </div>
                    <Progress value={98} className="h-1.5 bg-slate-200" />
                  </div>
                  <Button className="w-full font-black text-[11px] uppercase tracking-widest py-6 bg-primary text-white shadow-xl hover:bg-primary/90" onClick={() => toast({ title: "Ticket Created", description: "Support engineers have been notified." })}>
                    Open Engineering Ticket
                  </Button>
                </CardContent>
              </Card>
              <Card className="border-slate-200/60 shadow-sm bg-white">
                <CardHeader>
                  <CardTitle className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Spare Parts Depot</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-black font-headline tracking-tighter text-slate-900">12,450 SKU</div>
                  <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">Allocated across 18 Regional Depots</p>
                  <Button variant="link" className="px-0 h-auto mt-4 text-[10px] font-black uppercase text-primary tracking-widest" onClick={() => toast({ title: "Global Parts", description: "Loading regional spare parts database..." })}>
                    Browse Spare Parts Depot →
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      default:
        return <div className="p-12 text-center text-slate-400 font-bold">Module Under Neural Construction</div>;
    }
  };

  return (
    <div className="flex flex-col min-h-screen w-full bg-[#f8fafc]">
      <TopHeader activeModule={activeModule} onModuleChange={setActiveModule} onLogout={handleLogout} />
      
      <main className="flex-1 p-6 space-y-6 max-w-[1700px] mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6 mb-2">
          <div className="space-y-1">
            <h1 className="text-4xl font-black font-headline tracking-tighter text-slate-900 uppercase">
              {activeModule.replace("-", " ")}
            </h1>
            <p className="text-sm text-slate-500 font-medium tracking-tight">Nexgile FactoryIQ: Precision visibility for manufacturing excellence and strategic coordination.</p>
          </div>
          <div className="flex items-center gap-4">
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

        <div className="pb-12">
          {renderModule()}
        </div>

        <footer className="pt-12 pb-8 flex flex-col md:flex-row items-center justify-between text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] border-t border-slate-200">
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
