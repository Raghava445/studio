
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
  value: number;
  minStock: number;
  lastAudit: string;
}

export interface RMAItem {
  id: string;
  product: string;
  customer: string;
  status: 'Triage' | 'Repair' | 'Testing' | 'Shipped';
  date: string;
  priority: 'High' | 'Normal';
}

export const generateProductionData = (points: number = 48): ProductionMetric[] => {
  const data: ProductionMetric[] = [];
  const now = new Date();
  
  for (let i = points - 1; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 3600000);
    const isAnomaly = i === 5 || i === 12 || i === 28 || i === 42;
    
    data.push({
      timestamp: time.toISOString(),
      unitsProduced: Math.floor(142.4542 + Math.random() * 38.1256 - (isAnomaly ? 58.421 : 0)),
      defectRate: parseFloat((Math.max(0, 0.008421 + Math.random() * 0.011245 + (isAnomaly ? 0.06842 : 0))).toFixed(6)),
      oee: parseFloat((78.1254 + Math.random() * 11.4521 - (isAnomaly ? 19.2214 : 0)).toFixed(4)),
      target: 160.00,
      vibrationLevel: parseFloat((0.1421 + Math.random() * 0.0482 + (isAnomaly ? 0.4215 : 0)).toFixed(4)),
      temperature: parseFloat((22.421 + Math.random() * 1.452 + (isAnomaly ? 8.125 : 0)).toFixed(3)),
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
  { id: 'PRJ-24-007', name: 'Quantum Process Controller', health: 'Green', status: 'Production', milestone: 'Mass Production', site: 'Hsinchu, TW', owner: 'Lin Wei', progress: 100, phase: 'Production' },
  { id: 'PRJ-24-008', name: 'Satcom Transceiver G5', health: 'Red', status: 'NPI Phase', milestone: 'Qualification', site: 'Toulouse, FR', owner: 'Pierre Blanc', progress: 74, phase: 'NPI' },
  { id: 'PRJ-24-009', name: 'Edge AI Gateway Core', health: 'Green', status: 'R&D', milestone: 'Alpha Build', site: 'Tel Aviv, IL', owner: 'Noam Levi', progress: 28, phase: 'R&D' },
  { id: 'PRJ-24-010', name: 'Subsea Fiber Module', health: 'Green', status: 'NPI Phase', milestone: 'Pressure Test', site: 'Bergen, NO', owner: 'Erik Solbakken', progress: 52, phase: 'NPI' },
  { id: 'PRJ-24-011', name: 'Autonomous Tractor Brain', health: 'Yellow', status: 'Production', milestone: 'Field Trial', site: 'Des Moines, IA', owner: 'Bethany Miller', progress: 91, phase: 'Production' },
  { id: 'PRJ-24-012', name: 'Smart Grid Monitor', health: 'Green', status: 'NPI Phase', milestone: 'UAT', site: 'Chicago, IL', owner: 'Chris Evans', progress: 77, phase: 'NPI' },
];

export const QUALITY_EVENTS: QualityEvent[] = [
  { id: 'NCR-8821', type: 'NCR', status: 'Open', description: 'Critical component mismatch in SMT line', severity: 'High', date: '2024-03-12' },
  { id: 'CAPA-4412', type: 'CAPA', status: 'In Review', description: 'Thermal sensor calibration variance', severity: 'Medium', date: '2024-03-10' },
  { id: 'NCR-8845', type: 'NCR', status: 'Open', description: 'Surface finish oxidation detected', severity: 'High', date: '2024-03-11' },
  { id: 'AUD-009', type: 'Audit', status: 'Closed', description: 'ISO 13485 Annual Medical Audit', severity: 'Low', date: '2024-02-28' },
  { id: 'NCR-8856', type: 'NCR', status: 'Open', description: 'Solder joint voiding in CPU socket', severity: 'High', date: '2024-03-14' },
  { id: 'CAPA-4420', type: 'CAPA', status: 'Open', description: 'ESD protection circuit failure trend', severity: 'High', date: '2024-03-15' },
  { id: 'AUD-010', type: 'Audit', status: 'In Review', description: 'Environmental Sustainability Audit', severity: 'Medium', date: '2024-03-16' },
  { id: 'NCR-8901', type: 'NCR', status: 'Open', description: 'Material certificate missing for batch A2', severity: 'Medium', date: '2024-03-18' },
  { id: 'NCR-8902', type: 'NCR', status: 'Open', description: 'Visual defect on enclosure panel', severity: 'Low', date: '2024-03-19' },
  { id: 'CAPA-4433', type: 'CAPA', status: 'Open', description: 'Recurring pick-and-place nozzle clogs', severity: 'Medium', date: '2024-03-20' },
];

export const SUPPLY_CHAIN: SupplyItem[] = [
  { id: 'IC-7742', name: 'Microprocessor 5nm', stock: 12540, status: 'Active', location: 'Wh-A1', leadTime: '12 weeks', category: 'Electronic', value: 850000, minStock: 5000, lastAudit: '2024-01-15' },
  { id: 'CAP-221', name: 'Tantalum Capacitor', stock: 450, status: 'EOL', location: 'Wh-C4', leadTime: '24 weeks', category: 'Electronic', value: 12000, minStock: 1000, lastAudit: '2024-02-20' },
  { id: 'CON-991', name: 'Gold Connector Pins', stock: 850, status: 'LTB', location: 'Wh-B2', leadTime: '8 weeks', category: 'Assembly', value: 45000, minStock: 2000, lastAudit: '2024-03-01' },
  { id: 'MCH-001', name: 'Aluminium Chassis V4', stock: 3200, status: 'Active', location: 'Wh-D1', leadTime: '6 weeks', category: 'Mechanical', value: 240000, minStock: 1500, lastAudit: '2023-12-10' },
  { id: 'RES-104', name: 'Precision Resistor Pack', stock: 54000, status: 'Active', location: 'Wh-A2', leadTime: '4 weeks', category: 'Electronic', value: 54000, minStock: 20000, lastAudit: '2024-02-28' },
  { id: 'PCB-552', name: 'High-Density Interconnect', stock: 1200, status: 'Active', location: 'Wh-E1', leadTime: '5 weeks', category: 'Assembly', value: 180000, minStock: 800, lastAudit: '2024-01-22' },
  { id: 'BAT-112', name: 'Li-Ion Cell Module', stock: 8900, status: 'Active', location: 'Wh-F2', leadTime: '10 weeks', category: 'Electronic', value: 1200000, minStock: 2000, lastAudit: '2024-03-05' },
  { id: 'THM-009', name: 'Advanced Heat Sink', stock: 2100, status: 'Active', location: 'Wh-D3', leadTime: '3 weeks', category: 'Mechanical', value: 65000, minStock: 1000, lastAudit: '2024-02-14' },
  { id: 'SCR-330', name: 'Titanium Fastener Kit', stock: 15400, status: 'Active', location: 'Wh-D4', leadTime: '2 weeks', category: 'Mechanical', value: 32000, minStock: 5000, lastAudit: '2024-03-10' },
  { id: 'FAN-102', name: 'Industrial Cooling Fan', stock: 600, status: 'Active', location: 'Wh-D5', leadTime: '4 weeks', category: 'Mechanical', value: 28000, minStock: 400, lastAudit: '2024-02-05' },
  { id: 'OPT-441', name: 'Fiber Optic Transceiver', stock: 2400, status: 'Active', location: 'Wh-E3', leadTime: '7 weeks', category: 'Electronic', value: 540000, minStock: 1200, lastAudit: '2024-03-12' },
  { id: 'BRK-882', name: 'Steel Mounting Bracket', stock: 890, status: 'Active', location: 'Wh-D6', leadTime: '3 weeks', category: 'Mechanical', value: 14000, minStock: 1000, lastAudit: '2024-01-30' },
];

export const LINE_STATUSES = [
  { id: 'LINE-A-01', status: 'Running', health: 96.425, cycleTime: '4.182s', units: 1450, color: 'success' },
  { id: 'LINE-B-02', status: 'Running', health: 98.152, cycleTime: '3.751s', units: 1680, color: 'success' },
  { id: 'LINE-C-03', status: 'Maintenance', health: 48.224, cycleTime: '0.000s', units: 412, color: 'warning' },
  { id: 'LINE-D-04', status: 'Stopped', health: 8.451, cycleTime: '0.000s', units: 120, color: 'destructive' },
  { id: 'LINE-E-05', status: 'Running', health: 92.884, cycleTime: '5.122s', units: 890, color: 'success' },
  { id: 'LINE-F-06', status: 'Running', health: 95.124, cycleTime: '4.882s', units: 1102, color: 'success' },
  { id: 'LINE-G-07', status: 'Running', health: 99.421, cycleTime: '2.145s', units: 2451, color: 'success' },
  { id: 'LINE-H-08', status: 'Maintenance', health: 32.115, cycleTime: '0.000s', units: 52, color: 'warning' },
  { id: 'LINE-I-09', status: 'Running', health: 97.550, cycleTime: '3.901s', units: 1340, color: 'success' },
];

export const RMA_REPAIRS: RMAItem[] = [
  { id: 'RMA-9901', product: 'EV Controller Core', customer: 'Tesla Motors', status: 'Triage', date: '2024-03-14', priority: 'High' },
  { id: 'RMA-9902', product: 'IoT Sensor Array', customer: 'Siemens AG', status: 'Repair', date: '2024-03-13', priority: 'Normal' },
  { id: 'RMA-9903', product: 'Medical Pump V2', customer: 'NHS Supply', status: 'Testing', date: '2024-03-12', priority: 'High' },
  { id: 'RMA-9904', product: 'Aero Logic Board', customer: 'Boeing', status: 'Shipped', date: '2024-03-11', priority: 'Normal' },
  { id: 'RMA-9905', product: 'Solar Inverter Module', customer: 'Enphase', status: 'Triage', date: '2024-03-15', priority: 'Normal' },
  { id: 'RMA-9906', product: 'Compute Node X1', customer: 'Amazon AWS', status: 'Repair', date: '2024-03-16', priority: 'High' },
  { id: 'RMA-9907', product: 'Vision Sensor Hub', customer: 'Nvidia', status: 'Testing', date: '2024-03-17', priority: 'Normal' },
  { id: 'RMA-9908', product: 'Industrial Robot Arm', customer: 'Fanuc', status: 'Triage', date: '2024-03-19', priority: 'High' },
  { id: 'RMA-9909', product: 'Edge Gateway 2.0', customer: 'Google Cloud', status: 'Repair', date: '2024-03-20', priority: 'Normal' },
  { id: 'RMA-9910', product: 'Satellite Transceiver', customer: 'SpaceX', status: 'Testing', date: '2024-03-21', priority: 'High' },
];
