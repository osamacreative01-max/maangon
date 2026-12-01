import Image from "next/image";
import Link from "next/link";
import StockImage from "@/components/StockImage";
import type { PhotoKey } from "@/data/photos";

export type Crumb = { href?: string; label: string };

/**
 * Inner-page banner in the reference site's style: a photograph under a dark
 * shade, the page name as a small boxed tag, a large light headline and one
 * supporting line, centred.
 */
export default function PageBanner({
  tag,
  title,
  text,
  photo,
  src,
  crumbs,
}: {
  tag: string;
  title: string;
  text?: string;
  photo?: PhotoKey;
  src?: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-panel text-white">
      <div className="absolute inset-0 -z-10">
        {photo ? (
          <StockImage photo={photo} sizes="100vw" priority />
        ) : src ? (
          <Image src={src} alt="" fill priority sizes="100vw" className="object-cover" />
        ) : null}
        <div className="absolute inset-0 bg-[#111]/70" />
      </div>
      <div className="mx-auto flex min-h-[340px] max-w-7xl flex-col items-center justify-center px-4 py-20 text-center md:min-h-[420px]">
        <span className="inline-flex items-center rounded border border-brand bg-brand/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
          {tag}
        </span>
        <h1 className="mt-5 max-w-4xl text-4xl font-medium leading-[1.1] md:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-200 md:text-lg">{text}</p>}
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mt-6 text-sm text-zinc-300">
            <ol className="flex flex-wrap items-center justify-center gap-2">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden className="text-zinc-500">/</span>}
                  {c.href ? (
                    <Link href={c.href} className="transition-colors hover:text-brand">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-white" aria-current="page">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
      </div>
    </section>
  );
}
