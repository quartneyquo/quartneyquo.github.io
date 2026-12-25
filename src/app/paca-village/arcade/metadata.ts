import type { Metadata } from 'next';

export function arcadeMetadata(id: string, title: string, description: string, path: string): Metadata {
  const image = id === 'alpaca-rush'
    ? { url: 'https://alpaca-rush-coop.courtneythko.chatgpt.site/lobby.png', alt: title }
    : { url: `/arcade/share/${id}.jpg`, width: 1200, height: 630, alt: title };
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website', siteName: 'Paca Arcade', url: path, title, description, images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
