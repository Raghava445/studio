export interface ProductionMetric {
  timestamp: string;
  unitsProduced: number;
  defectRate: number;
  oee: number;
  target: number;
  vibrationLevel: number;
  temperature: number;
}

export const generateProductionData = (points: number = 24): ProductionMetric[] => {
  const data: ProductionMetric[] = [];
  const now = new Date();
  
  for (let i = points - 1; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 3600000);
    // Add some noise and a few anomalies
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

export const LINE_STATUSES = [
  { id: 'Line A-01', status: 'Running', health: 94.25, cycleTime: '4.215s', units: 1240, color: 'success' },
  { id: 'Line B-02', status: 'Running', health: 98.82, cycleTime: '3.842s', units: 1450, color: 'success' },
  { id: 'Line C-03', status: 'Maintenance', health: 45.12, cycleTime: '0.000s', units: 420, color: 'warning' },
  { id: 'Line D-04', status: 'Stopped', health: 12.34, cycleTime: '0.000s', units: 890, color: 'destructive' },
];
