"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const API = (
  process.env.NEXT_PUBLIC_SERVER_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:3000/api/v1"
).replace(/\/+$/, "").replace(/\/api\/v1$/, "") + "/api/v1";

type EventAlbum = {
  _id?: string;
  id?: string;
  title: string;
  startsAt?: string;
  image?: string;
  images?: string[];
  published?: boolean;
  isGallery?: boolean;
};

export default function Gallery() {
  const [events, setEvents] = useState<EventAlbum[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API}/announcements/gallery`, { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to load event photos.");
        return response.json();
      })
      .then((result) => {
        const records = Array.isArray(result) ? result : result?.data || [];
        const withPhotos = records.filter((event: EventAlbum) => {
          const photos = Array.isArray(event.images) ? event.images : [];
          return event.published !== false && (photos.length > 0 || !!event.image);
        });
        if (!cancelled) setEvents(withPhotos.slice(0, 1));
      })
      .catch((error) => console.error("Home gallery loading failed:", error))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const selected = events[0];
  const photos = selected
    ? (selected.images?.length ? selected.images : selected.image ? [selected.image] : []).slice(0, 6)
    : [];

  return (
    <section className="bg-[#fafafa] px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 flex flex-col gap-4 text-center">
          <span className="text-xs font-bold uppercase tracking-[3px] text-primary">
            Moments Together
          </span>
          <h2 className="font-cormorant text-4xl font-bold text-[#111] sm:text-5xl">
            Church Event Gallery
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-7 text-gray-600">
            Take a look at moments from our church events, services and fellowship.
          </p>
        </div>

        {loading ? (
          <p className="py-10 text-center text-sm text-gray-500">Loading photos...</p>
        ) : photos.length ? (
          <>
            <div className="mb-6 flex flex-col gap-2 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
              <div>
                <h3 className="text-xl font-bold text-[#111]">{selected.title}</h3>
                {selected.startsAt && (
                  <p className="mt-1 text-sm text-gray-500">
                    {new Date(selected.startsAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                )}
              </div>
              <Link href="/gallery" className="text-sm font-semibold text-primary hover:underline">
                See all event photos →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {photos.map((src, index) => (
                <Link
                  href="/gallery"
                  key={`${src}-${index}`}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-200"
                >
                  <img
                    src={src}
                    alt={`${selected.title} photo ${index + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </Link>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href="/gallery" className="inline-flex rounded-lg bg-[#111] px-7 py-3 text-sm font-semibold text-white transition hover:bg-primary">
                See More
              </Link>
            </div>
          </>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white px-5 py-12 text-center text-sm text-gray-500">
            Event photos will be displayed here.
          </div>
        )}
      </div>
    </section>
  );
}
