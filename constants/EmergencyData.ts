export interface EmergencyAlert {
  id: string;
  title: string;
  description: string;
  level: 'high' | 'medium' | 'low';
  date: string;
}

export const EMERGENCY_ALERTS: EmergencyAlert[] = [
  {
    id: '1',
    title: 'Flash Flood Warning',
    description: 'Heavy rain expected in low-lying areas. Avoid huge water bodies.',
    level: 'high',
    date: '2025-12-10',
  },
  {
    id: '2',
    title: 'Strong Winds',
    description: 'Gusts up to 50mph expected today evening.',
    level: 'medium',
    date: '2025-12-10',
  },
  {
    id: '3',
    title: 'Heatwave Alert',
    description: 'Temperatures rising above 35°C. Stay hydrated.',
    level: 'low',
    date: '2025-12-11',
  },
];
