import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import { PERSON_REF, SITE_URL } from "@/lib/person";
import { BooksHeader, Crumbs, FitBadge, niceDate } from "../ui";
import { C12_SLUG, C12_TITLE, FIT_NOTE, GROUPS, LAST_CHECKED, LESSONS, PHYSICS_ROWS, SUBJECTS, getLesson, lessonsOf, type C12Fit } from "./data";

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

const SAMPLES = [
  { subject: "biology", slug: "chapter-12-ecosystem", tag: "Biology" },
  { subject: "mathematics", slug: "chapter-1-relations-and-functions", tag: "Maths" },
  { subject: "business-studies", slug: "chapter-5-organising", tag: "Business Studies" },
];

const FAQ = [
  {
    q: "Will this replace my NCERT book?",
    a: "No. Each lesson is a short opener that makes the chapter easier to start and easier to remember. You still study from NCERT, and every lesson links to the exact NCERT chapter.",
  },
  {
    q: "What should I write in the board exam?",
    a: "Write NCERT's answer. The story is there to help you remember the idea, not to change the answer. Where the two accounts differ, as in the Evolution chapter, the lesson says so clearly.",
  },
  {
    q: "Is this religious study?",
    a: "The Śrīmad-Bhāgavatam is one of India's oldest books of stories. Here its stories are used the way a good teacher uses any story: to make an idea vivid. Each lesson labels the link honestly as strong, good or only an analogy.",
  },
  {
    q: "How long does one lesson take?",
    a: "About two minutes to read. Then one question to think about or discuss, and a link to read the full chapter in NCERT.",
  },
  {
    q: "Do I need to sign up?",
    a: "No sign-up and no app. Open any chapter and start reading.",
  },
];

export default function Class12Book() {
  const strong = count("Strong");
  const samples = SAMPLES.map((s) => ({ ...s, l: getLesson(s.subject, s.slug) })).filter((s) => s.l);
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
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const btn = "inline-block rounded-xl px-6 py-3.5 text-base font-semibold transition";
  return (
    <main className="bg-white text-slate-800 min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bookSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbsSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <BooksHeader />
      <Crumbs items={[{ label: "Home", href: "/" }, { label: "Books", href: "/books" }, { label: "NCERT Class 12" }]} />

      {/* 1. The promise */}
      <section className="max-w-5xl mx-auto px-5 pt-8 pb-12 grid md:grid-cols-[1.2fr_1fr] gap-8 items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">For Class 12 students · All subjects</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Remember every Class 12 chapter. <span className="text-emerald-700">One story at a time.</span>
          </h1>
          <p className="mt-5 text-xl text-slate-600 leading-relaxed">
            {total} NCERT chapters, each opened with a short story from the Śrīmad-Bhāgavatam. Read the story in two minutes, and the chapter&apos;s main idea stays with you.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#subjects" className={`${btn} bg-emerald-700 text-white hover:bg-emerald-800`}>Pick your subject</a>
            <a href="#try" className={`${btn} border-2 border-emerald-700 text-emerald-800 hover:bg-emerald-50`}>Read a 2-minute lesson</a>
          </div>
          <p className="mt-5 text-sm text-slate-500">Built on the 2026-27 NCERT books · Every story linked to its verse · No sign-up</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/books/ncert-physics/c11-04.jpg" alt="Krishna holding up Govardhana Hill while the people of Vraja shelter under it" className="w-full rounded-2xl border border-slate-200 shadow-sm" />
      </section>

      {/* 2. The problem */}
      <section className="bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-5 py-12">
          <h2 className="text-3xl font-bold text-slate-900">Does Class 12 feel like this?</h2>
          <ul className="mt-6 space-y-4 text-lg">
            <li className="flex gap-3"><span className="text-rose-600 font-bold">✕</span><span>Chapter after chapter of facts, and they fade a week later.</span></li>
            <li className="flex gap-3"><span className="text-rose-600 font-bold">✕</span><span>You read the page three times and still can&apos;t say what it was about.</span></li>
            <li className="flex gap-3"><span className="text-rose-600 font-bold">✕</span><span>Some subjects feel dry, so you keep putting them off.</span></li>
          </ul>
          <p className="mt-6 text-lg text-slate-700">The problem isn&apos;t you. Lists of facts are hard for anyone to hold. A story is easy: you remember what happened, and the idea comes with it.</p>
        </div>
      </section>

      {/* 3. The new way */}
      <section className="max-w-4xl mx-auto px-5 py-12">
        <h2 className="text-3xl font-bold text-slate-900">The new way: story first, then the chapter</h2>
        <p className="mt-3 text-lg text-slate-600">Every lesson has the same four short parts, so you always know what comes next.</p>
        <ol className="mt-8 grid sm:grid-cols-2 gap-4">
          {[
            ["1", "The story", "A scene from the Bhāgavatam, retold in simple words."],
            ["2", "The idea", "What the NCERT chapter teaches, in two or three lines."],
            ["3", "The bridge", "How the story opens the idea, so the two stay linked in your mind."],
            ["4", "One question", "To think about alone or ask in class, with links to the NCERT chapter and the verse."],
          ].map(([n, t, d]) => (
            <li key={n} className="rounded-2xl border border-slate-200 p-5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-700 text-white font-bold">{n}</span>
              <h3 className="mt-3 text-lg font-bold text-slate-900">{t}</h3>
              <p className="mt-1 text-slate-600">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 4. Try one now */}
      <section id="try" className="bg-emerald-50/60 border-y border-emerald-100 scroll-mt-6">
        <div className="max-w-5xl mx-auto px-5 py-12">
          <h2 className="text-3xl font-bold text-slate-900">Try one now. It takes two minutes.</h2>
          <p className="mt-3 text-lg text-slate-600">Three subjects, three stories. See how the idea sticks.</p>
          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {samples.map(({ tag, l }) =>
              l ? (
                <Link key={l.slug} href={`/books/${C12_SLUG}/${l.subject}/${l.slug}`} className="flex flex-col rounded-2xl bg-white border border-slate-200 p-5 hover:border-emerald-400 hover:shadow-md transition">
                  <span className="text-xs font-bold uppercase tracking-wide text-emerald-700">{tag} · {l.label}</span>
                  <h3 className="mt-2 text-xl font-bold text-slate-900">{l.title}</h3>
                  <p className="mt-1 font-semibold text-amber-800">{l.storyTitle}</p>
                  <p className="mt-3 text-slate-600 flex-1">{l.bridge}</p>
                  <span className="mt-4 text-emerald-700 font-semibold">Read this lesson →</span>
                </Link>
              ) : null
            )}
          </div>
        </div>
      </section>

      {/* 5. Proof */}
      <section className="max-w-4xl mx-auto px-5 py-12">
        <h2 className="text-3xl font-bold text-slate-900">Why you can trust it</h2>
        <div className="mt-6 grid sm:grid-cols-2 gap-4">
          {[
            [`${total} chapters, ${SUBJECTS.length} books`, "Every Class 12 NCERT book from physics to fine arts, chapter names taken from the current NCERT contents pages."],
            ["Check every line", "Each lesson links to the NCERT chapter PDF and to the Bhāgavatam verse on Vedabase, so you can read both yourself."],
            [`${strong} strong links`, "In these chapters the NCERT page itself shows the story or teaches the same idea. In History, Psychology and Fine Arts, NCERT even prints Bhāgavata stories and paintings."],
            ["Honest labels", "If a story is only a picture to help memory, the lesson says so. Your exam answers always come from NCERT."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-slate-200 p-5">
              <h3 className="text-lg font-bold text-slate-900">✓ {t}</h3>
              <p className="mt-1 text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Pick your subject */}
      <section id="subjects" className="bg-slate-50 border-y border-slate-200 scroll-mt-6">
        <div className="max-w-5xl mx-auto px-5 py-12">
          <h2 className="text-3xl font-bold text-slate-900">Pick your subject and start</h2>
          <p className="mt-3 text-lg text-slate-600">Start with the chapter you find hardest. One story today is better than ten chapters someday.</p>
          {GROUPS.map((g) => (
            <div key={g} className="mt-8">
              <h3 className="text-xl font-bold text-slate-900">{g}</h3>
              <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SUBJECTS.filter((s) => s.group === g).map((s) => {
                  const n = s.slug === "physics" ? PHYSICS_ROWS.length : lessonsOf(s.slug).length;
                  const href = s.slug === "physics" ? "/books/ncert-physics-bhagavatam" : `/books/${C12_SLUG}/${s.slug}`;
                  return (
                    <Link key={s.slug} href={href} className="block bg-white border border-slate-200 rounded-2xl p-5 hover:border-emerald-400 hover:shadow-sm transition">
                      <h4 className="text-lg font-bold text-slate-900">{s.name}</h4>
                      <p className="text-slate-600">{s.book}</p>
                      <p className="mt-3 text-sm text-emerald-700 font-semibold">{n} chapters →</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Labels */}
      <section className="max-w-4xl mx-auto px-5 py-12">
        <h2 className="text-2xl font-bold text-slate-900">What the labels mean</h2>
        <ul className="mt-4 space-y-2">
          {(Object.keys(FIT_NOTE) as C12Fit[]).map((f) => (
            <li key={f} className="flex gap-3 items-start">
              <span className="shrink-0 w-28"><FitBadge fit={f} /></span>
              <span className="text-slate-700">{FIT_NOTE[f]}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 8. Questions */}
      <section className="max-w-4xl mx-auto px-5 pb-12">
        <h2 className="text-3xl font-bold text-slate-900">Questions students ask</h2>
        <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="cursor-pointer list-none flex justify-between gap-4 text-lg font-semibold text-slate-900">
                {f.q}
                <span className="text-emerald-700 group-open:rotate-45 transition">+</span>
              </summary>
              <p className="mt-2 text-slate-700 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 9. Final call */}
      <section className="bg-emerald-700 text-white">
        <div className="max-w-4xl mx-auto px-5 py-14 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">Your next chapter is one story away.</h2>
          <p className="mt-3 text-lg text-emerald-50">Pick a subject, read one story, and see the difference for yourself.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="#subjects" className={`${btn} bg-white text-emerald-800 hover:bg-emerald-50`}>Pick your subject</a>
            <Link href="/books/ncert-physics-bhagavatam" className={`${btn} border-2 border-white text-white hover:bg-emerald-800`}>Start with Physics</Link>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-5 py-10 text-sm text-slate-500 space-y-2">
        <p>Chapter names come from the 2026-27 NCERT Class 12 books on ncert.nic.in. Stories are retold in our own words, each with its Bhāgavatam verse or chapter and a link to the original. Last checked {niceDate(LAST_CHECKED)}.</p>
        <p>
          Found something to correct? Write to Mohit through the <Link href="/" className="text-emerald-700 underline underline-offset-2">home page</Link>.
        </p>
      </section>
      <SiteFooter />
    </main>
  );
}
