
"use client"

import { useState } from "react";
import { Sparkles, Loader2, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { detectAnomaly, AnomalyDetectionOutput } from "@/ai/flows/ai-anomaly-detection";
import { ProductionMetric } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface AnomalyDetectorProps {
  productionData: ProductionMetric[];
}

export function AnomalyDetector({ productionData }: AnomalyDetectorProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnomalyDetectionOutput | null>(null);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const output = await detectAnomaly({
        productionData: JSON.stringify(productionData),
        context: "Analysis of major production line output over the last 24 hours focusing on defect rate spikes."
      });
      setResult(output);
    } catch (error) {
      console.error("AI Analysis failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <Card className="glass-card border-primary/20 relative overflow-hidden h-full">
      <div className="absolute top-0 right-0 p-4 opacity-5">
        <Sparkles className="size-24 text-primary" />
      </div>
      
      <CardHeader>
        <div className="flex items-center gap-2 mb-1">
          <Badge variant="outline" className="border-primary/50 text-primary bg-primary/5 uppercase text-[10px] tracking-widest font-bold">
            GenAI Tool
          </Badge>
        </div>
        <CardTitle className="text-xl font-bold font-headline flex items-center gap-2">
          <Sparkles className="size-5 text-primary" />
          Pulse AI Inspector
        </CardTitle>
        <CardDescription>
          Identify hidden patterns and potential failures using predictive analysis.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {!result && !isAnalyzing && (
          <div className="py-8 text-center flex flex-col items-center justify-center space-y-4 border-2 border-dashed border-border/50 rounded-xl bg-secondary/10">
            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Sparkles className="size-6 text-primary" />
            </div>
            <div className="max-w-xs">
              <p className="text-sm font-medium">Ready to scan production data</p>
              <p className="text-xs text-muted-foreground mt-1">
                The AI will analyze {productionData.length} data points for deviations in throughput and quality.
              </p>
            </div>
            <Button onClick={handleAnalyze} className="bg-primary hover:bg-primary/90 primary-glow transition-all">
              Run Anomaly Scan
            </Button>
          </div>
        )}

        {isAnalyzing && (
          <div className="py-12 flex flex-col items-center justify-center space-y-4 animate-pulse-subtle">
            <Loader2 className="size-10 text-primary animate-spin" />
            <div className="text-center">
              <p className="font-medium">Pulse AI is analyzing...</p>
              <p className="text-xs text-muted-foreground mt-1">Cross-referencing metrics with historical baselines</p>
            </div>
          </div>
        )}

        {result && !isAnalyzing && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className={cn(
              "p-4 rounded-xl flex gap-3",
              result.anomalyDetected ? "bg-destructive/10 border border-destructive/20" : "bg-emerald-500/10 border border-emerald-500/20"
            )}>
              {result.anomalyDetected ? (
                <AlertCircle className="size-5 text-destructive shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="size-5 text-emerald-400 shrink-0 mt-0.5" />
              )}
              <div>
                <p className={cn(
                  "font-semibold text-sm",
                  result.anomalyDetected ? "text-destructive" : "text-emerald-400"
                )}>
                  {result.anomalyDetected ? "Anomalies Detected" : "Operations Healthy"}
                </p>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  {result.description}
                </p>
              </div>
            </div>

            {result.anomalyDetected && (
              <>
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Potential Causes</h4>
                  <ul className="space-y-2">
                    {result.potentialCauses.map((cause, idx) => (
                      <li key={idx} className="text-xs flex items-center gap-2 text-foreground/80">
                        <div className="size-1 rounded-full bg-primary shrink-0" />
                        {cause}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Recommended Actions</h4>
                  <div className="grid gap-2">
                    {result.suggestedActions.map((action, idx) => (
                      <div key={idx} className="text-xs bg-secondary/30 p-2.5 rounded-lg flex items-center justify-between border border-border/50 hover:border-primary/50 transition-colors group cursor-default">
                        <span>{action}</span>
                        <ArrowRight className="size-3 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            <Button variant="outline" size="sm" onClick={() => setResult(null)} className="w-full border-border/50 text-xs mt-2">
              Dismiss Report
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
