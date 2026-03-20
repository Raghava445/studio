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
      unitsProduced: Math.floor(142.45 + Math.random() * 38.12 - (isAnomaly ? 58.4 : 0)),
      defectRate: parseFloat((Math.max(0, 0.00842 + Math.random() * 0.0112 + (isAnomaly ? 0.068 : 0))).toFixed(6)),
      oee: parseFloat((78.125 + Math.random() * 11.45 - (isAnomaly ? 19.22 : 0)).toFixed(4)),
      target: 160.00,
      vibrationLevel: parseFloat((0.142 + Math.random() * 0.048 + (isAnomaly ? 0.421 : 0)).toFixed(4)),
      temperature: parseFloat((22.42 + Math.random() * 1.45 + (isAnomaly ? 8.12 : 0)).toFixed(3)),
    });
  }
  return data;
};

export const PROGRAMS: Program[] = [
  { id: 'PRJ-24-001', name: 'NextGen EV Control Unit', health: 'Green', status: 'NPI Phase', milestone: 'Design Freeze', site: 'Singapore', owner: 'Sarah Chen', progress: 88, phase: 'NPI' },
  { id: 'PRJ-24-002', name: 'Industrial IoT Sensor V2', health: 'Yellow', status: 'R&D', milestone: 'Proto Build', site: 'Austin, TX', owner: 'James Wilson', progress: 42, phase: 'R&D' },
  { id: 'PRJ-24-003', name: 'Precision Medical Pump', health: 'Red', status: 'Production', milestone: 'FQC Validation', site: 'Dublin, IE', owner: 'Elena Rossi', progress: 94, phase: 'Production' },
  { id: 'PRJ-24-004', name: 'Aerospace Harness Array', health: 'Green', status: 'NPI Phase', milestone: 'PPAP Approval', site: 'Montreal, CA', owner: 'Mark Thompson', progress: 81, phase: 'NPI' },
  { id: 'PRJ-24-005', name: 'Neural Link Module B', health: 'Green', status: 'R&D', milestone: 'Concept Review', site: 'San Jose, CA', owner: 'David Park', progress: 15, phase: 'R&D' },
  { id: 'PRJ-24-006', name: 'Automated Logistics Drone', health: 'Yellow', status: 'NPI Phase', milestone: 'Flight Test', site: 'Munich, DE', owner: 'Hans Meyer', progress: 65, phase: 'NPI' },
];

export const QUALITY_EVENTS: QualityEvent[] = [
  { id: 'NCR-8821', type: 'NCR', status: 'Open', description: 'Critical component mismatch in SMT line', severity: 'High', date: '2024-03-12' },
  { id: 'CAPA-4412', type: 'CAPA', status: 'In Review', description: 'Thermal sensor calibration variance', severity: 'Medium', date: '2024-03-10' },
  { id: 'NCR-8845', type: 'NCR', status: 'Open', description: 'Surface finish oxidation detected', severity: 'High', date: '2024-03-11' },
  { id: 'AUD-009', type: 'Audit', status: 'Closed', description: 'ISO 13485 Annual Medical Audit', severity: 'Low', date: '2024-02-28' },
];

export const SUPPLY_CHAIN: SupplyItem[] = [
  { id: 'IC-7742', name: 'Microprocessor 5nm', stock: 12540, status: 'Active', location: 'Wh-A1', leadTime: '12 weeks', category: 'Electronic' },
  { id: 'CAP-221', name: 'Tantalum Capacitor', stock: 450, status: 'EOL', location: 'Wh-C4', leadTime: '24 weeks', category: 'Electronic' },
  { id: 'CON-991', name: 'Gold Connector Pins', stock: 850, status: 'LTB', location: 'Wh-B2', leadTime: '8 weeks', category: 'Assembly' },
  { id: 'MCH-001', name: 'Aluminium Chassis V4', stock: 3200, status: 'Active', location: 'Wh-D1', leadTime: '6 weeks', category: 'Mechanical' },
  { id: 'RES-104', name: 'Precision Resistor Pack', stock: 54000, status: 'Active', location: 'Wh-A2', leadTime: '4 weeks', category: 'Electronic' },
];

export const LINE_STATUSES = [
  { id: 'LINE-A-01', status: 'Running', health: 96.42, cycleTime: '4.18s', units: 1450, color: 'success' },
  { id: 'LINE-B-02', status: 'Running', health: 98.15, cycleTime: '3.75s', units: 1680, color: 'success' },
  { id: 'LINE-C-03', status: 'Maintenance', health: 48.22, cycleTime: '0.00s', units: 412, color: 'warning' },
  { id: 'LINE-D-04', status: 'Stopped', health: 8.45, cycleTime: '0.00s', units: 120, color: 'destructive' },
  { id: 'LINE-E-05', status: 'Running', health: 92.88, cycleTime: '5.12s', units: 890, color: 'success' },
];

export const RMA_REPAIRS: RMAItem[] = [
  { id: 'RMA-9901', product: 'EV Controller Core', customer: 'Tesla Motors', status: 'Triage', date: '2024-03-14', priority: 'High' },
  { id: 'RMA-9902', product: 'IoT Sensor Array', customer: 'Siemens AG', status: 'Repair', date: '2024-03-13', priority: 'Normal' },
  { id: 'RMA-9903', product: 'Medical Pump V2', customer: 'NHS Supply', status: 'Testing', date: '2024-03-12', priority: 'High' },
  { id: 'RMA-9904', product: 'Aero Logic Board', customer: 'Boeing', status: 'Shipped', date: '2024-03-11', priority: 'Normal' },
];
