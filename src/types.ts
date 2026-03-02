export type HealthWorkerRole = 'ASHA' | 'ANM' | 'MO' | 'DistrictAdmin';

export interface HealthWorker {
  id: string;
  name: string;
  role: HealthWorkerRole;
  block: string;
  village?: string;
  lastSync: string;
  deviceStatus: 'Online' | 'Offline' | 'Syncing';
  deviceHealth?: number; // 0-100
  maintenanceDue?: string;
}

export interface PatientRecord {
  id: string;
  name: string;
  age: number;
  gender: 'M' | 'F' | 'O';
  village: string;
  category: 'ANC' | 'Child' | 'General' | 'NCD';
  riskLevel: 'Low' | 'Medium' | 'High';
  lastVisit: string;
  status: 'Active' | 'Referred' | 'Closed';
  gpsVerified?: boolean;
  latitude?: number;
  longitude?: number;
  paperRecordId?: string;
}

export interface Escalation {
  id: string;
  patientId: string;
  patientName: string;
  type: 'HRP' | 'SAM' | 'Emergency'; // High Risk Pregnancy, Severe Acute Malnutrition
  triggeredAt: string;
  triggeredBy: string;
  currentLevel: 'PHC' | 'CHC' | 'District';
  status: 'Pending' | 'Acknowledged' | 'Resolved';
  notes: string;
}

export interface DistrictMetric {
  block: string;
  ancRegistration: number;
  immunizationRate: number;
  referralClosureRate: number;
  activeEscalations: number;
}
