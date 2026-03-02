import { DistrictMetric, Escalation, HealthWorker, PatientRecord } from './types';

export const BLOCKS = ['Block A', 'Block B', 'Block C', 'Block D'];

export const MOCK_WORKERS: HealthWorker[] = [
  { id: 'W1', name: 'Sita Devi', role: 'ASHA', block: 'Block A', village: 'Village 1', lastSync: '2024-03-01T10:00:00Z', deviceStatus: 'Online', deviceHealth: 92, maintenanceDue: '2024-06-01' },
  { id: 'W2', name: 'Anjali Singh', role: 'ANM', block: 'Block A', village: 'Sub-center 1', lastSync: '2024-02-28T18:30:00Z', deviceStatus: 'Offline', deviceHealth: 45, maintenanceDue: '2024-03-15' },
  { id: 'W3', name: 'Dr. Rajesh Kumar', role: 'MO', block: 'Block A', lastSync: '2024-03-01T09:15:00Z', deviceStatus: 'Online', deviceHealth: 98, maintenanceDue: '2024-09-01' },
];

export const MOCK_PATIENTS: PatientRecord[] = [
  { id: 'P1', name: 'Meena Kumari', age: 24, gender: 'F', village: 'Village 1', category: 'ANC', riskLevel: 'High', lastVisit: '2024-02-25', status: 'Referred', gpsVerified: true, latitude: 25.321, longitude: 82.987, paperRecordId: 'ANC-2024-V1-001' },
  { id: 'P2', name: 'Rahul', age: 3, gender: 'M', village: 'Village 2', category: 'Child', riskLevel: 'Medium', lastVisit: '2024-02-20', status: 'Active', gpsVerified: true, latitude: 25.325, longitude: 82.990, paperRecordId: 'CH-2024-V2-042' },
  { id: 'P3', name: 'Savitri Bai', age: 62, gender: 'F', village: 'Village 1', category: 'NCD', riskLevel: 'Low', lastVisit: '2024-02-28', status: 'Active', gpsVerified: false, paperRecordId: 'NCD-2024-V1-012' },
];

export const MOCK_ESCALATIONS: Escalation[] = [
  {
    id: 'E1',
    patientId: 'P1',
    patientName: 'Meena Kumari',
    type: 'HRP',
    triggeredAt: '2024-02-25T14:00:00Z',
    triggeredBy: 'W1',
    currentLevel: 'CHC',
    status: 'Pending',
    notes: 'Severe anemia (Hb < 7g/dL). Referred to CHC for blood transfusion.'
  }
];

export const MOCK_METRICS: DistrictMetric[] = [
  { block: 'Block A', ancRegistration: 85, immunizationRate: 92, referralClosureRate: 78, activeEscalations: 12 },
  { block: 'Block B', ancRegistration: 72, immunizationRate: 88, referralClosureRate: 65, activeEscalations: 24 },
  { block: 'Block C', ancRegistration: 91, immunizationRate: 95, referralClosureRate: 82, activeEscalations: 5 },
  { block: 'Block D', ancRegistration: 64, immunizationRate: 76, referralClosureRate: 54, activeEscalations: 31 },
];
