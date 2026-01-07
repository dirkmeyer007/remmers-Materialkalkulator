
export interface Material {
  artNo: string;
  name: string;
  packagingSize: number;
  unit: string;
  consumptionPerSqm: number;
  perMmThickness?: boolean;
}

export interface CalculationResult {
  material: Material;
  totalNeeded: number;
  packagesNeeded: number;
}

export interface ConstructionSystem {
  id: string;
  name: string;
  description: string;
  materials: Material[];
}
