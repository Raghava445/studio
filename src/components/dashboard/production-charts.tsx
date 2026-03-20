"use client"

import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis, Line, LineChart, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { ProductionMetric } from "@/lib/mock-data";

interface ProductionChartsProps {
  data: ProductionMetric[];
}

const chartConfig = {
  unitsProduced: {
    label: "Output (u/hr)",
    color: "hsl(var(--primary))",
  },
  target: {
    label: "Target Line",
    color: "hsl(var(--muted-foreground))",
  },
  defectRate: {
    label: "Defect Rate (%)",
    color: "hsl(var(--destructive))",
  }
} satisfies ChartConfig;

export function ProductionCharts({ data }: ProductionChartsProps) {
  const formattedData = data.map(d => ({
    ...d,
    time: new Date(d.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    defectPercent: (d.defectRate * 100).toFixed(3)
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="border-border/50 shadow-sm animate-in fade-in slide-in-from-left-4 duration-700">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div className="space-y-1">
            <CardTitle className="text-lg font-bold font-headline">Precision Throughput</CardTitle>
            <CardDescription>Actual units vs target baseline across multi-site nodes</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <AreaChart data={formattedData}>
              <defs>
                <linearGradient id="fillUnits" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="time" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 600}}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 600}}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area 
                type="monotone" 
                dataKey="unitsProduced" 
                stroke="hsl(var(--primary))" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#fillUnits)" 
                isAnimationActive={true}
                animationDuration={1500}
              />
              <Line 
                type="stepAfter" 
                dataKey="target" 
                stroke="hsl(var(--muted-foreground))" 
                strokeWidth={2} 
                strokeDasharray="4 4"
                dot={false}
                isAnimationActive={true}
              />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="border-border/50 shadow-sm animate-in fade-in slide-in-from-right-4 duration-700">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div className="space-y-1">
            <CardTitle className="text-lg font-bold font-headline">Quality Deviation Index</CardTitle>
            <CardDescription>Real-time hourly defect Mode sampling and variance</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <BarChart data={formattedData}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="time" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 600}}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 10, fontWeight: 600}}
                unit="%"
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar 
                dataKey="defectPercent" 
                fill="hsl(var(--destructive))" 
                opacity={0.8}
                radius={[2, 2, 0, 0]}
                barSize={20}
                isAnimationActive={true}
                animationDuration={1000}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
