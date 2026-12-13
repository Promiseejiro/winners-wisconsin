
"use client";

import fallback from "@/content/live.json";
import { useCmsPageData } from "@/hooks/useCmsPageData";

export default function LivePage() {
  const content = useCmsPageData("live", fallback);

  const streamUrl =
    "http://winners-event-viewer-app.s3-website-us-west-2.amazonaws.com/stream/";

  return (
    <div className="min-h-[75vh] bg-[#111] text-white">
      <section className="container py-24">

        <p className="text-primary uppercase tracking-[3px] text-xs font-bold">
          {content.eyebrow}
        </p>

        <h1 className="mt-4 text-5xl md:text-7xl font-bold max-w-4xl">
          {content.title}
        </h1>

        <p className="mt-6 max-w-2xl text-white/70 text-lg">
          {content.description}
        </p>

        <div className="mt-10 border border-white/10 bg-white/5 p-4 md:p-10 max-w-4xl">

          <div className="aspect-video bg-black flex flex-col items-center justify-center text-center p-6">

            <h2 className="text-2xl md:text-3xl font-bold">
              {content.onlineTitle || "Worship With Us Online"}
            </h2>

            <p className="mt-4 max-w-xl text-white/70">
              {content.onlineDescription ||
                "Join us live online and worship with us from wherever you are."}
            </p>

            <a
              href={streamUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex bg-primary px-8 py-4 font-semibold text-white hover:opacity-90 transition"
            >
              {content.buttonText || "Watch Live"}
            </a>

          </div>

          <div className="mt-6">
            <h2 className="text-2xl font-semibold">
              {content.onlineTitle}
            </h2>

            <p className="mt-3 max-w-2xl text-white/70">
              {content.onlineDescription}
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
