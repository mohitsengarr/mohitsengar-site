import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import { SITE_URL } from "@/lib/person";
import { BooksHeader, Crumbs, FitBadge, niceDate } from "../../ui";
import { C12_SLUG, C12_TITLE, LAST_CHECKED, SUBJECTS, getSubject, lessonsOf, subjectTitle } from "../data";

export const dynamicParams = false;

export function generateStaticParams() {
  return SUBJECTS.filter((s) => s.slug !== "physics").map((s) => ({ subject: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ subject: string }> }): Promise<Metadata> {
  const { subject } = await params;
  const s = getSubject(subject);
  if (!s) return {};
  const n = lessonsOf(s.slug).length;
  const title = `${subjectTitle(s)}, Every Chapter with a Bhagavatam Story`;
  const description = `NCERT ${subjectTitle(s)}: all ${n} chapters, each opened with a short story from the Srimad Bhagavatam, in simple words, with a class question and links to check.`;
  const url = `${SITE_URL}/books/${C12_SLUG}/${s.slug}`;
  return {
    title,
    description,
    keywords: [`NCERT Class 12 ${s.name}`, s.book, `Class 12 ${s.name} notes`, "Bhagavatam stories", "Srimad Bhagavatam for students"],
    alternates: { canonical: url },
    openGraph: { type: "website", title, description, url, siteName: "Mohit Sengar", images: [{ url: `${SITE_URL}/images/books/ncert-physics/c11-04.jpg` }] },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function SubjectPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject } = await params;
  const s = getSubject(subject);
  if (!s || s.slug === "physics") notFound();
  const rows = lessonsOf(s.slug);
  const url = `${SITE_URL}/books/${C12_SLUG}/${s.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: subjectTitle(s),
    url,
    itemListElement: rows.map((l, i) => ({ "@type": "ListItem", position: i + 1, name: l.title, url: `${url}/${l.slug}` })),
  };
  const crumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Books", item: `${SITE_URL}/books` },
      { "@type": "ListItem", position: 3, name: C12_TITLE, item: `${SITE_URL}/books/${C12_SLUG}` },
      { "@type": "ListItem", position: 4, name: subjectTitle(s), item: url },
    ],
  };
  return (
    <main className="bg-white text-slate-800 min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbsSchema) }} />
      <BooksHeader />
      <Crumbs items={[{ label: "Home", href: "/" }, { label: "Books", href: "/books" }, { label: "NCERT Class 12", href: `/books/${C12_SLUG}` }, { label: `${s.name}: ${s.book}` }]} />
      <article className="max-w-4xl mx-auto px-5 pt-8 pb-16">
        <p className="text-sm font-semibold text-emerald-700">NCERT Class 12 · {s.name}</p>
        <h1 className="mt-1 text-3xl md:text-4xl font-bold tracking-tight text-slate-900">{s.book} with Bhagavatam stories</h1>
        <p className="mt-3 text-lg text-slate-600">{s.intro} Each chapter opens with one story, retold in simple words.</p>
        <p className="mt-2 text-sm text-slate-500">Last checked {niceDate(LAST_CHECKED)}</p>
        <ol className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
          {rows.map((l) => (
            <li key={l.slug}>
              <Link href={`/books/${C12_SLUG}/${s.slug}/${l.slug}`} className="block py-4 hover:bg-slate-50 px-2 -mx-2 rounded-lg">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-sm text-slate-500 w-full sm:w-auto">{l.label}</span>
                  <span className="text-lg font-semibold text-slate-900">{l.title}</span>
                  <FitBadge fit={l.fit} />
                </div>
                <p className="mt-1 text-slate-600">
                  {l.storyTitle}
                  {l.verses && <span className="text-slate-400"> · {l.verses}</span>}
                </p>
              </Link>
            </li>
          ))}
        </ol>
        <p className="mt-8">
          <Link href={`/books/${C12_SLUG}`} className="text-emerald-700 font-semibold">← All Class 12 subjects</Link>
        </p>
      </article>
      <SiteFooter />
    </main>
  );
}
