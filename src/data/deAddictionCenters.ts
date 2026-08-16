// File: src/data/deAddictionCenters.ts
// Mock "nearby" support centers. In a real app this would come from
// a location-aware API. Kept as static mock data for now.

export interface Center {
  id: string;
  name: string;
  address: string;
  contact: string;
}

export const deAddictionCenters: Center[] = [
  {
    id: 'center-1',
    name: 'Hope Recovery & Wellness Center',
    address: '12 Wellness Road, Community Health District',
    contact: '+1-555-0101',
  },
  {
    id: 'center-2',
    name: 'New Horizons Counseling Clinic',
    address: '45 Riverside Avenue, Downtown',
    contact: '+1-555-0142',
  },
  {
    id: 'center-3',
    name: 'Bright Path Youth Support Center',
    address: '8 Maple Street, Northside',
    contact: '+1-555-0198',
  },
];
