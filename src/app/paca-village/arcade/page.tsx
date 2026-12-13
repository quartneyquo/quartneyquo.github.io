import PacaArcade from '@/components/PacaArcade';
import { arcadeMetadata } from './metadata';

export const metadata = arcadeMetadata(
  'arcade', 'Paca Arcade | Courtney Ko',
  'A cozy little game room in Paca Village. Stop by and play Courtney’s browser games.',
  '/paca-village/arcade/',
);

export default function Page() { return <PacaArcade />; }
