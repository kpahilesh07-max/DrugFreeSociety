// File: src/data/helplines.ts
// Mock helpline data. Replace with a live API call later
// (e.g., fetch('/api/helplines')) without changing consuming screens.

export interface Helpline {
  id: string;
  name: string;
  number: string;
  description: string;
  availability: string;
}

export const helplines: Helpline[] = [
  {
    id: 'national-deaddiction',
    name: 'National De-Addiction Helpline',
    number: '1800-11-0031',
    description: 'Free, confidential support for substance use concerns.',
    availability: '24/7',
  },
  {
    id: 'mental-health-helpline',
    name: 'National Mental Health Helpline',
    number: '1800-599-0019',
    description: 'Support for stress, anxiety, and emotional wellbeing.',
    availability: '24/7',
  },
  {
    id: 'youth-support-line',
    name: 'Youth Support & Counseling Line',
    number: '1800-233-3330',
    description: 'Confidential counseling for students and young adults.',
    availability: 'Mon\u2013Sat, 9 AM\u20139 PM',
  },
];
