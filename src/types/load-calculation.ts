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
