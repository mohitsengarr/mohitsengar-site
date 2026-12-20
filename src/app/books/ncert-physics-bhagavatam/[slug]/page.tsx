import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/SiteFooter";
import { PERSON_REF, SITE_URL } from "@/lib/person";
import { BooksHeader, Crumbs, FitBadge, inline, niceDate } from "../../ui";
import { ALL_SLUGS, BOOK_SLUG, BOOK_TITLE, LAST_CHECKED, LESSONS, OVERVIEWS, getLesson, getOverview, type Lesson, type Overview, type Ref } from "../data";

export function generateStaticParams() {
  return ALL_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getLesson(slug) ?? getOverview(slug);
  if (!item) return {};
  const title = `${item.title}: NCERT Class ${item.cls} Physics Chapter ${item.chapter} with a Bhagavatam Story`;
  const description = `${item.summary} NCERT Class ${item.cls} Physics, Chapter ${item.chapter}, explained in simple words with a worked example and checked facts.`;
  const url = `${SITE_URL}/books/${BOOK_SLUG}/${slug}`;
  const image = `${SITE_URL}${item.image?.src ?? "/images/books/ncert-physics/c11-04.jpg"}`;
  return {
    title,
    description,
    keywords: [
      `NCERT Class ${item.cls} Physics Chapter ${item.chapter}`,
      item.title,
      `${item.title} notes`,
      "Bhagavatam stories",
      "Srimad Bhagavatam science",
      "physics with Indian stories",
      `Class ${item.cls} physics`,
    ],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: "Mohit Sengar",
      modifiedTime: LAST_CHECKED,
      images: [{ url: image, alt: item.image?.alt ?? item.title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

const ncertUrl = (code: string) => `https://ncert.nic.in/textbook/pdf/${code}.pdf`;

function RefLinks({ refs }: { refs: Ref[] }) {
  if (!refs.length) return null;
  return (
    <ul className="mt-1.5 space-y-1">
      {refs.map((r) => (
        <li key={r.url} className="text-sm">
          <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-emerald-700 underline underline-offset-2 break-words">
            {r.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Figure({ image }: { image?: { src: string; alt: string; caption: string } }) {
  if (!image) return null;
  return (
    <figure className="my-6">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image.src} alt={image.alt} className="w-full max-h-[560px] object-contain bg-slate-50 rounded-xl border border-slate-200" loading="lazy" />
      <figcaption className="mt-2 text-sm text-slate-500">{image.caption}</figcaption>
    </figure>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-bold text-slate-900">{label}</h2>
      <div className="mt-2 text-[17px] leading-relaxed text-slate-700 space-y-3">{children}</div>
    </section>
  );
}

function PrevNext({ slug }: { slug: string }) {
  const i = ALL_SLUGS.indexOf(slug);
  const prev = i > 0 ? ALL_SLUGS[i - 1] : undefined;
  const next = i < ALL_SLUGS.length - 1 ? ALL_SLUGS[i + 1] : undefined;
  const name = (s: string) => {
    const it = getLesson(s) ?? getOverview(s);
    return it ? `Class ${it.cls}, Ch ${it.chapter}: ${it.title}` : s;
  };
  return (
    <nav className="mt-12 grid sm:grid-cols-2 gap-4 text-sm">
      {prev ? (
        <Link href={`/books/${BOOK_SLUG}/${prev}`} className="border border-slate-200 rounded-xl p-4 hover:border-emerald-400">
          <span className="text-slate-500">← Previous</span>
          <span className="block font-semibold text-slate-900 mt-1">{name(prev)}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link href={`/books/${BOOK_SLUG}/${next}`} className="border border-slate-200 rounded-xl p-4 hover:border-emerald-400 sm:text-right">
          <span className="text-slate-500">Next →</span>
          <span className="block font-semibold text-slate-900 mt-1">{name(next)}</span>
        </Link>
      )}
    </nav>
  );
}

function LessonView({ l }: { l: Lesson }) {
  return (
    <>
      <Figure image={l.image} />

      <Block label={`Story: ${l.story.title}`}>
        <div className="border-l-4 border-amber-300 bg-amber-50/60 rounded-r-xl px-4 py-3">
          <p lang="sa" className="text-lg text-slate-900">{l.story.devanagari}</p>
          <p className="italic text-slate-600">{l.story.iast}</p>
          <p className="text-slate-700">“{l.story.meaning}”</p>
          <p className="text-sm mt-1">
            <a href={l.story.verseUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-700 underline underline-offset-2">
              Śrīmad-Bhāgavatam {l.story.verse.replace(/^SB /, "")}
            </a>
          </p>
        </div>
        {l.story.text.map((t, i) => (
          <p key={i}>{inline(t)}</p>
        ))}
      </Block>

      <Block label="Question for the class">
        <p className="font-medium text-slate-900">{l.question}</p>
      </Block>

      <Block label="The NCERT idea">
        <p className="text-sm text-slate-500">
          NCERT Class 12 Physics, {l.idea.section} ·{" "}
          <a href={ncertUrl(l.ncertCode)} target="_blank" rel="noopener noreferrer" className="text-emerald-700 underline">
            chapter PDF
          </a>
        </p>
        {l.idea.text.map((t, i) => (
          <p key={i}>{inline(t)}</p>
        ))}
      </Block>

      <Block label="Worked example">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <p className="font-medium text-slate-900">{l.example.problem}</p>
          <ol className="mt-3 list-decimal pl-5 space-y-1.5">
            {l.example.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
          <p className="mt-3">
            <b>Answer:</b> {l.example.answer}
          </p>
        </div>
      </Block>

      <Block label="Activity">
        <p>{l.activity}</p>
      </Block>

      <Block label="Care point">
        <p>{l.care}</p>
      </Block>

      {l.corrections?.map((c, i) => (
        <section key={i} className="mt-8 border-2 border-rose-200 bg-rose-50/50 rounded-2xl p-5">
          <h2 className="text-lg font-bold text-rose-900">Correction from our side: {c.kind.toLowerCase()} in NCERT ({c.page})</h2>
          <p className="mt-2 text-[16px]">
            <b>NCERT says:</b> {c.ncertSays}
          </p>
          <p className="mt-2 text-[16px]">
            <b>The fact:</b> {c.fact}
          </p>
          <p className="mt-2 text-sm text-slate-600">Last checked: {niceDate(LAST_CHECKED)}</p>
          <p className="mt-2 text-sm font-semibold text-slate-700">References</p>
          <RefLinks refs={[...c.refs, { label: `NCERT ${l.ncertCode}.pdf, ${c.page}`, url: ncertUrl(l.ncertCode) }]} />
        </section>
      ))}

      <section className="mt-8 border border-slate-200 rounded-2xl p-5">
        <h2 className="text-lg font-bold text-slate-900">Facts we checked</h2>
        <p className="text-sm text-slate-500">Last checked: {niceDate(LAST_CHECKED)}</p>
        <ul className="mt-3 space-y-4">
          {l.facts.map((f, i) => (
            <li key={i} className="text-[15px]">
              <p>{f.text}</p>
              <RefLinks refs={f.refs} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function OverviewView({ o }: { o: Overview }) {
  return (
    <>
      <Figure image={o.image} />
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-[15px] border-collapse">
          <thead>
            <tr className="text-left bg-slate-50">
              <th className="p-3 border border-slate-200">NCERT section</th>
              <th className="p-3 border border-slate-200">Story</th>
              <th className="p-3 border border-slate-200">Verse</th>
              <th className="p-3 border border-slate-200">What the story shows</th>
            </tr>
          </thead>
          <tbody>
            {o.rows.map((r) => (
              <tr key={r.section} className="align-top">
                <td className="p-3 border border-slate-200 font-medium text-slate-900">{r.section}</td>
                <td className="p-3 border border-slate-200">
                  {r.story} {r.fit && <FitBadge fit={r.fit} />}
                </td>
                <td className="p-3 border border-slate-200 whitespace-nowrap">{r.verse}</td>
                <td className="p-3 border border-slate-200">{r.shows}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-slate-500">{o.note}</p>
      <p className="mt-2 text-sm text-slate-500">
        Verse texts:{" "}
        <a href="https://vedabase.io/en/library/sb/" target="_blank" rel="noopener noreferrer" className="text-emerald-700 underline">
          vedabase.io
        </a>{" "}
        · NCERT chapter:{" "}
        <a href={ncertUrl(o.ncertCode)} target="_blank" rel="noopener noreferrer" className="text-emerald-700 underline">
          {o.ncertCode}.pdf
        </a>{" "}
        · Last checked {niceDate(LAST_CHECKED)}
      </p>
    </>
  );
}

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  const overview = lesson ? undefined : getOverview(slug);
  const item = lesson ?? overview;
  if (!item) notFound();
  const url = `${SITE_URL}/books/${BOOK_SLUG}/${slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: `Class ${item.cls} Physics Chapter ${item.chapter}: ${item.title}`,
    description: item.summary,
    url,
    educationalLevel: `Class ${item.cls}`,
    author: PERSON_REF,
    isPartOf: { "@type": "Book", name: BOOK_TITLE, url: `${SITE_URL}/books/${BOOK_SLUG}` },
    dateModified: LAST_CHECKED,
    inLanguage: "en-IN",
    image: item.image ? `${SITE_URL}${item.image.src}` : undefined,
    learningResourceType: "Lesson",
    about: ["Physics", item.title, "Srimad Bhagavatam"],
  };
  const crumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Books", item: `${SITE_URL}/books` },
      { "@type": "ListItem", position: 3, name: BOOK_TITLE, item: `${SITE_URL}/books/${BOOK_SLUG}` },
      { "@type": "ListItem", position: 4, name: `Class ${item.cls} Chapter ${item.chapter}: ${item.title}`, item: url },
    ],
  };
  const total = item.cls === 12 ? LESSONS.length : OVERVIEWS.length;
  return (
    <main className="bg-white text-slate-800 min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbsSchema) }} />
      <BooksHeader />
      <Crumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Books", href: "/books" },
          { label: "NCERT Physics with Bhagavatam stories", href: `/books/${BOOK_SLUG}` },
          { label: `Class ${item.cls}, Chapter ${item.chapter}` },
        ]}
      />
      <article className="max-w-3xl mx-auto px-5 pt-8 pb-16">
        <p className="text-sm text-slate-500">
          NCERT Class {item.cls} Physics · Chapter {item.chapter}{item.cls === 12 ? ` of ${total}` : ""} · pp. {item.pages}
        </p>
        <h1 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-slate-900 leading-tight">{item.title}</h1>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          {lesson && <FitBadge fit={lesson.fit} />}
          <span className="text-sm text-slate-500">Facts last checked {niceDate(LAST_CHECKED)}</span>
        </div>
        <p className="mt-4 text-lg text-slate-600 leading-relaxed">{item.summary}</p>
        {lesson ? <LessonView l={lesson} /> : <OverviewView o={overview!} />}
        <PrevNext slug={slug} />
        <p className="mt-8 text-sm text-slate-500">
          Part of <Link href={`/books/${BOOK_SLUG}`} className="text-emerald-700 underline">{BOOK_TITLE}</Link>.
        </p>
      </article>
      <SiteFooter />
    </main>
  );
}
