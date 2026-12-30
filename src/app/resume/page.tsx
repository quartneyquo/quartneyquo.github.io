import type { Metadata } from 'next';

const resumeUrl = '/Courtney_Ko_Resume_2026.pdf';

export const metadata: Metadata = {
  title: 'Courtney Ko | Résumé',
  alternates: { canonical: resumeUrl },
};

// GitHub Pages serves a static export. Old /resume/ bookmarks should open
// the same original PDF as the portfolio, even with JavaScript disabled.
export default function ResumePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <meta httpEquiv="refresh" content={`0;url=${resumeUrl}`} />
      <a href={resumeUrl} className="font-semibold text-plum-800 underline underline-offset-4">
        Open Courtney Ko’s résumé (PDF)
      </a>
    </main>
  );
}
