export interface ProductionMetric {
  timestamp: string;
  unitsProduced: number;
  defectRate: number;
  oee: number;
  target: number;
  vibrationLevel: number;
  temperature: number;
}

export interface Program {
  id: string;
  name: string;
  health: 'Green' | 'Yellow' | 'Red';
  status: string;
  milestone: string;
  site: string;
  owner: string;
  progress: number;
  phase: 'R&D' | 'NPI' | 'Production';
}

export interface QualityEvent {
  id: string;
  type: 'NCR' | 'CAPA' | 'Audit';
  status: 'Open' | 'Closed' | 'In Review';
  description: string;
  severity: 'High' | 'Medium' | 'Low';
  date: string;
}

export interface SupplyItem {
  id: string;
  name: string;
  stock: number;
  status: 'Active' | 'EOL' | 'LTB';
  location: string;
  leadTime: string;
  category: 'Electronic' | 'Mechanical' | 'Assembly';
}

export interface RMAItem {
  id: string;
  product: string;
  customer: string;
  status: 'Triage' | 'Repair' | 'Testing' | 'Shipped';
  date: string;
  priority: 'High' | 'Normal';
}

export const generateProductionData = (points: number = 24): ProductionMetric[] => {
  const data: ProductionMetric[] = [];
  const now = new Date();
  
  for (let i = points - 1; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 3600000);
    const isAnomaly = i === 5 || i === 12;
    
    data.push({
      timestamp: time.toISOString(),
      unitsProduced: Math.floor(140 + Math.random() * 40 - (isAnomaly ? 60 : 0)),
      defectRate: parseFloat((Math.max(0, 0.0085 + Math.random() * 0.0125 + (isAnomaly ? 0.075 : 0))).toFixed(5)),
      oee: parseFloat((75.45 + Math.random() * 12.35 - (isAnomaly ? 18.42 : 0)).toFixed(3)),
      target: 160,
      vibrationLevel: parseFloat((0.15 + Math.random() * 0.05 + (isAnomaly ? 0.45 : 0)).toFixed(4)),
      temperature: parseFloat((22.4 + Math.random() * 1.5 + (isAnomaly ? 8.2 : 0)).toFixed(2)),
    });
  }
  return data;
};

export const PROGRAMS: Program[] = [
  { id: 'PRJ-2024-01', name: 'NextGen EV Control Unit', health: 'Green', status: 'NPI Phase', milestone: 'Design Freeze', site: 'Singapore', owner: 'Sarah Chen', progress: 85, phase: 'NPI' },
  { id: 'PRJ-2024-02', name: 'Industrial IoT Sensor V2', health: 'Yellow', status: 'R&D', milestone: 'Proto Build', site: 'Austin, TX', owner: 'James Wilson', progress: 45, phase: 'R&D' },
  { id: 'PRJ-2024-03', name: 'Precision Medical Pump', health: 'Red', status: 'Production', milestone: 'FQC Validation', site: 'Dublin, IE', owner: 'Elena Rossi', progress: 92, phase: 'Production' },
  { id: 'PRJ-2024-04', name: 'Aerospace Harness Array', health: 'Green', status: 'NPI Phase', milestone: 'PPAP Approval', site: 'Montreal, CA', owner: 'Mark Thompson', progress: 78, phase: 'NPI' },
];

export const QUALITY_EVENTS: QualityEvent[] = [
  { id: 'NCR-8821', type: 'NCR', status: 'Open', description: 'Component mismatch in Batch A2', severity: 'High', date: '2024-03-10' },
  { id: 'CAPA-4412', type: 'CAPA', status: 'In Review', description: 'Heater calibration variance', severity: 'Medium', date: '2024-03-08' },
  { id: 'AUD-009', type: 'Audit', status: 'Closed', description: 'ISO 9001 Annual Certification', severity: 'Low', date: '2024-02-28' },
];

export const SUPPLY_CHAIN: SupplyItem[] = [
  { id: 'IC-7742', name: 'Microprocessor 5nm', stock: 12500, status: 'Active', location: 'Wh-A1', leadTime: '12 weeks', category: 'Electronic' },
  { id: 'CAP-221', name: 'Tantalum Capacitor', stock: 4500, status: 'EOL', location: 'Wh-C4', leadTime: '24 weeks', category: 'Electronic' },
  { id: 'CON-991', name: 'Gold Connector Pins', stock: 850, status: 'LTB', location: 'Wh-B2', leadTime: 'N/A', category: 'Assembly' },
  { id: 'MCH-001', name: 'Aluminium Chassis V3', stock: 3200, status: 'Active', location: 'Wh-D1', leadTime: '6 weeks', category: 'Mechanical' },
];

export const LINE_STATUSES = [
  { id: 'Line A-01', status: 'Running', health: 94.25, cycleTime: '4.215s', units: 1240, color: 'success' },
  { id: 'Line B-02', status: 'Running', health: 98.82, cycleTime: '3.842s', units: 1450, color: 'success' },
  { id: 'Line C-03', status: 'Maintenance', health: 45.12, cycleTime: '0.000s', units: 420, color: 'warning' },
  { id: 'Line D-04', status: 'Stopped', health: 12.34, cycleTime: '0.000s', units: 890, color: 'destructive' },
];

export const RMA_REPAIRS: RMAItem[] = [
  { id: 'RMA-9901', product: 'EV Controller Core', customer: 'Tesla Motors', status: 'Triage', date: '2024-03-12', priority: 'High' },
  { id: 'RMA-9902', product: 'IoT Sensor Array', customer: 'Siemens AG', status: 'Repair', date: '2024-03-11', priority: 'Normal' },
  { id: 'RMA-9903', product: 'Medical Pump V2', customer: 'NHS Supply', status: 'Testing', date: '2024-03-10', priority: 'High' },
];
