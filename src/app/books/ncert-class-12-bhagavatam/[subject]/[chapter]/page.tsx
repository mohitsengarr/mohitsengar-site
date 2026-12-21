import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import { PERSON_REF, SITE_URL } from "@/lib/person";
import { BooksHeader, Crumbs, FitBadge, niceDate } from "../../../ui";
import { C12_SLUG, C12_TITLE, FIT_NOTE, LAST_CHECKED, LESSONS, getLesson, getSubject, lessonsOf, subjectTitle } from "../../data";

export const dynamicParams = false;

export function generateStaticParams() {
  return LESSONS.map((l) => ({ subject: l.subject, chapter: l.slug }));
}

const firstSentence = (t: string) => (t.match(/^.*?[.!?](\s|$)/)?.[0] ?? t).trim();

export async function generateMetadata({ params }: { params: Promise<{ subject: string; chapter: string }> }): Promise<Metadata> {
  const { subject, chapter } = await params;
  const l = getLesson(subject, chapter);
  const s = getSubject(subject);
  if (!l || !s) return {};
  const title = `${l.title}: Class 12 ${s.name} ${l.label} with a Bhagavatam Story`;
  const description = `${firstSentence(l.idea)} Opened with the Bhagavatam story "${l.storyTitle}"${l.verses ? ` (${l.verses})` : ""}, in simple words, with a class question.`.slice(0, 300);
  const url = `${SITE_URL}/books/${C12_SLUG}/${s.slug}/${l.slug}`;
  return {
    title,
    description,
    keywords: [`NCERT Class 12 ${s.name} ${l.label}`, l.title, `${l.title} Class 12`, s.book, "Bhagavatam stories", l.storyTitle],
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, url, siteName: "Mohit Sengar", modifiedTime: LAST_CHECKED, images: [{ url: `${SITE_URL}/images/books/ncert-physics/c11-04.jpg` }] },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function LessonPage({ params }: { params: Promise<{ subject: string; chapter: string }> }) {
  const { subject, chapter } = await params;
  const l = getLesson(subject, chapter);
  const s = getSubject(subject);
  if (!l || !s) notFound();
  const all = lessonsOf(s.slug);
  const i = all.findIndex((x) => x.slug === l.slug);
  const prev = all[i - 1];
  const next = all[i + 1];
  const base = `/books/${C12_SLUG}/${s.slug}`;
  const url = `${SITE_URL}${base}/${l.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": ["Article", "LearningResource"],
    headline: `${l.title}: Class 12 ${s.name} with a Bhagavatam story`,
    description: firstSentence(l.idea),
    url,
    inLanguage: "en-IN",
    author: PERSON_REF,
    publisher: PERSON_REF,
    dateModified: LAST_CHECKED,
    educationalLevel: "Class 12",
    learningResourceType: "Lesson",
    isPartOf: { "@type": "Book", name: C12_TITLE, url: `${SITE_URL}/books/${C12_SLUG}` },
    citation: [...l.refs.map((r) => r.url), ...(l.ncert ? [l.ncert.url] : [])],
  };
  const crumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Books", item: `${SITE_URL}/books` },
      { "@type": "ListItem", position: 3, name: C12_TITLE, item: `${SITE_URL}/books/${C12_SLUG}` },
      { "@type": "ListItem", position: 4, name: subjectTitle(s), item: `${SITE_URL}${base}` },
      { "@type": "ListItem", position: 5, name: l.title, item: url },
    ],
  };
  const caution = l.fit === "Analogy only" || l.fit === "Contrast";
  return (
    <main className="bg-white text-slate-800 min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbsSchema) }} />
      <BooksHeader />
      <Crumbs items={[{ label: "Home", href: "/" }, { label: "Books", href: "/books" }, { label: "NCERT Class 12", href: `/books/${C12_SLUG}` }, { label: s.name, href: base }, { label: l.title }]} />
      <article className="max-w-3xl mx-auto px-5 pt-8 pb-16">
        <p className="text-sm font-semibold text-emerald-700">
          NCERT Class 12 · {s.name} · {l.label}
        </p>
        <h1 className="mt-1 text-3xl md:text-4xl font-bold tracking-tight text-slate-900">{l.title}</h1>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <FitBadge fit={l.fit} />
          <span>{FIT_NOTE[l.fit]}</span>
        </div>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-slate-900">What the chapter teaches</h2>
          <p className="mt-2 text-lg leading-relaxed">{l.idea}</p>
        </section>

        <section className="mt-8 rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
          <h2 className="text-xl font-bold text-slate-900">The story: {l.storyTitle}</h2>
          {l.verses && <p className="mt-1 text-sm text-slate-500">Śrīmad-Bhāgavatam {l.verses.replace(/SB /g, "")}</p>}
          <p className="mt-3 text-lg leading-relaxed">{l.story}</p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-slate-900">How the story opens the chapter</h2>
          <p className="mt-2 text-lg leading-relaxed">{l.bridge}</p>
          {caution && (
            <p className="mt-3 text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3">
              {l.fit === "Contrast"
                ? "These are two different accounts. Write NCERT's account in the exam; discuss the Bhagavatam's view separately, with respect for both."
                : "This story is a picture to help students remember. It is not proof that the Bhagavatam teaches this subject."}
            </p>
          )}
        </section>

        <section className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
          <h2 className="text-xl font-bold text-slate-900">Ask the class</h2>
          <p className="mt-2 text-lg leading-relaxed">{l.question}</p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-slate-900">Check it yourself</h2>
          <ul className="mt-2 space-y-1.5 text-sm">
            {l.ncert && (
              <li>
                <a href={l.ncert.url} target="_blank" rel="noopener noreferrer" className="text-emerald-700 underline underline-offset-2">
                  {l.ncert.label}
                </a>
                {l.ncertPages && <span className="text-slate-500"> · see {l.ncertPages}</span>}
              </li>
            )}
            {l.refs.map((r) => (
              <li key={r.url}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-emerald-700 underline underline-offset-2">
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-slate-500">Story retold in our own words. Last checked {niceDate(LAST_CHECKED)}.</p>
        </section>

        <nav className="mt-12 grid sm:grid-cols-2 gap-4 text-sm" aria-label="Chapters">
          {prev ? (
            <Link href={`${base}/${prev.slug}`} className="border border-slate-200 rounded-xl p-4 hover:border-emerald-400">
              <span className="text-slate-500">← {prev.label}</span>
              <span className="block font-semibold text-slate-900">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`${base}/${next.slug}`} className="border border-slate-200 rounded-xl p-4 hover:border-emerald-400 sm:text-right">
              <span className="text-slate-500">{next.label} →</span>
              <span className="block font-semibold text-slate-900">{next.title}</span>
            </Link>
          )}
        </nav>
        <p className="mt-6">
          <Link href={base} className="text-emerald-700 font-semibold">← All {s.name} chapters</Link>
        </p>
      </article>
      <SiteFooter />
    </main>
  );
}
