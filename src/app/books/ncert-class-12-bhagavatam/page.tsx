import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import { PERSON_REF, SITE_URL } from "@/lib/person";
import { BooksHeader, Crumbs, FitBadge, niceDate } from "../ui";
import { C12_SLUG, C12_SUBTITLE, C12_TITLE, FIT_NOTE, GROUPS, LAST_CHECKED, LESSONS, PHYSICS_ROWS, SUBJECTS, lessonsOf, type C12Fit } from "./data";

const url = `${SITE_URL}/books/${C12_SLUG}`;
const total = LESSONS.length + PHYSICS_ROWS.length;
const description = `All ${total} NCERT Class 12 chapters across ${SUBJECTS.length} books, each opened with a short Bhagavatam story: physics, chemistry, biology, maths, history, geography, economics, English, Hindi and more.`;

export const metadata: Metadata = {
  title: "NCERT Class 12 with Bhagavatam Stories: Every Subject",
  description,
  keywords: ["NCERT Class 12", "Bhagavatam stories", "Srimad Bhagavatam for students", "Class 12 notes with stories", "Indian knowledge in NCERT"],
  alternates: { canonical: url },
  openGraph: { type: "book", title: C12_TITLE, description, url, siteName: "Mohit Sengar", images: [{ url: `${SITE_URL}/images/books/ncert-physics/c11-04.jpg`, alt: "Krishna holding up Govardhana Hill" }] },
  twitter: { card: "summary_large_image", title: C12_TITLE, description, images: [`${SITE_URL}/images/books/ncert-physics/c11-04.jpg`] },
};

function count(fit: C12Fit) {
  return LESSONS.filter((l) => l.fit === fit).length + PHYSICS_ROWS.filter((r) => r.fit === fit).length;
}

export default function Class12Book() {
  const bookSchema = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: C12_TITLE,
    description,
    url,
    inLanguage: "en-IN",
    author: PERSON_REF,
    educationalLevel: "Class 12",
    dateModified: LAST_CHECKED,
    hasPart: SUBJECTS.map((s) => ({ "@type": "CreativeWork", name: `Class 12 ${s.name}: ${s.book}`, url: s.slug === "physics" ? `${SITE_URL}/books/ncert-physics-bhagavatam` : `${url}/${s.slug}` })),
  };
  const crumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Books", item: `${SITE_URL}/books` },
      { "@type": "ListItem", position: 3, name: C12_TITLE, item: url },
    ],
  };
  return (
    <main className="bg-white text-slate-800 min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bookSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbsSchema) }} />
      <BooksHeader />
      <Crumbs items={[{ label: "Home", href: "/" }, { label: "Books", href: "/books" }, { label: "NCERT Class 12" }]} />
      <article className="max-w-4xl mx-auto px-5 pt-8 pb-16">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">{C12_TITLE}</h1>
        <p className="mt-3 text-lg text-slate-600 max-w-3xl">{C12_SUBTITLE}</p>
        <p className="mt-4 text-sm text-slate-500">
          {total} chapters · {count("Strong")} strong links · {count("Good")} good links · {count("Analogy only")} analogies · Last checked {niceDate(LAST_CHECKED)}
        </p>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="text-lg font-semibold text-slate-900">How to read the labels</h2>
          <ul className="mt-3 space-y-2">
            {(Object.keys(FIT_NOTE) as C12Fit[]).map((f) => (
              <li key={f} className="flex gap-3 items-start">
                <span className="shrink-0 w-28"><FitBadge fit={f} /></span>
                <span className="text-slate-700">{FIT_NOTE[f]}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-slate-700">
            Each lesson is short: what the NCERT chapter teaches, a Bhagavatam story retold in simple words, how the story opens the idea, and one question for the class. Every story names its verse with a link to read it, and every
            chapter links to the NCERT book so anyone can check.
          </p>
        </section>

        {GROUPS.map((g) => (
          <section key={g} className="mt-10">
            <h2 className="text-2xl font-bold text-slate-900">{g}</h2>
            <div className="mt-4 grid md:grid-cols-2 gap-4">
              {SUBJECTS.filter((s) => s.group === g).map((s) => {
                const n = s.slug === "physics" ? PHYSICS_ROWS.length : lessonsOf(s.slug).length;
                const href = s.slug === "physics" ? "/books/ncert-physics-bhagavatam" : `/books/${C12_SLUG}/${s.slug}`;
                return (
                  <Link key={s.slug} href={href} className="block border border-slate-200 rounded-2xl p-5 hover:border-emerald-400 hover:shadow-sm transition">
                    <h3 className="text-lg font-bold text-slate-900">{s.name}</h3>
                    <p className="text-slate-600">{s.book}</p>
                    <p className="mt-2 text-sm text-slate-500">{s.intro}</p>
                    <p className="mt-3 text-sm text-emerald-700 font-semibold">{n} chapters →</p>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}

        <section className="mt-12 text-slate-700 space-y-3">
          <h2 className="text-2xl font-bold text-slate-900">A note on method</h2>
          <p>Chapter names come from the 2026-27 NCERT Class 12 books on ncert.nic.in. The stories are retold in our own words; each one names its Bhagavatam verse or chapter, with a link to read the original on Vedabase.</p>
          <p>A story is a way to open a chapter, not a replacement for it. Where a link is only an analogy, the lesson says so. For the Evolution chapter the two accounts differ, and the lesson teaches them side by side.</p>
          <p>
            Found something to correct? Write to Mohit through the <Link href="/" className="text-emerald-700 underline underline-offset-2">home page</Link>.
          </p>
        </section>
      </article>
      <SiteFooter />
    </main>
  );
}
