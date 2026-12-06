// Capability areas. `proof` lists live projects that demonstrate the capability in public; an empty list means the
// site states the service without pointing at a demo (nothing is implied that the portfolio cannot show).
import type { ServiceId } from './types';

export const SERVICES: { id: ServiceId; proof: string[]; visual: ServiceId }[] = [
  { id: 'web', proof: ['codecity', 'systemlab', 'agentoffice'], visual: 'web' },
  { id: 'mobile', proof: ['codecity', 'devdna'], visual: 'mobile' },
  { id: 'ai', proof: ['agentoffice'], visual: 'ai' },
  { id: 'backend', proof: ['systemlab', 'sql-xray', 'netvision'], visual: 'backend' },
  { id: 'cloud', proof: ['systemlab', 'netvision'], visual: 'cloud' },
  { id: 'design', proof: ['codecity', 'earth-timeline', 'devdna'], visual: 'design' },
];
