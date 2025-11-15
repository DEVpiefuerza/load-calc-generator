export interface GeneralLoad {
  squareFootage: number;
  smallApplianceCircuits: number;
  laundryCircuits: number;
}

export interface HeatingLoad {
  heatingVA: number;
}

export interface CoolingLoad {
  acUnits: number;
  vaPerUnit: number;
}

export interface ApplianceSpec {
  name: string;
  description: string;
  defaultVA: number;
  defaultCount: number;
}

export interface OtherLoad {
  name: string;
  count: number;
  vaPerItem: number;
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

export interface LoadCalculationData {
  projectInfo: ProjectInfo;
  generalLoad: GeneralLoad;
  heatingLoad: HeatingLoad;
  coolingLoad: CoolingLoad;
  otherLoads: OtherLoad[];
  proposedServiceAmperage: number;
}

export interface CalculationResult {
  generalLoadTotal: number;
  heatingLoadTotal: number;
  coolingLoadTotal: number;
  otherLoadTotal: number;
  first8000VA: number;
  remainingLoad: number;
  hvacLoad: number;
  totalCalculatedLoad: number;
  calculatedAmperage: number;
  proposedServiceAmperage: number;
}

// Common appliances with their specifications
export const COMMON_APPLIANCES: ApplianceSpec[] = [
  { name: "Bath / laundry fan", description: "50 W (0.4A at 120V)", defaultVA: 50, defaultCount: 0 },
  { name: "Cooktop (Electric)", description: "8,000 W (33.3A at 240V)", defaultVA: 8000, defaultCount: 0 },
  { name: "Cooktop (Gas)", description: "600 W (5A at 120V)", defaultVA: 600, defaultCount: 0 },
  { name: "Dishwasher", description: "1,200 W (10A at 120V)", defaultVA: 1200, defaultCount: 0 },
  { name: "Disposal", description: "600 W (5A at 120V), < 0.75hp", defaultVA: 600, defaultCount: 0 },
  { name: "Dryer", description: "5,000 W (20.8A at 240V)", defaultVA: 5000, defaultCount: 0 },
  { name: "Garage door opener", description: "300 W (2.5A at 120V), < 0.5hp", defaultVA: 300, defaultCount: 0 },
  { name: "Microwave", description: "900 W (7.5A at 120V)", defaultVA: 900, defaultCount: 0 },
  { name: "Pool pump", description: "1,800 W (15A at 120V), < 2.5hp", defaultVA: 1800, defaultCount: 0 },
  { name: "Range / Oven (Electric)", description: "8,000 W (33.3A at 240V)", defaultVA: 8000, defaultCount: 0 },
  { name: "Range / Oven (Gas)", description: "600 W (5A at 120V)", defaultVA: 600, defaultCount: 0 },
  { name: "Range hood", description: "300 W (2.5A at 120V)", defaultVA: 300, defaultCount: 0 },
  { name: "Refrigerator", description: "900 W (7.5A at 120V)", defaultVA: 900, defaultCount: 0 },
  { name: "Spa/hot tub", description: "7,000 W (29.2A at 240V)", defaultVA: 7000, defaultCount: 0 },
  { name: "Sump pump", description: "200 W (1.7A at 120V) ~ 1/4 hp", defaultVA: 200, defaultCount: 0 },
  { name: "Wall oven (Electric)", description: "4,000 W (16.7A at 240V)", defaultVA: 4000, defaultCount: 0 },
];
