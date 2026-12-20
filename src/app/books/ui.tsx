import Link from "next/link";
import type { ReactNode } from "react";

const INLINE_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Turn [label](href) inside a string into links. */
export function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE_LINK)) {
    const [whole, label, href] = m;
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    out.push(
      href.startsWith("/") ? (
        <Link key={at} href={href} className="text-emerald-700 underline underline-offset-2">
          {label}
        </Link>
      ) : (
        <a key={at} href={href} target="_blank" rel="noopener noreferrer" className="text-emerald-700 underline underline-offset-2">
          {label}
        </a>
      )
    );
    last = at + whole.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function BooksHeader() {
  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="max-w-4xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight text-slate-900">
          Mohit <span className="text-emerald-700">Sengar</span>
        </Link>
        <div className="flex gap-5 text-sm text-slate-600">
          <Link href="/books" className="hover:text-emerald-700">Books</Link>
          <Link href="/blog" className="hover:text-emerald-700">Blog</Link>
        </div>
      </div>
    </nav>
  );
}

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <ol className="max-w-4xl mx-auto px-5 pt-5 flex flex-wrap gap-x-2 text-sm text-slate-500" aria-label="Breadcrumb">
      {items.map((c, i) => (
        <li key={i} className="flex gap-2">
          {i > 0 && <span aria-hidden="true">/</span>}
          {c.href ? (
            <Link href={c.href} className="hover:text-emerald-700 underline-offset-2 hover:underline">
              {c.label}
            </Link>
          ) : (
            <span className="text-slate-700">{c.label}</span>
          )}
        </li>
      ))}
    </ol>
  );
}

export function FitBadge({ fit }: { fit?: string }) {
  if (!fit) return null;
  const tone =
    fit === "Strong"
      ? "bg-emerald-50 text-emerald-800 border-emerald-200"
      : fit === "Good"
        ? "bg-sky-50 text-sky-800 border-sky-200"
        : "bg-amber-50 text-amber-800 border-amber-200";
  return <span className={`inline-block text-xs font-semibold border rounded-full px-2.5 py-0.5 ${tone}`}>{fit}</span>;
}

export function niceDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
