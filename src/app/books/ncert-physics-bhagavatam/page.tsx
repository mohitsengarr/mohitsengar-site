import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import { PERSON_REF, SITE_URL } from "@/lib/person";
import { BooksHeader, Crumbs, FitBadge, niceDate } from "../ui";
import { BOOK_SLUG, BOOK_SUBTITLE, BOOK_TITLE, LAST_CHECKED, LESSONS, OVERVIEWS } from "./data";

export const metadata: Metadata = {
  title: `${BOOK_TITLE}: NCERT Class 11 and 12`,
  description: `${BOOK_SUBTITLE} Simple words, worked examples, and every fact checked with sources.`,
  keywords: ["NCERT physics", "Class 12 physics", "Class 11 physics", "Bhagavatam stories", "Srimad Bhagavatam science", "physics with Indian stories", "Indian knowledge system physics"],
  alternates: { canonical: `${SITE_URL}/books/${BOOK_SLUG}` },
  twitter: { card: "summary_large_image", title: BOOK_TITLE, description: BOOK_SUBTITLE },
  openGraph: { type: "book", title: BOOK_TITLE, description: BOOK_SUBTITLE, url: `${SITE_URL}/books/${BOOK_SLUG}`, images: [{ url: `${SITE_URL}/images/books/ncert-physics/c11-04.jpg` }] },
};

const bookSchema = {
  "@context": "https://schema.org",
  "@type": "Book",
  name: BOOK_TITLE,
  description: BOOK_SUBTITLE,
  url: `${SITE_URL}/books/${BOOK_SLUG}`,
  author: PERSON_REF,
  inLanguage: "en-IN",
  dateModified: LAST_CHECKED,
  image: `${SITE_URL}/images/books/ncert-physics/c11-04.jpg`,
  hasPart: [...LESSONS, ...OVERVIEWS].map((x) => ({
    "@type": "LearningResource",
    name: `Class ${x.cls} Physics Chapter ${x.chapter}: ${x.title}`,
    url: `${SITE_URL}/books/${BOOK_SLUG}/${x.slug}`,
  })),
};

export default function BookPage() {
  return (
    <main className="bg-white text-slate-800 min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bookSchema) }} />
      <BooksHeader />
      <Crumbs items={[{ label: "Home", href: "/" }, { label: "Books", href: "/books" }, { label: "NCERT Physics with Bhagavatam stories" }]} />
      <article className="max-w-4xl mx-auto px-5 pt-8 pb-16">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 leading-tight">{BOOK_TITLE}</h1>
        <p className="mt-4 text-lg text-slate-600">{BOOK_SUBTITLE}</p>
        <p className="mt-2 text-sm text-slate-500">By Mohit Sengar · Facts last checked {niceDate(LAST_CHECKED)}</p>

        <section className="mt-8 bg-slate-50 border border-slate-200 rounded-2xl p-5 md:p-6 text-[15px] leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900">How each lesson works</h2>
          <ul className="mt-3 space-y-1.5 list-disc pl-5">
            <li><b>Story</b> from the Śrīmad-Bhāgavatam, with the verse number and a short line of the Sanskrit.</li>
            <li><b>Question for the class</b> that the story raises.</li>
            <li><b>The NCERT idea</b>, with the section and page in the 2026-27 NCERT book.</li>
            <li><b>Worked example</b> with numbers, an <b>activity</b>, and a <b>care point</b> that says where the story and the physics part ways.</li>
            <li><b>Facts box</b>: every fact and every correction to NCERT, with the date we last checked it and links to the sources.</li>
          </ul>
          <p className="mt-3">
            Each chapter is marked <FitBadge fit="Strong" /> when the story shows the physics itself, <FitBadge fit="Good" /> when it shows it closely, and{" "}
            <FitBadge fit="Analogy only" /> when it is only a picture to help remember.
          </p>
        </section>

        <h2 className="mt-12 text-2xl font-bold text-slate-900">Class 12 Physics (NCERT, Parts I and II)</h2>
        <ol className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
          {LESSONS.map((l) => (
            <li key={l.slug}>
              <Link href={`/books/${BOOK_SLUG}/${l.slug}`} className="flex gap-4 py-4 group">
                <span className="w-8 shrink-0 text-slate-400 font-mono pt-0.5">{l.chapter}</span>
                <span className="flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-slate-900 group-hover:text-emerald-700">{l.title}</span>
                    <FitBadge fit={l.fit} />
                  </span>
                  <span className="block text-sm text-slate-600 mt-1">{l.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <h2 className="mt-12 text-2xl font-bold text-slate-900">Class 11 Physics (NCERT, Part I)</h2>
        <ol className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
          {OVERVIEWS.map((o) => (
            <li key={o.slug}>
              <Link href={`/books/${BOOK_SLUG}/${o.slug}`} className="flex gap-4 py-4 group">
                <span className="w-8 shrink-0 text-slate-400 font-mono pt-0.5">{o.chapter}</span>
                <span className="flex-1">
                  <span className="font-semibold text-slate-900 group-hover:text-emerald-700">{o.title}</span>
                  <span className="block text-sm text-slate-600 mt-1">{o.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <section className="mt-12 text-sm text-slate-500 leading-relaxed">
          <h2 className="text-base font-semibold text-slate-700">Sources</h2>
          <p className="mt-2">
            NCERT textbooks, 2026-27 reprint, from{" "}
            <a className="text-emerald-700 underline" href="https://ncert.nic.in/textbook.php" target="_blank" rel="noopener noreferrer">ncert.nic.in</a>. Verse numbers follow the Śrīmad-Bhāgavatam as given on{" "}
            <a className="text-emerald-700 underline" href="https://vedabase.io/en/library/sb/" target="_blank" rel="noopener noreferrer">vedabase.io</a>; the stories here are retold in our own words. Paintings by{" "}
            <a className="text-emerald-700 underline" href="https://krishnagram.ai/gallery" target="_blank" rel="noopener noreferrer">Krishnagram</a>.
          </p>
        </section>
      </article>
      <SiteFooter />
    </main>
  );
}
