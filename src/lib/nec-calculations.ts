import { LoadCalculationData, CalculationResult } from "@/types/load-calculation";

// NEC Article 220 Part III & Part IV (220.82, 220.83) calculations
export function calculateNECLoad(data: LoadCalculationData): CalculationResult {
  // General Load Calculation
  const generalLoadTotal = 
    data.generalLoad.squareFootage * 3 + 
    data.generalLoad.smallApplianceCircuits * 1500 +
    data.generalLoad.laundryCircuits * 1500;

  // Heating Load
  const heatingLoadTotal = data.heatingLoads.reduce(
    (sum, load) => sum + (load.count * load.vaPerItem), 
    0
  );

  // Cooling Load
  const coolingLoadTotal = data.coolingLoads.reduce(
    (sum, load) => sum + (load.count * load.vaPerItem), 
    0
  );

  // Other Loads
  const otherLoadTotal = data.otherLoads.reduce(
    (sum, load) => sum + (load.count * load.vaPerItem), 
    0
  );

  // EVSE Loads - calculated at 100% per NEC 625.42
  const evseLoadTotal = data.evseLoads.reduce(
    (sum, load) => sum + (load.count * load.vaPerItem), 
    0
  );

  // NEC 220.82 Standard Calculation for Dwelling Unit
  const totalGeneralAndOther = generalLoadTotal + otherLoadTotal;
  
  // First 8,000 VA at 100%
  const first8000VA = Math.min(totalGeneralAndOther, 8000);
  
  // Remaining load at 40%
  const remainingLoad = totalGeneralAndOther > 8000 
    ? (totalGeneralAndOther - 8000) * 0.40 
    : 0;

  // HVAC load (use larger of heating or cooling)
  const hvacLoad = Math.max(heatingLoadTotal, coolingLoadTotal);

  // Total calculated load (EVSE at 100%, not derated)
  const totalCalculatedLoad = first8000VA + remainingLoad + hvacLoad + evseLoadTotal;

  // Calculated amperage at 240V
  const calculatedAmperage = Math.ceil(totalCalculatedLoad / 240);

  return {
    generalLoadTotal,
    heatingLoadTotal,
    coolingLoadTotal,
    otherLoadTotal,
    evseLoadTotal,
    first8000VA,
    remainingLoad: Math.round(remainingLoad),
    hvacLoad,
    totalCalculatedLoad: Math.round(totalCalculatedLoad),
    calculatedAmperage,
    proposedServiceAmperage: data.proposedServiceAmperage,
  };
}

