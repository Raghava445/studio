"use client"

import { useState } from "react";
import { Sparkles, Loader2, AlertCircle, CheckCircle2, ArrowRight, BrainCircuit } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { detectAnomaly, AnomalyDetectionOutput } from "@/ai/flows/ai-anomaly-detection";
import { ProductionMetric } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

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
        context: "Enterprise FactoryIQ Analysis: Focus on NPI stage bottlenecks and cross-site throughput variance."
      });
      setResult(output);
      toast({
        title: "AI Analysis Complete",
        description: output.anomalyDetected ? "Potential operational risk identified." : "No anomalies detected in the current shift.",
      });
    } catch (error) {
      console.error("AI Analysis failed:", error);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "Encountered a neural network processing error.",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <Card className="border-primary/20 relative overflow-hidden h-full shadow-sm bg-primary/5">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <BrainCircuit className="size-24 text-primary" />
      </div>
      
      <CardHeader>
        <div className="flex items-center gap-2 mb-1">
          <Badge className="bg-primary text-white uppercase text-[9px] tracking-widest font-bold border-none">
            Nexgile AI
          </Badge>
        </div>
        <CardTitle className="text-xl font-bold font-headline flex items-center gap-2">
          <Sparkles className="size-5 text-primary" />
          Neural Risk Engine
        </CardTitle>
        <CardDescription>
          AI-powered predictive diagnostics across global manufacturing nodes.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {!result && !isAnalyzing && (
          <div className="py-8 text-center flex flex-col items-center justify-center space-y-4 border-2 border-dashed border-primary/20 rounded-xl bg-white/50">
            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
              <BrainCircuit className="size-6 text-primary" />
            </div>
            <div className="max-w-xs px-4">
              <p className="text-sm font-bold">Predictive Scan Pending</p>
              <p className="text-[11px] text-muted-foreground mt-1">
                The AI engine is ready to evaluate {productionData.length} data points against historical NPI baselines.
              </p>
            </div>
            <Button onClick={handleAnalyze} className="bg-primary hover:bg-primary/90 shadow-md font-bold px-8">
              Initiate Risk Scan
            </Button>
          </div>
        )}

        {isAnalyzing && (
          <div className="py-12 flex flex-col items-center justify-center space-y-4">
            <Loader2 className="size-10 text-primary animate-spin" />
            <div className="text-center">
              <p className="font-bold text-sm">Processing Neural Weights...</p>
              <p className="text-[11px] text-muted-foreground mt-1">Evaluating multi-site telemetry variance</p>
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
                <CheckCircle2 className="size-5 text-emerald-500 shrink-0 mt-0.5" />
              )}
              <div>
                <p className={cn(
                  "font-bold text-sm",
                  result.anomalyDetected ? "text-destructive" : "text-emerald-600"
                )}>
                  {result.anomalyDetected ? "Risk Detected" : "Operational Stability Confirmed"}
                </p>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed font-medium">
                  {result.description}
                </p>
              </div>
            </div>

            {result.anomalyDetected && (
              <>
                <div className="space-y-3">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Probable Root Causes</h4>
                  <ul className="space-y-2">
                    {result.potentialCauses.map((cause, idx) => (
                      <li key={idx} className="text-xs flex items-center gap-2 text-foreground font-semibold">
                        <div className="size-1.5 rounded-full bg-primary shrink-0" />
                        {cause}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Remediation Roadmap</h4>
                  <div className="grid gap-2">
                    {result.suggestedActions.map((action, idx) => (
                      <div key={idx} className="text-xs bg-white p-3 rounded-lg flex items-center justify-between border border-border shadow-sm hover:border-primary/50 transition-all group cursor-pointer" onClick={() => toast({ title: "Action Acknowledged", description: `Task created: ${action}` })}>
                        <span className="font-medium">{action}</span>
                        <ArrowRight className="size-3 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            <Button variant="outline" size="sm" onClick={() => setResult(null)} className="w-full border-border text-xs font-bold h-9">
              Dismiss Report
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
