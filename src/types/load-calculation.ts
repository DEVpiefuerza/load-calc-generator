export interface GeneralLoad {
  squareFootage: number;
  smallApplianceCircuits: number;
  laundryCircuits: number;
}

export interface HVACLoad {
  name: string;
  count: number;
  vaPerItem: number;
  voltage?: number;
  isCustom?: boolean;
  id?: string;
}

export interface ApplianceSpec {
  name: string;
  description: string;
  defaultVA: number;
  defaultCount: number;
  hasVoltageOption?: boolean;
  defaultVoltage?: number;
}

export interface OtherLoad {
  name: string;
  count: number;
  vaPerItem: number;
  voltage?: number;
  isCustom?: boolean;
  id?: string;
}

export interface ProjectInfo {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  jobNumber: string;
  preparedBy: string;
  company: string;
  license: string;
  phone: string;
  email: string;
}

export interface EVSELoad {
  name: string;
  count: number;
  vaPerItem: number;
  voltage: number;
  isCustom?: boolean;
  id?: string;
}

export interface LoadCalculationData {
  projectInfo: ProjectInfo;
  generalLoad: GeneralLoad;
  heatingLoads: HVACLoad[];
  coolingLoads: HVACLoad[];
  otherLoads: OtherLoad[];
  evseLoads: EVSELoad[];
  proposedServiceAmperage: number;
}

export interface CalculationResult {
  generalLoadTotal: number;
  heatingLoadTotal: number;
  coolingLoadTotal: number;
  otherLoadTotal: number;
  evseLoadTotal: number;
  first8000VA: number;
  remainingLoad: number;
  hvacLoad: number;
  totalCalculatedLoad: number;
  calculatedAmperage: number;
  proposedServiceAmperage: number;
}

// Common heating options
export const COMMON_HEATING: ApplianceSpec[] = [
  { name: "Electric space heater", description: "1,500 W (12.5A at 120V)", defaultVA: 1500, defaultCount: 0, defaultVoltage: 120 },
  { name: "Heat pump / Furnace", description: "6,000 W (25A at 240V)", defaultVA: 6000, defaultCount: 0, defaultVoltage: 240 },
];

// Common cooling options
export const COMMON_COOLING: ApplianceSpec[] = [
  { name: "Central A/C", description: "5,000 W (20.8A at 240V)", defaultVA: 5000, defaultCount: 0, defaultVoltage: 240 },
  { name: "Mini Split", description: "3,000 W (12.5A at 240V)", defaultVA: 3000, defaultCount: 0, defaultVoltage: 240 },
];

// Common appliances with their specifications
export const COMMON_APPLIANCES: ApplianceSpec[] = [
  { name: "Bath / laundry fan", description: "50 W", defaultVA: 50, defaultCount: 0, defaultVoltage: 120 },
  { name: "Cooktop (Electric)", description: "8,000 W", defaultVA: 8000, defaultCount: 0, defaultVoltage: 240 },
  { name: "Cooktop (Gas)", description: "600 W", defaultVA: 600, defaultCount: 0, defaultVoltage: 120 },
  { name: "Deep freezer", description: "700 W", defaultVA: 700, defaultCount: 0, defaultVoltage: 120 },
  { name: "Dishwasher", description: "1,200 W", defaultVA: 1200, defaultCount: 0, defaultVoltage: 120 },
  { name: "Disposal", description: "600 W, < 0.75hp", defaultVA: 600, defaultCount: 0, defaultVoltage: 120 },
  { name: "Dryer", description: "5,000 W", defaultVA: 5000, defaultCount: 0, defaultVoltage: 240 },
  { name: "Electric water heater", description: "7,600 W", defaultVA: 7600, defaultCount: 0, hasVoltageOption: true, defaultVoltage: 240 },
  { name: "Garage door opener", description: "300 W, < 0.5hp", defaultVA: 300, defaultCount: 0, defaultVoltage: 120 },
  { name: "Microwave", description: "900 W", defaultVA: 900, defaultCount: 0, defaultVoltage: 120 },
  { name: "Pool heater", description: "11,000 W", defaultVA: 11000, defaultCount: 0, defaultVoltage: 240 },
  { name: "Pool pump", description: "1,800 W, < 2.5hp", defaultVA: 1800, defaultCount: 0, hasVoltageOption: true, defaultVoltage: 120 },
  { name: "Range / Oven (Electric)", description: "8,000 W", defaultVA: 8000, defaultCount: 0, defaultVoltage: 240 },
  { name: "Range / Oven (Gas)", description: "600 W", defaultVA: 600, defaultCount: 0, defaultVoltage: 120 },
  { name: "Range hood", description: "300 W", defaultVA: 300, defaultCount: 0, defaultVoltage: 120 },
  { name: "Refrigerator", description: "900 W", defaultVA: 900, defaultCount: 0, defaultVoltage: 120 },
  { name: "Refrigerator (additional)", description: "900 W", defaultVA: 900, defaultCount: 0, defaultVoltage: 120 },
  { name: "Sauna", description: "6,000 W", defaultVA: 6000, defaultCount: 0, defaultVoltage: 240 },
  { name: "Spa/hot tub", description: "7,000 W", defaultVA: 7000, defaultCount: 0, defaultVoltage: 240 },
  { name: "Sump pump", description: "200 W, ~ 1/4 hp", defaultVA: 200, defaultCount: 0, defaultVoltage: 120 },
  { name: "Wall oven (Electric)", description: "4,000 W", defaultVA: 4000, defaultCount: 0, defaultVoltage: 240 },
];

// Common EVSE (Electric Vehicle Service Equipment) options - calculated at 100% per NEC 625.42
export const COMMON_EVSE: ApplianceSpec[] = [
  { name: "EVSE Level 2 (25A)", description: "6,000 W (25A at 240V)", defaultVA: 6000, defaultCount: 0, defaultVoltage: 240 },
  { name: "EVSE Level 2 (32A)", description: "7,680 W (32A at 240V)", defaultVA: 7680, defaultCount: 0, defaultVoltage: 240 },
  { name: "EVSE Level 2 (40A)", description: "9,600 W (40A at 240V)", defaultVA: 9600, defaultCount: 0, defaultVoltage: 240 },
  { name: "EVSE Level 2 (48A)", description: "11,520 W (48A at 240V)", defaultVA: 11520, defaultCount: 0, defaultVoltage: 240 },
];
