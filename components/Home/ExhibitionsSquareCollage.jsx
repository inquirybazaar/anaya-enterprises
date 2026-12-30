"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

// Order here = order in the gallery. The first photo is shown large on load.
// Add `caption: "..."` to any photo to set the text under the large image
// (without it, `alt` is used). `focus: "center top"` controls cropping.
const PHOTOS = [
  { src: "/exhibitions/IMG_6303.JPG.jpeg", alt: "Exhibition stall" },
  { src: "/exhibitions/IMG_6312.JPG.jpeg", alt: "Exhibition visitors" },
  { src: "/exhibitions/IMG_6305.JPG.jpeg", alt: "Exhibition visitors" },
  { src: "/exhibitions/IMG_6306.JPG.jpeg", alt: "Exhibition visitors" },
  { src: "/exhibitions/img.webp", alt: "Exhibition visitors" },
  { src: "/exhibitions/IMG_6307.JPG.jpeg", alt: "Exhibition visitors" },
  { src: "/exhibitions/IMG_6308.JPG.jpeg", alt: "Exhibition visitors" },
  { src: "/exhibitions/IMG_6304.JPG.jpeg", alt: "Product display" },
  { src: "/exhibitions/IMG_6309.JPG.jpeg", alt: "Exhibition visitors" },
];

const THUMB_COUNT = 8; // 2 columns x 4 rows

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0096FF]";

export default function ExhibitionsSquareCollage() {
  const headingId = useId();
  const dialogRef = useRef(null);
  const [active, setActive] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);

  const photo = PHOTOS[active];
  if (!photo) return null;

  const thumbs = PHOTOS.slice(0, THUMB_COUNT);
  const hiddenCount = PHOTOS.length - thumbs.length;

  function openViewer(index) {
    setActive(index);
    setViewerOpen(true);
    dialogRef.current?.showModal();
  }

  function step(direction) {
    setActive((i) => (i + direction + PHOTOS.length) % PHOTOS.length);
  }

  return (
    <section aria-labelledby={headingId} className="bg-white px-4 py-10 sm:px-8 sm:py-16 lg:px-12">
      <div className="mx-auto max-w-[1393px]">
        <header className="mb-6 flex flex-col gap-3 md:mb-10 md:flex-row md:items-start md:justify-between md:gap-10">
          <h2 id={headingId} className="text-[clamp(34px,4.6vw,68px)] font-bold leading-[1.05] tracking-[-0.03em] text-[#0D293D]">
            Our Exhibitions
          </h2>
          <p className="max-w-[504px] text-[15px] leading-relaxed text-[#526476] md:pt-2 md:text-[clamp(16px,1.5vw,21px)]">
            On stage and at our stall during the Paintvision Powder Coating Conclave &amp; Exhibition 2026.
          </p>
        </header>

        <div className="grid gap-3 lg:grid-cols-[minmax(0,931fr)_minmax(0,446fr)] lg:gap-4">
          {/* Large photo */}
          <button
            type="button"
            onClick={() => openViewer(active)}
            aria-label={`Enlarge: ${photo.caption || photo.alt}`}
            className={`relative aspect-[931/523] w-full overflow-hidden rounded-2xl bg-[#EAF4FA] lg:rounded-3xl ${FOCUS_RING}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              unoptimized
              priority
              style={{ objectPosition: photo.focus || "center" }}
              className="object-cover"
            />
          </button>

          {/* Thumbnails: 4 across on small screens, 2 x 4 beside the photo on desktop */}
          <ul className="grid grid-cols-4 gap-2 lg:h-full lg:grid-cols-2 lg:grid-rows-4 lg:gap-[15px]">
            {thumbs.map((item, index) => {
              const showMore = hiddenCount > 0 && index === thumbs.length - 1;
              const selected = showMore ? active >= index : active === index;
              return (
                <li key={item.src} className="relative aspect-video min-h-0 lg:aspect-auto">
                  <button
                    type="button"
                    onClick={() => (showMore ? openViewer(index) : setActive(index))}
                    aria-label={showMore ? `View ${hiddenCount + 1} more photos` : `Show photo ${index + 1}: ${item.alt}`}
                    aria-pressed={selected}
                    className={`absolute inset-0 overflow-hidden rounded-xl border-[3px] p-[2px] transition-colors lg:rounded-[18px] ${selected ? "border-[#E3AC3F]" : "border-transparent hover:border-[#D1E3EF]"} ${FOCUS_RING}`}
                  >
                    <span className="relative block h-full w-full overflow-hidden rounded-lg lg:rounded-xl">
                      <Image
                        src={item.src}
                        alt=""
                        fill
                        unoptimized
                        style={{ objectPosition: item.focus || "center" }}
                        className="object-cover"
                      />
                      {showMore && (
                        <span className="absolute inset-0 flex items-center justify-center bg-[#0D293D]/60 text-xl font-semibold text-white">
                          +{hiddenCount}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <p aria-live="polite" className="mt-4 text-base font-semibold text-[#0D293D] md:mt-6 md:text-2xl">
          {photo.caption || photo.alt}
        </p>
      </div>

      {/* Full-size viewer */}
      <dialog
        ref={dialogRef}
        aria-label="Exhibition photo viewer"
        onClose={() => setViewerOpen(false)}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="m-auto w-[94vw] max-w-[1100px] overflow-hidden rounded-2xl bg-[#0D293D] p-0 text-white backdrop:bg-[#041624]/85"
      >
        <div className="flex items-center justify-between px-4 py-3">
          <p className="text-sm">{active + 1} / {PHOTOS.length}</p>
          <button type="button" aria-label="Close photo viewer" onClick={() => dialogRef.current.close()} className="rounded-full bg-white/10 p-2 hover:bg-white/20">
            <X size={22} />
          </button>
        </div>
        <div className="relative h-[min(68dvh,620px)] bg-[#071D2B]">
          {viewerOpen && <Image src={photo.src} alt={photo.alt} fill unoptimized className="object-contain" />}
          <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-[#0D293D]/80 p-2 hover:bg-[#0096FF]">
            <ChevronLeft size={25} />
          </button>
          <button type="button" aria-label="Next photo" onClick={() => step(1)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-[#0D293D]/80 p-2 hover:bg-[#0096FF]">
            <ChevronRight size={25} />
          </button>
        </div>
        <p className="px-4 py-3 text-center text-sm text-[#D8E9F6]">{photo.caption || photo.alt}</p>
      </dialog>
    </section>
  );
}