import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/SiteFooter";
import { SITE_URL } from "@/lib/person";
import { BooksHeader, Crumbs } from "./ui";
import { BOOK_SLUG, BOOK_SUBTITLE, BOOK_TITLE, LESSONS, OVERVIEWS } from "./ncert-physics-bhagavatam/data";
import { C12_SLUG, C12_SUBTITLE, C12_TITLE, LESSONS as C12_LESSONS, SUBJECTS as C12_SUBJECTS } from "./ncert-class-12-bhagavatam/data";

export const metadata: Metadata = {
  title: "Books by Mohit Sengar",
  keywords: ["Mohit Sengar books", "NCERT physics", "Bhagavatam stories"],
  openGraph: { title: "Books by Mohit Sengar", url: `${SITE_URL}/books`, images: [{ url: `${SITE_URL}/images/books/ncert-physics/c11-04.jpg` }] },
  description: "Online books by Mohit Sengar, starting with Teaching NCERT Physics with Bhagavatam Stories.",
  alternates: { canonical: `${SITE_URL}/books` },
};

export default function BooksPage() {
  return (
    <main className="bg-white text-slate-800 min-h-screen">
      <BooksHeader />
      <Crumbs items={[{ label: "Home", href: "/" }, { label: "Books" }]} />
      <section className="max-w-4xl mx-auto px-5 pt-8 pb-16">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">Books</h1>
        <p className="mt-3 text-lg text-slate-600 max-w-2xl">Books to read online, written in simple words for students, teachers and parents.</p>
        <Link
          href={`/books/${BOOK_SLUG}`}
          className="mt-10 grid md:grid-cols-[220px_1fr] gap-6 border border-slate-200 rounded-2xl p-5 hover:border-emerald-400 hover:shadow-sm transition"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/books/ncert-physics/c11-04.jpg" alt="Krishna holding up Govardhana Hill" className="w-full h-44 md:h-full object-cover rounded-xl" />
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{BOOK_TITLE}</h2>
            <p className="mt-2 text-slate-600">{BOOK_SUBTITLE}</p>
            <p className="mt-4 text-sm text-slate-500">
              {LESSONS.length} Class 12 chapters · {OVERVIEWS.length} Class 11 chapters
            </p>
            <span className="inline-block mt-4 text-emerald-700 font-semibold">Open the book →</span>
          </div>
        </Link>
        <Link
          href={`/books/${C12_SLUG}`}
          className="mt-6 grid md:grid-cols-[220px_1fr] gap-6 border border-slate-200 rounded-2xl p-5 hover:border-emerald-400 hover:shadow-sm transition"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/books/ncert-physics/c12-07.jpg" alt="Yashoda churning curd with a rope" className="w-full h-44 md:h-full object-cover rounded-xl" />
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{C12_TITLE}</h2>
            <p className="mt-2 text-slate-600">{C12_SUBTITLE}</p>
            <p className="mt-4 text-sm text-slate-500">
              {C12_LESSONS.length + LESSONS.length} chapters · {C12_SUBJECTS.length} books
            </p>
            <span className="inline-block mt-4 text-emerald-700 font-semibold">Open the book →</span>
          </div>
        </Link>
      </section>
      <SiteFooter />
    </main>
  );
}
