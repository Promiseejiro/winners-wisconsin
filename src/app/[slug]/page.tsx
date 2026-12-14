"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

type PageLink = { text: string; url: string };
type PageData = {
  title: string;
  slug: string;
  subtitle?: string;
  bannerImage?: string;
  images?: string[];
  content?: string;
  links?: PageLink[];
  // Legacy single button fields support pages saved before the multiple-link update.
  buttonText?: string;
  buttonUrl?: string;
};

const configuredApi =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:3000";
const normalizedApi = configuredApi.replace(/\/+$/, "");
const API = normalizedApi.endsWith("/api/v1")
  ? normalizedApi
  : `${normalizedApi}/api/v1`;

function isExternalUrl(url: string) {
  return /^https?:\/\//i.test(url);
}

export default function CustomPublicPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;
  const [page, setPage] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    setLoading(true);
    fetch(`${API}/custom-pages/public/${encodeURIComponent(slug)}`, {
      cache: "no-store",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Page not found");
        return res.json();
      })
      .then((result) => {
        if (active) setPage(result.data || null);
      })
      .catch(() => {
        if (active) setPage(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const galleryImages = useMemo(() => {
    if (!page) return [];
    const all = [page.bannerImage, ...(page.images || [])].filter(
      (value): value is string => Boolean(value && value.trim()),
    );
    return Array.from(new Set(all));
  }, [page]);

  const pageLinks = useMemo(() => {
    if (!page) return [];
    if (page.links?.length)
      return page.links.filter((link) => link.text?.trim() && link.url?.trim());
    if (page.buttonText?.trim() && page.buttonUrl?.trim())
      return [{ text: page.buttonText, url: page.buttonUrl }];
    return [];
  }, [page]);

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#faf9f6]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-gray-200 border-t-[#ef2b34]" />
          <p className="mt-5 text-sm font-medium tracking-wide text-gray-500">
            LOADING CONTENT...
          </p>
        </div>
      </div>
    );
  }

  if (!page) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#faf9f6] px-5">
        <div className="max-w-md text-center">
          <span className="text-sm font-bold tracking-[0.3em] text-[#ef2b34]">
            404
          </span>
          <h1 className="mt-4 font-cormorant text-5xl font-bold text-gray-900">
            Page Not Found
          </h1>
          <p className="mt-4 leading-7 text-gray-500">
            This page may have been unpublished or removed.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex rounded-full bg-[#ef2b34] px-8 py-3 font-semibold text-white transition hover:bg-[#c91e27]"
          >
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <section className="relative flex min-h-[420px] items-center justify-center overflow-hidden bg-[#171717] px-5 py-24 sm:min-h-[520px]">
        {page.bannerImage && (
          <img
            src={page.bannerImage}
            alt={`${page.title} banner`}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/30" />
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <div className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span className="text-[#ef2b34]">/</span>
            <span className="text-white">{page.title}</span>
          </div>
          <div className="max-w-4xl">
            <div className="mb-6 h-[3px] w-16 bg-[#ef2b34]" />
            <h1 className="font-cormorant text-5xl font-bold leading-[1.05] text-white sm:text-6xl md:text-7xl lg:text-8xl">
              {page.title}
            </h1>
            {page.subtitle && (
              <p className="mt-7 max-w-2xl text-base leading-8 text-white/80 sm:text-xl">
                {page.subtitle}
              </p>
            )}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 h-1 w-full bg-[#ef2b34]" />
      </section>

      <section className="bg-[#faf9f6] px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[220px_1fr] lg:gap-20">
            <aside className="hidden lg:block">
              <div className="sticky top-28 border-l-2 border-[#ef2b34] pl-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                  Explore
                </p>
                <p className="mt-3 font-cormorant text-2xl font-semibold text-gray-900">
                  {page.title}
                </p>
                <p className="mt-3 text-sm leading-6 text-gray-500">
                  Discover more about what we do and what makes us unique.
                </p>
              </div>
            </aside>
            <article className="min-w-0">
              <div className="mb-10">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#ef2b34]">
                  About This Page
                </span>
                <div className="mt-5 h-px w-full bg-gray-200" />
              </div>
              <div className="whitespace-pre-line break-words text-base leading-[2] text-gray-600 sm:text-lg">
                {page.content || "Content coming soon."}
              </div>
            </article>
          </div>
        </div>
      </section>

      {page.images?.some(Boolean) && (
        <section className="bg-white px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#ef2b34]">
                Gallery
              </span>
              <h2 className="mt-3 font-cormorant text-4xl font-bold text-gray-900 sm:text-5xl">
                Moments & Highlights
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {page.images.filter(Boolean).map((image, index) => (
                <a
                  key={`${image}-${index}`}
                  href={image}
                  target="_blank"
                  rel="noreferrer"
                  className="group block overflow-hidden rounded-2xl bg-gray-100"
                >
                  <img
                    src={image}
                    alt={`${page.title} gallery image ${index + 1}`}
                    loading="lazy"
                    className="h-72 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-80"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {pageLinks.length > 0 && (
        <section className="bg-white px-5 pb-20 pt-4 sm:pb-24">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#171717] px-8 py-14 text-center sm:px-16 sm:py-20">
            <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[35px] border-white/[0.04]" />
            <div className="absolute -bottom-32 -left-16 h-72 w-72 rounded-full border-[35px] border-white/[0.04]" />
            <div className="relative z-10 mx-auto max-w-3xl">
              <div className="mx-auto mb-7 h-[3px] w-14 bg-[#ef2b34]" />
              <h2 className="font-cormorant text-3xl font-bold text-white sm:text-5xl">
                Take the Next Step
              </h2>
              <p className="mt-5 text-base leading-7 text-white/60">
                Choose an option below to continue.
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                {pageLinks.map((link, index) =>
                  isExternalUrl(link.url) ? (
                    <a
                      key={`${link.url}-${index}`}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 rounded-full bg-[#ef2b34] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#c91e27] hover:shadow-xl"
                    >
                      {link.text}
                      <span aria-hidden="true">→</span>
                    </a>
                  ) : (
                    <Link
                      key={`${link.url}-${index}`}
                      href={link.url}
                      className="inline-flex items-center gap-3 rounded-full bg-[#ef2b34] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#c91e27] hover:shadow-xl"
                    >
                      {link.text}
                      <span aria-hidden="true">→</span>
                    </Link>
                  ),
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
