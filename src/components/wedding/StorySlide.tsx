"use client";

import { ASSET, STORY } from "@/lib/config";
import SmartImage from "./SmartImage";

/**
 * Slide 7 — Our Story (wallpaper BG.webp).
 * Linimasa perjalanan cinta: Awal Cerita → Lamaran → Pernikahan.
 * Judul, subjudul & isi tiap tahap diatur dari STORY di src/lib/config.ts
 * (kalau `items` dikosongkan [], slide ini otomatis disembunyikan).
 */
export default function StorySlide() {
  const items = STORY.items ?? [];
  if (items.length === 0) return null;

  return (
    <section
      className="relative min-h-svh w-full overflow-hidden bg-[#a8c4e4]"
      aria-label="Kisah perjalanan cinta"
    >
      {/* Wallpaper */}
      <SmartImage
        srcs={ASSET.bg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-white/10" aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-[440px] px-5 py-16">
        {STORY.title && (
          <h2 className="text-center font-script text-4xl text-[#1d3461] drop-shadow-sm">
            {STORY.title}
          </h2>
        )}
        {STORY.subtitle && (
          <p className="mt-1 text-center font-elegant text-sm italic text-[#1d3461]/85">
            {STORY.subtitle}
          </p>
        )}

        {/* Linimasa: nomor tahap di kiri, kartu isi di kanan */}
        <ol className="mt-10 space-y-6">
          {items.map((item, i) => {
            const isLast = i === items.length - 1;
            return (
              <li
                key={`${i}-${item.title}`}
                className="relative flex gap-4"
              >
                {/* Garis penghubung ke nomor tahap berikutnya */}
                {!isLast && (
                  <span
                    aria-hidden
                    className="absolute -bottom-16 left-4 top-10 w-px -translate-x-1/2 bg-[#1d3461]/20"
                  />
                )}

                <span
                  aria-hidden
                  className="relative z-10 mt-6 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-white bg-[#1d3461] font-elegant text-xs font-semibold text-white shadow-[0_4px_12px_rgba(29,52,97,0.35)]"
                >
                  {i + 1}
                </span>

                <div className="flex-1 rounded-3xl border border-white/60 bg-white/80 p-6 shadow-[0_18px_50px_rgba(29,52,97,0.3)] backdrop-blur-md">
                  <h3 className="font-elegant text-lg font-semibold tracking-wide text-[#1d3461]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3a5a8c]">
                    {item.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
