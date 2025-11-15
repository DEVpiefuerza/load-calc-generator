import { useState } from "react";
import { LoadCalculationForm } from "@/components/LoadCalculationForm";
import { LoadCalculationResults } from "@/components/LoadCalculationResults";
import { LoadCalculationData, CalculationResult } from "@/types/load-calculation";
import { calculateNECLoad } from "@/lib/nec-calculations";
import { Calculator } from "lucide-react";

const Index = () => {
  const [calculationData, setCalculationData] = useState<LoadCalculationData | null>(null);
  const [calculationResult, setCalculationResult] = useState<CalculationResult | null>(null);

  const handleCalculate = (data: LoadCalculationData) => {
    const result = calculateNECLoad(data);
    setCalculationData(data);
    setCalculationResult(result);
  };

  const handleBack = () => {
    setCalculationData(null);
    setCalculationResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <header className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-4">
            <Calculator className="h-8 w-8" />
          </div>
          <h1 className="text-4xl font-bold mb-2 text-foreground">
            NEC Load Calculator
          </h1>
          <p className="text-muted-foreground text-lg">
            Professional load calculations following NEC Article 220 Part III & IV
          </p>
        </header>

        {!calculationResult ? (
          <LoadCalculationForm onSubmit={handleCalculate} />
        ) : (
          <LoadCalculationResults
            data={calculationData!}
            result={calculationResult}
            onBack={handleBack}
          />
        )}

        <footer className="mt-12 text-center text-sm text-muted-foreground">
          <p>Calculations based on NEC Article 220.82 & 220.83</p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
