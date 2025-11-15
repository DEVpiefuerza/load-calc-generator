import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CalculationResult } from "@/types/load-calculation";

interface LiveCalculationPanelProps {
  result: CalculationResult;
  onProposedServiceChange: (value: number) => void;
}

export function LiveCalculationPanel({ result, onProposedServiceChange }: LiveCalculationPanelProps) {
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
            <Label htmlFor="proposedService" className="text-sm">
              Existing or proposed service size
            </Label>
            <p className="text-xs text-muted-foreground mb-2">Leave blank if not needed</p>
            <Input
              id="proposedService"
              type="number"
              value={result.proposedServiceAmperage || ""}
              onChange={(e) => onProposedServiceChange(parseInt(e.target.value) || 0)}
              className="w-24"
              placeholder="A"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
