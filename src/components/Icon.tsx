import { Compass, TrendingUp, Landmark, Users, Gauge, Server, HardHat, Scale, Wrench, BadgeCheck, Truck, Headset, Layers } from 'lucide-react';
import type { LucideProps } from 'lucide-react';

const MAP = {
  compass: Compass,
  'trending-up': TrendingUp,
  landmark: Landmark,
  users: Users,
  gauge: Gauge,
  server: Server,
  'hard-hat': HardHat,
  scale: Scale,
  wrench: Wrench,
  'badge-check': BadgeCheck,
  truck: Truck,
  headset: Headset,
} as const;

/** Monochrome line icons for role discovery (names come from content/roles.json). */
export function RoleIcon({ name, ...props }: { name: string } & LucideProps) {
  const C = MAP[name as keyof typeof MAP] ?? Layers;
  return <C strokeWidth={1.5} aria-hidden="true" {...props} />;
}
