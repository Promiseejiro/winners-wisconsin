"use client";

import { useEffect, useMemo, useState } from "react";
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
  content?: string;
  startsAt?: string;
  image?: string;
  images?: string[];
  published?: boolean;
  isGallery?: boolean;
};

function eventImages(event: EventAlbum) {
  const list = Array.isArray(event.images) ? event.images.filter(Boolean) : [];
  return list.length ? list : event.image ? [event.image] : [];
}

function formatDate(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
}

export default function GalleryPage() {
  const [events, setEvents] = useState<EventAlbum[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API}/announcements/gallery`, { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to load gallery.");
        return response.json();
      })
      .then((result) => {
        const records = Array.isArray(result) ? result : result?.data || [];
        const albums = records.filter(
          (item: EventAlbum) =>
            item && item.published !== false && eventImages(item).length > 0,
        );
        if (!cancelled) setEvents(albums);
      })
      .catch((error) => console.error("Gallery loading failed:", error))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const totalPhotos = useMemo(
    () => events.reduce((total, event) => total + eventImages(event).length, 0),
    [events],
  );

  return (
    <main className="min-h-screen bg-white">
      <section className="bg-[#111] px-5 py-16 text-white sm:py-24">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-xs font-bold uppercase tracking-[3px] text-primary">
            Winners Chapel International Wisconsin
          </p>
          <h1 className="mt-4 font-cormorant text-5xl font-bold sm:text-6xl">
            Event Gallery
          </h1>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/70">
            Moments of worship, fellowship, celebration and life together as a church family.
          </p>
          <p className="mt-5 text-sm text-white/60">
            {events.length} {events.length === 1 ? "event" : "events"} · {totalPhotos} photos
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        {loading ? (
          <p className="py-20 text-center text-gray-500">Loading event gallery...</p>
        ) : events.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 px-6 py-20 text-center">
            <h2 className="text-2xl font-bold text-[#222]">Gallery coming soon</h2>
            <p className="mt-3 text-gray-500">
              Event photos will appear here when they are published by the church.
            </p>
            <Link href="/" className="mt-6 inline-flex rounded-lg bg-[#111] px-5 py-3 text-sm font-semibold text-white hover:bg-primary">
              Back to Home
            </Link>
          </div>
        ) : (
          <div className="space-y-14">
            {events.map((event, index) => {
              const photos = eventImages(event);
              return (
                <article key={event._id || event.id || `${event.title}-${index}`}>
                  <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h2 className="font-cormorant text-3xl font-bold text-[#111] sm:text-4xl">
                        {event.title}
                      </h2>
                      {event.startsAt && (
                        <p className="mt-1 text-sm font-semibold text-primary">
                          {formatDate(event.startsAt)}
                        </p>
                      )}
                      {event.content && (
                        <p className="mt-3 max-w-3xl whitespace-pre-line text-sm leading-7 text-gray-600">
                          {event.content}
                        </p>
                      )}
                    </div>
                    <span className="text-sm text-gray-400">
                      {photos.length} {photos.length === 1 ? "photo" : "photos"}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {photos.map((src, photoIndex) => (
                      <button
                        key={`${src}-${photoIndex}`}
                        type="button"
                        onClick={() => setActiveImage(src)}
                        className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 text-left"
                        aria-label={`View ${event.title} photo ${photoIndex + 1}`}
                      >
                        <img
                          src={src}
                          alt={`${event.title} photo ${photoIndex + 1}`}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/20" />
                      </button>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {activeImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveImage(null)}
        >
          <button
            type="button"
            onClick={() => setActiveImage(null)}
            className="absolute right-5 top-5 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white hover:bg-white/25"
          >
            Close
          </button>
          <img
            src={activeImage}
            alt="Selected event photo"
            className="max-h-[88vh] max-w-full object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}
