import { notFound } from 'next/navigation';
import PacaArcade from '@/components/PacaArcade';
import { games, sharePath } from '@/components/arcadeGames';
import { arcadeMetadata } from '../metadata';

const externalGames = games.filter(game => sharePath(game) !== game.href);
export const dynamicParams = false;

export function generateStaticParams() {
  return externalGames.map(({ id }) => ({ id }));
}

type Props = { params: Promise<{ id: string }> };

async function getGame({ params }: Props) {
  const { id } = await params;
  return externalGames.find(game => game.id === id) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const game = await getGame(props);
  return arcadeMetadata(game.id, `${game.title} | Paca Arcade`, game.description, sharePath(game));
}

export default async function Page(props: Props) {
  return <PacaArcade featured={await getGame(props)} />;
}
