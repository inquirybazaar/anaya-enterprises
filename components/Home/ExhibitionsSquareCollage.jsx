"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// ---------------------------------------------------------------------------
// Collage layout. Every photo is a 1:1 square.
// x, y, size are in design units on a 1120 x 464 canvas. Photos fill the slots
// in this order (left to right), so photo 1 goes in slot 1, and so on.
// "small" slots are too tiny for the zoom icon.
// ---------------------------------------------------------------------------
const DESIGN_WIDTH = 1120;
const MAX_WIDTH = 1440; // px width of the full 10-photo collage
const DOT_COLOR = "#DC1F26";

const COLLAGE_SLOTS = [
  { x: 0, y: 150, size: 165 }, //               1  left
  { x: 179, y: 0, size: 270 }, //               2  largest
  { x: 179, y: 284, size: 180 }, //             3  below the largest
  { x: 463, y: 20, size: 190 }, //              4  centre
  { x: 463, y: 224, size: 80, small: true }, // 5  tiny
  { x: 667, y: 30, size: 90 }, //               6  small
  { x: 667, y: 134, size: 185 }, //             7  below the small one
  { x: 866, y: 0, size: 230 }, //               8  top right
  { x: 866, y: 244, size: 165 }, //             9  below top right
  { x: 1045, y: 244, size: 75 }, //             10 tiny, far right
];

// With fewer than 10 photos, slots are used in this priority (indexes above),
// so the collage stays one tidy cluster at any count.
const SLOT_PRIORITY = [1, 3, 0, 2, 6, 5, 7, 8, 4, 9];

// Red accent dots: centre x, centre y, diameter.
const COLLAGE_DOTS = [
  { x: 82, y: 78, d: 50 },
  { x: 610, y: 366, d: 36 },
  { x: 572, y: 426, d: 20 },
];

function getCollage(count) {
  const slots = SLOT_PRIORITY.slice(0, count)
    .sort((a, b) => a - b)
    .map((slotIndex) => COLLAGE_SLOTS[slotIndex]);
  const left = Math.min(...slots.map((slot) => slot.x));
  const top = Math.min(...slots.map((slot) => slot.y));
  const width = Math.max(...slots.map((slot) => slot.x + slot.size)) - left;
  const height = Math.max(...slots.map((slot) => slot.y + slot.size)) - top;
  const percentX = (value) => `${(value / width) * 100}%`;
  const percentY = (value) => `${(value / height) * 100}%`;

  return {
    ratio: width / height,
    maxWidth: Math.round((width / DESIGN_WIDTH) * MAX_WIDTH),
    tiles: slots.map((slot) => ({
      left: percentX(slot.x - left),
      top: percentY(slot.y - top),
      width: percentX(slot.size),
      small: Boolean(slot.small),
      pixels: Math.round((slot.size / DESIGN_WIDTH) * MAX_WIDTH),
    })),
    // Only keep the dots that sit inside the part of the design being used.
    dots: COLLAGE_DOTS.filter(({ x, y, d }) =>
      x - d / 2 >= left && x + d / 2 <= left + width && y - d / 2 >= top && y + d / 2 <= top + height
    ).map(({ x, y, d }) => ({
      left: percentX(x - d / 2 - left),
      top: percentY(y - d / 2 - top),
      width: percentX(d),
    })),
  };
}

// Up to 10 photos per collage. Larger sets are split evenly (e.g. 12 -> 6 + 6).
function splitPhotos(photos) {
  const groupCount = Math.ceil(photos.length / COLLAGE_SLOTS.length);
  const groups = [];
  let start = 0;
  for (let i = 0; i < groupCount; i += 1) {
    const size = Math.ceil((photos.length - start) / (groupCount - i));
    groups.push({ start, photos: photos.slice(start, start + size) });
    start += size;
  }
  return groups;
}

function PhotoTile({ photo, index, tile, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`View ${photo.alt || `exhibition photo ${index + 1}`}`}
      data-gallery-item
      style={{
        "--tile-x": tile.left,
        "--tile-y": tile.top,
        "--tile-w": tile.width,
      }}
      className="group relative isolate mb-3 block aspect-square w-full break-inside-avoid overflow-hidden bg-[#EAF4FA] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0096FF] sm:mb-4 md:absolute md:left-[var(--tile-x)] md:top-[var(--tile-y)] md:mb-0 md:w-[var(--tile-w)]"
    >
      <Image
        src={photo.src}
        alt={photo.alt || `Exhibition photo ${index + 1}`}
        fill
        unoptimized
        sizes={`(max-width: 639px) 50vw, (max-width: 767px) 33vw, ${tile.pixels}px`}
        style={{ objectPosition: photo.focus || "center" }}
        className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.05]"
      />
      <span aria-hidden="true" className={`pointer-events-none absolute right-3 top-3 h-9 w-9 items-center justify-center rounded-full bg-[#0D293D]/75 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${tile.small ? "hidden" : "flex"}`}>
        <Maximize2 size={16} />
      </span>
    </button>
  );
}

function ScatteredCollage({ photos, onOpen }) {
  return (
    <div className="space-y-6 md:space-y-10">
      {splitPhotos(photos).map((group) => {
        const collage = getCollage(group.photos.length);
        return (
          // Phones: staggered columns. Tablet and up: the scattered collage.
          <div
            key={group.start}
            style={{ "--collage-ratio": collage.ratio, "--collage-width": `${collage.maxWidth}px` }}
            className="relative mx-auto columns-2 gap-3 sm:columns-3 sm:gap-2 md:aspect-[var(--collage-ratio)] md:max-w-[var(--collage-width)] md:columns-auto"
          >
            {group.photos.map((photo, localIndex) => {
              const index = group.start + localIndex;
              return <PhotoTile key={`${photo.src}-${index}`} photo={photo} index={index} tile={collage.tiles[localIndex]} onOpen={onOpen} />;
            })}
            {collage.dots.map((dot) => (
              <span
                key={`${dot.left}-${dot.top}`}
                aria-hidden="true"
                data-gallery-item
                style={{ ...dot, backgroundColor: DOT_COLOR }}
                className="pointer-events-none absolute hidden aspect-square rounded-full md:block"
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}

// Add up to 10 photos per exhibition for the full collage.
// Optional: focus: "center top" on a photo controls which part stays visible when cropped.
const exhibitions = [
  {
    id: "exhibition-1",
    title: "Exhibition 1",
    images: [
      {
        src: "/exhibitions/IMG_6303.JPG.jpeg",
        alt: "Exhibition stall",
      },
       {
        src: "/exhibitions/IMG_6312.JPG.jpeg",
        alt: "Exhibition visitors",
      },
     
      {
        src: "/exhibitions/IMG_6305.JPG.jpeg",
        alt: "Exhibition visitors",
      },
      {
        src: "/exhibitions/IMG_6306.JPG.jpeg",
        alt: "Exhibition visitors",
      },
        {
        src: "/exhibitions/IMG_6310.JPG.jpeg",
        alt: "Exhibition visitors",
      },
      {
        src: "/exhibitions/IMG_6307.JPG.jpeg",
        alt: "Exhibition visitors",
      },
      {
        src: "/exhibitions/IMG_6308.JPG.jpeg",
        alt: "Exhibition visitors",
      },
    
      {
        src: "/exhibitions/IMG_6312.JPG.jpeg",
        alt: "Exhibition visitors",
      },
      {
        src: "/exhibitions/IMG_6304.JPG.jpeg",
        alt: "Product display",
      },
      {
        src: "/exhibitions/IMG_6309.JPG.jpeg",
        alt: "Exhibition visitors",
      },
    ],
  },
  
];

export default function ExhibitionsSquareCollage() {
  const headingId = useId();
  const tabBaseId = useId();
  const sectionRef = useRef(null);
  const galleryRef = useRef(null);
  const tabRefs = useRef([]);
  const entranceRef = useRef(null);
  const exitRef = useRef(null);
  const switchingRef = useRef(false);
  const pendingIndexRef = useRef(null);
  const hasRevealedRef = useRef(false);
  const dialogRef = useRef(null);
  const restoreFocusRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const selectedIndex = Math.min(activeIndex, Math.max(0, exhibitions.length - 1));
  const activeExhibition = exhibitions[selectedIndex];
  const photos = activeExhibition?.images || [];
  const lightboxPhoto = lightboxIndex === null ? null : photos[lightboxIndex];

  // Reveal new photos on mount or after an exhibition changes.
  useLayoutEffect(() => {
    switchingRef.current = false;
    pendingIndexRef.current = null;
    const gallery = galleryRef.current;
    if (!gallery) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tiles = Array.from(gallery.querySelectorAll("[data-gallery-item]"));
      if (!tiles.length) return;

      const firstReveal = !hasRevealedRef.current;
      entranceRef.current = gsap.fromTo(tiles,
        { opacity: 0, y: 28, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          ease: "power3.out",
          stagger: { amount: 0.42, from: "center" },
          ...(firstReveal ? {
            scrollTrigger: { trigger: gallery, start: "top 88%", once: true },
          } : {}),
          onStart: () => { hasRevealedRef.current = true; },
          onComplete: () => gsap.set(tiles, { clearProps: "transform,opacity" }),
        }
      );
    }, gallery);

    return () => {
      mm.revert();
      entranceRef.current = null;
    };
  }, [activeExhibition?.id]);

  // Stop any pending animation if this component is removed.
  useLayoutEffect(() => () => {
    exitRef.current?.kill();
    switchingRef.current = false;
  }, []);

  function selectExhibition(index) {
    if (!exhibitions[index]) return;
    pendingIndexRef.current = index;
    if (switchingRef.current || index === selectedIndex) return;

    const tiles = galleryRef.current?.querySelectorAll("[data-gallery-item]");
    if (!tiles?.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActiveIndex(index);
      return;
    }

    switchingRef.current = true;
    entranceRef.current?.scrollTrigger?.kill();
    entranceRef.current?.kill();
    exitRef.current?.kill();

    // First animate the old image set out, then replace the gallery.
    // Quick repeated clicks use the latest requested exhibition.
    exitRef.current = gsap.to(tiles, {
      opacity: 0,
      scale: 0.96,
      y: -14,
      duration: 0.25,
      ease: "power2.inOut",
      stagger: { amount: 0.14, from: "edges" },
      onComplete: () => {
        const nextIndex = pendingIndexRef.current;
        hasRevealedRef.current = true;

        if (nextIndex === selectedIndex) {
          switchingRef.current = false;
          exitRef.current = gsap.to(tiles, {
            opacity: 1, scale: 1, y: 0, duration: 0.3,
            clearProps: "transform,opacity",
          });
        } else {
          setActiveIndex(nextIndex);
        }
      },
    });
  }

  function handleTabKey(event, index) {
    const count = exhibitions.length;
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % count;
    else if (event.key === "ArrowLeft") next = (index - 1 + count) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    else return;
    event.preventDefault();
    tabRefs.current[next]?.focus();
    selectExhibition(next);
  }

  function openPhoto(index) {
    restoreFocusRef.current = document.activeElement;
    setLightboxIndex(index);
    if (dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal();
  }

  function changePhoto(direction) {
    if (!photos.length) return;
    setLightboxIndex((current) => ((current ?? 0) + direction + photos.length) % photos.length);
  }

  function closePhoto() {
    dialogRef.current?.close();
  }

  if (!activeExhibition) return null;

  return (
    <section ref={sectionRef} aria-labelledby={headingId} className="bg-white px-4 py-10 sm:px-8 sm:py-16 lg:px-12">
      <div className="mx-auto max-w-[1500px]">
        {/* Heading */}
        <header className="text-center mb-5">
          <h2 id={headingId} className="text-[clamp(34px,4.5vw,64px)] font-bold leading-[1.1] tracking-[-0.045em] text-[#0D293D]">
            Our Exhibitions
          </h2>
          <p className="mx-auto mt-3 max-w-[600px] text-[15px] leading-relaxed text-[#526476] sm:text-[17px]">
            Explore moments from our industry exhibitions.
          </p>
        </header>

        {/* Exhibition tabs */}
        {/* <div role="tablist" aria-label="Select an exhibition" aria-orientation="horizontal" className="mx-auto mb-8 mt-6 flex flex-wrap items-center justify-center gap-2 sm:mb-10 sm:mt-8 sm:gap-3">
          {exhibitions.map((exhibition, index) => (
            <button
              key={exhibition.id}
              ref={(element) => { tabRefs.current[index] = element; }}
              id={`${tabBaseId}-tab-${index}`}
              role="tab"
              type="button"
              aria-selected={selectedIndex === index}
              aria-controls={`${tabBaseId}-panel`}
              tabIndex={selectedIndex === index ? 0 : -1}
              onClick={() => selectExhibition(index)}
              onKeyDown={(event) => handleTabKey(event, index)}
              className={`min-h-11 rounded-full border px-5 py-2.5 text-[13px] font-semibold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006EBB] sm:px-7 sm:text-sm ${selectedIndex === index ? "border-[#0096FF] bg-[#0096FF] text-[#082438]" : "border-[#D1E3EF] bg-[#F1F8FD] text-[#254359] hover:border-[#0096FF] hover:bg-[#E2F3FF]"}`}
            >
              {exhibition.title}
            </button>
          ))}
        </div> */}

        {/* Animated scattered collage gallery */}
        <div id={`${tabBaseId}-panel`} role="tabpanel" aria-labelledby={`${tabBaseId}-tab-${selectedIndex}`}>
          <div
            key={activeExhibition.id}
            ref={galleryRef}
            onFocusCapture={() => {
              if (!switchingRef.current && entranceRef.current && entranceRef.current.progress() < 1) {
                entranceRef.current.progress(1);
              }
            }}
            className="mx-auto max-w-[1440px]"
          >
            <ScatteredCollage photos={photos} onOpen={openPhoto} />
          </div>
          {photos.length === 0 && <p className="py-12 text-center text-[#526476]">No exhibition photos available yet.</p>}
        </div>
      </div>

      {/* Accessible full-size photo viewer */}
      <dialog
        ref={dialogRef}
        aria-label="Exhibition photo viewer"
        onClose={() => {
          setLightboxIndex(null);
          restoreFocusRef.current?.focus();
        }}
        onClick={(event) => { if (event.target === event.currentTarget) closePhoto(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") { event.preventDefault(); changePhoto(-1); }
          if (event.key === "ArrowRight") { event.preventDefault(); changePhoto(1); }
        }}
        className="m-auto max-h-[94dvh] w-[94vw] max-w-[1100px] overflow-hidden rounded-2xl border border-white/10 bg-[#0D293D] p-0 text-white backdrop:bg-[#041624]/85"
      >
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <p className="min-w-0 truncate text-sm font-medium">{activeExhibition.title}{lightboxIndex !== null ? ` · ${lightboxIndex + 1} / ${photos.length}` : ""}</p>
          <button type="button" aria-label="Close photo viewer" onClick={closePhoto} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
            <X size={22} />
          </button>
        </div>

        <div className="relative h-[min(68dvh,620px)] w-full bg-[#071D2B]">
          {lightboxPhoto && <Image src={lightboxPhoto.src} alt={lightboxPhoto.alt || "Exhibition photo"} fill sizes="94vw" className="object-contain" />}
          {photos.length > 1 && (
            <>
              <button type="button" aria-label="Previous photo" onClick={() => changePhoto(-1)} className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#0D293D]/80 text-white hover:bg-[#0096FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><ChevronLeft size={25} /></button>
              <button type="button" aria-label="Next photo" onClick={() => changePhoto(1)} className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-[#0D293D]/80 text-white hover:bg-[#0096FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"><ChevronRight size={25} /></button>
            </>
          )}
        </div>
        <div className="px-4 py-3 text-center text-sm text-[#D8E9F6]" aria-live="polite">{lightboxPhoto?.alt || "Exhibition photo"}</div>
      </dialog>
    </section>
  );
}