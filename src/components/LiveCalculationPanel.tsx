import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CalculationResult } from "@/types/load-calculation";
import { AlertCircle, CheckCircle2, TrendingDown } from "lucide-react";

const SERVICE_SIZES = [100, 125, 150, 175, 200, 225, 320, 400];

interface LiveCalculationPanelProps {
  result: CalculationResult;
  onProposedServiceChange: (value: number) => void;
}

export function LiveCalculationPanel({ result, onProposedServiceChange }: LiveCalculationPanelProps) {
  const getRecommendation = () => {
    if (!result.proposedServiceAmperage || result.proposedServiceAmperage === 0) {
      return null;
    }

    if (result.calculatedAmperage > result.proposedServiceAmperage) {
      return {
        type: 'upgrade',
        message: `Main Panel Upgrade (MPU) required - Calculated load (${result.calculatedAmperage}A) exceeds service size (${result.proposedServiceAmperage}A)`,
        icon: AlertCircle,
        variant: 'destructive' as const,
      };
    } else {
      const margin = result.proposedServiceAmperage - result.calculatedAmperage;
      const percentage = ((margin / result.proposedServiceAmperage) * 100).toFixed(1);
      return {
        type: 'derate',
        message: `Derate allowed - Service size (${result.proposedServiceAmperage}A) exceeds calculated load (${result.calculatedAmperage}A) by ${margin}A (${percentage}%)`,
        icon: result.calculatedAmperage === result.proposedServiceAmperage ? CheckCircle2 : TrendingDown,
        variant: 'default' as const,
      };
    }
  };

  const recommendation = getRecommendation();

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle>Final Calculation</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">First</span>
              <Input
                type="number"
                value={8000}
                readOnly
                className="w-20 h-8 text-sm"
              />
              <span className="text-sm text-muted-foreground">VA at</span>
              <Input
                type="number"
                value={100}
                readOnly
                className="w-16 h-8 text-sm"
              />
              <span className="text-sm text-muted-foreground">%</span>
            </div>
            <span className="font-medium">{result.first8000VA.toLocaleString()} VA</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Remaining load at</span>
              <Input
                type="number"
                value={40}
                readOnly
                className="w-16 h-8 text-sm"
              />
              <span className="text-sm text-muted-foreground">%</span>
            </div>
            <span className="font-medium">{result.remainingLoad.toLocaleString()} VA</span>
          </div>

          <div className="flex items-center justify-between border-t pt-3">
            <div>
              <p className="text-sm font-medium">HVAC load</p>
              <p className="text-xs text-muted-foreground">Calculated according to 220.82(C)</p>
            </div>
            <span className="font-medium">{result.hvacLoad.toLocaleString()} VA</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">EV charging multiplier</span>
              <Input
                type="number"
                value={100}
                readOnly
                className="w-16 h-8 text-sm"
              />
              <span className="text-sm text-muted-foreground">%</span>
            </div>
            <span className="font-medium">0 VA</span>
          </div>

          <div className="flex items-center justify-between border-t pt-3 font-semibold">
            <span>Total calculated load</span>
            <span>{result.totalCalculatedLoad.toLocaleString()} VA</span>
          </div>

          <div className="flex items-center justify-between border-t pt-3">
            <span className="text-sm font-medium">Calculated amperage (load / 240V)</span>
            <span className="font-semibold text-lg">{result.calculatedAmperage} A</span>
          </div>

          <div className="border-t pt-3">
            <Label htmlFor="proposedService" className="text-sm font-medium">
              Existing or proposed service size
            </Label>
            <p className="text-xs text-muted-foreground mb-2">Main breaker amperage</p>
            <select
              id="proposedService"
              value={result.proposedServiceAmperage || ""}
              onChange={(e) => onProposedServiceChange(parseInt(e.target.value) || 0)}
              className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">Select size...</option>
              {SERVICE_SIZES.map(size => (
                <option key={size} value={size}>{size} A</option>
              ))}
            </select>
          </div>

          {recommendation && (
            <Alert variant={recommendation.variant} className="mt-4">
              <recommendation.icon className="h-4 w-4" />
              <AlertDescription className="text-sm">
                {recommendation.message}
              </AlertDescription>
            </Alert>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
