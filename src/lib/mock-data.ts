
export interface ProductionMetric {
  timestamp: string;
  unitsProduced: number;
  defectRate: number;
  oee: number;
  target: number;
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
      defectRate: Math.max(0, 0.01 + Math.random() * 0.02 + (isAnomaly ? 0.08 : 0)),
      oee: Math.floor(75 + Math.random() * 15 - (isAnomaly ? 20 : 0)),
      target: 160,
    });
  }
  return data;
};

export const LINE_STATUSES = [
  { id: 'Line A', status: 'Running', health: 94, cycleTime: '4.2s', units: 1240 },
  { id: 'Line B', status: 'Running', health: 98, cycleTime: '3.8s', units: 1450 },
  { id: 'Line C', status: 'Maintenance', health: 45, cycleTime: '0.0s', units: 420 },
  { id: 'Line D', status: 'Stopped', health: 12, cycleTime: '0.0s', units: 890 },
];
