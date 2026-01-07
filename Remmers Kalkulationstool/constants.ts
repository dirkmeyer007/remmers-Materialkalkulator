
import { ConstructionSystem } from './types';

export const SAFETY_FACTOR = 1.05; // 5% extra

export const SYSTEMS: ConstructionSystem[] = [
  {
    id: 'mb2k',
    name: 'MB 2K (Außenabdichtung)',
    description: 'Außenabdichtung für Keller, Sockel, Bodentiefe Fenster und Details (2-komponentig)',
    materials: [
      { artNo: '300805', name: 'KIESOL MB', packagingSize: 5, unit: 'LTR', consumptionPerSqm: 0.2, perMmThickness: false },
      { artNo: '042625', name: 'WP DS LEVELL', packagingSize: 25, unit: 'KG', consumptionPerSqm: 1.7, perMmThickness: true },
      { artNo: '301425', name: 'MB 2K', packagingSize: 25, unit: 'KG', consumptionPerSqm: 1.1, perMmThickness: true },
      { artNo: '507101', name: 'TAPE VF 120 (10 m)', packagingSize: 10, unit: 'MTR', consumptionPerSqm: 1, perMmThickness: false }
    ]
  },
  {
    id: 'mb1k',
    name: 'MB 1K rapid (Außenabdichtung)',
    description: 'Effiziente und hochflexible Bauwerksabdichtung ohne vorheriges Anmischen',
    materials: [
      { artNo: '300805', name: 'KIESOL MB', packagingSize: 5, unit: 'LTR', consumptionPerSqm: 0.2, perMmThickness: false },
      { artNo: '042625', name: 'WP DS LEVELL', packagingSize: 25, unit: 'KG', consumptionPerSqm: 1.7, perMmThickness: true },
      { artNo: '085125', name: 'MB 1K RAPID', packagingSize: 25, unit: 'KG', consumptionPerSqm: 1.3, perMmThickness: false }
    ]
  },
  {
    id: 'basic',
    name: 'Basic-System (Kellerinnenabdichtung)',
    description: 'Innenabdichtungen – bewährtes und dauerhaftes System',
    materials: [
      { artNo: '181010', name: 'KIESOL', packagingSize: 10, unit: 'KG', consumptionPerSqm: 0.2, perMmThickness: false },
      { artNo: '042825', name: 'WP TOP [basic]', packagingSize: 25, unit: 'KG', consumptionPerSqm: 1.6, perMmThickness: true }
    ]
  },
  {
    id: 'flex',
    name: 'Flex-System (Kellerinnenabdichtung)',
    description: 'Flexibele abdichtung und sicher vor Radon',
    materials: [
      { artNo: '181010', name: 'KIESOL', packagingSize: 10, unit: 'KG', consumptionPerSqm: 0.2, perMmThickness: false },
      { artNo: '043025', name: 'WP SULFATEX', packagingSize: 25, unit: 'KG', consumptionPerSqm: 1.3, perMmThickness: true },
      { artNo: '042625', name: 'WP DS LEVELL', packagingSize: 25, unit: 'KG', consumptionPerSqm: 1.7, perMmThickness: true },
      { artNo: '301425', name: 'MB 2K', packagingSize: 10, unit: 'KG', consumptionPerSqm: 1.1, perMmThickness: true },
      { artNo: '105020', name: 'SP TOP SL', packagingSize: 30, unit: 'KG', consumptionPerSqm: 0.56, perMmThickness: true }
    ]
  },
  {
    id: 'funcosil',
    name: 'Funcosil FC (Schlagregenschutz)',
    description: 'Hydrophobierende Imprägnierung in Cremeform auf Silanbasis',
    materials: [
      { artNo: '070713', name: 'FACADE CREAM 25 [basic]', packagingSize: 12.5, unit: 'LTR', consumptionPerSqm: 0.2, perMmThickness: false }
    ]
  },
  {
    id: 'antigraffiti',
    name: 'Antigraffiti-Schutz',
    description: 'Semipermanente Graffiti-Schutz Imprägnierung',
    materials: [
      { artNo: '068505', name: 'GRAFFITI-PROTECT', packagingSize: 5, unit: 'LTR', consumptionPerSqm: 0.2, perMmThickness: false }
    ]
  },
  {
    id: 'wpflow',
    name: 'WP Flow (Bodenabdichtung)',
    description: 'Abdichtung und Egalisierung von Bodenflächen',
    materials: [
      { artNo: '181010', name: 'KIESOL', packagingSize: 10, unit: 'KG', consumptionPerSqm: 0.2, perMmThickness: false },
      { artNo: '042925', name: 'WP SULFATEX RAPID', packagingSize: 25, unit: 'KG', consumptionPerSqm: 1.6, perMmThickness: true },
      { artNo: '072505', name: 'PRIMER HYDRO HF', packagingSize: 5, unit: 'LTR', consumptionPerSqm: 0.15, perMmThickness: false },
      { artNo: '043125', name: 'WP FLOW', packagingSize: 25, unit: 'KG', consumptionPerSqm: 1.7, perMmThickness: true }
    ]
  }
];
