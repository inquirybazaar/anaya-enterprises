"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Use the transparent PNG/WebP product cutouts already in your website.
const PRODUCTS = [
  { id: "wax", name: "Wax", image: "/categories/wax.png", href: "/products/wax" },
  { id: "titanium-dioxide", name: "Titanium Dioxide", image: "/categories/titanium.png", href: "/products/titanium-dioxide" },
  { id: "lithopone", name: "Lithopone", image: "/categories/lithopone.png", href: "/products/lithopone" },
  { id: "optical-brightener", name: "Optical Brightener", image: "/categories/ob.png", href: "/products/optical-brightener" },
  { id: "calcium-carbonate", name: "Calcium Carbonate", image: "/categories/calcium.png", href: "/products/calcium-carbonate" },
  { id: "barium", name: "Barium", image: "/categories/titanium.png", href: "/products/barium" },
  { id: "aluminium-powder", name: "Aluminium Powder", image: "/categories/aluminium-powder.png", href: "/products/aluminium-powder" },
  { id: "aluminium-powder-2", name: "Aluminium Powder", image: "/categories/aluminium-powder.png", href: "/products/aluminium-powder" },
  { id: "aluminium-powder-3", name: "Aluminium Powder", image: "/categories/aluminium-powder.png", href: "/products/aluminium-powder" },
];

/* ---------- Space between the orbit and the centre heading ----------
   In pixels. 0 = default.
   Positive = more space (products move out, towards the section edges).
   Negative = less space (products move in, towards the heading).
   sides: left and right | topBottom: above and below                    */
const ORBIT_SPACE = {
  desktop: { sides: -60, topBottom: -50 }, // 640px and wider
  phone: { sides: 0, topBottom: 0 },
};

/* ---------- Feel ---------- */
const DRIFT = 0.011; // idle speed, in turns per second
const SCROLL_SPIN = 0.00011; // turns per pixel of page scroll
const TILTS = [-11, 8, -6, 12, -9, 6, -13, 9, -7, 11, -5, 10]; // degrees
const HEADING_SCALE = 0.52; // heading size in grid view

const mix = (a, b, t) => a + (b - a) * t;
const clamp = (min, value, max) => Math.min(max, Math.max(min, value));

// A rounded track, sampled by distance so products stay evenly spaced on it.
// track(0) is the top centre and values run clockwise.
function createTrack(rx, ry) {
  const SAMPLES = 360;
  const points = [];
  let length = 0;
  for (let i = 0; i <= SAMPLES; i += 1) {
    const a = (i / SAMPLES) * Math.PI * 2 - Math.PI / 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const x = rx * Math.sign(c) * Math.abs(c) ** 0.82;
    const y = ry * Math.sign(s) * Math.abs(s) ** 0.82;
    if (i) length += Math.hypot(x - points[i - 1].x, y - points[i - 1].y);
    points.push({ x, y, at: length });
  }

  const track = (turn) => {
    const goal = (((turn % 1) + 1) % 1) * length;
    let low = 0;
    let high = SAMPLES;
    while (high - low > 1) {
      const middle = (low + high) >> 1;
      if (points[middle].at <= goal) low = middle;
      else high = middle;
    }
    const a = points[low];
    const b = points[high];
    const t = (goal - a.at) / (b.at - a.at || 1);
    return { x: mix(a.x, b.x, t), y: mix(a.y, b.y, t) };
  };
  return { track, length };
}

export default function CenterOutProducts2({ products = PRODUCTS, limit }) {
  const visibleProducts =
    typeof limit === "number" ? products.slice(0, Math.max(0, limit)) : products;
  const count = visibleProducts.length;
  const thumbs = [...new Set(visibleProducts.map((product) => product.image))];

  const headingId = useId();
  const [view, setView] = useState("orbit");
  const [thumb, setThumb] = useState(0);
  const [hoveredName, setHoveredName] = useState("");

  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const headRef = useRef(null);
  const titleRef = useRef(null);
  const thumbRef = useRef(null);
  const pillRef = useRef(null);
  const itemRefs = useRef([]);
  const engine = useRef(null);
  const wasDragged = useRef(false);

  // One engine positions everything. React only renders the markup.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const head = headRef.current;
    const title = titleRef.current;
    if (!stage || !head || !title || !count) return undefined;

    const nodes = itemRefs.current.slice(0, count).map((root) => ({
      root,
      art: root.querySelector("[data-art]"),
      label: root.querySelector("[data-label]"),
    }));

    // out: 0 centre -> 1 on the orbit | grid: 0 orbit -> 1 grid | lift: hover
    const items = nodes.map(() => ({ out: 0, grid: 0, lift: 0 }));
    const layout = { grid: 0, unwind: 1 };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canHover = window.matchMedia("(hover: hover)");

    let turn = 0;
    let velocity = 0;
    let isGrid = false;
    let isDragging = false;
    let isHeld = false; // hovering or focusing a product
    let inView = false;
    let size;

    function measure() {
      const previousHeight = stage.style.height;
      stage.style.height = "";
      const width = stage.offsetWidth;
      const height = stage.offsetHeight;
      stage.style.height = previousHeight;

      const isPhone = width < 640;
      const orbitHeight = isPhone ? height - 128 : height; // clear of the switch
      const edge = isPhone ? 0.22 : 0.44; // how far products sit inside the sides
      let art = Math.min(isPhone ? width * 0.31 : width * 0.17, height * 0.28, 270);
      const space = isPhone ? ORBIT_SPACE.phone : ORBIT_SPACE.desktop;
      let orbit;
      let rx;
      let ry;
      for (let pass = 0; pass < 2; pass += 1) {
        rx = Math.max(60, width / 2 - art * edge + space.sides);
        ry = Math.max(60, orbitHeight / 2 - art * 0.42 + space.topBottom);
        orbit = createTrack(rx, ry);
        art = Math.min(art, (orbit.length / count) * 0.86);
      }

      // Grid view
      const titleHeight = title.offsetHeight;
      const headHeight = head.offsetHeight;
      const top = isPhone ? 28 : 36;
      const headBottom = top + titleHeight * HEADING_SCALE + headHeight - titleHeight;
      const columns = isPhone
        ? Math.min(3, count)
        : clamp(1, Math.min(Math.ceil(count / 2), Math.floor(width / 190)), 6);
      const rows = Math.ceil(count / columns);
      const labelHeight = isPhone ? 44 : 38;
      const gapY = isPhone ? 8 : 18;
      const gridWidth = Math.min(width - (isPhone ? 24 : 96), columns * 270);
      const columnWidth = gridWidth / columns;
      const start = headBottom + (isPhone ? 20 : 26);
      const footer = isPhone ? 76 : 64;
      const free = (height - start - footer) / rows - labelHeight - gapY;
      const cell = Math.min(columnWidth * 0.84, Math.max(free, isPhone ? 92 : 132));
      const rowHeight = cell + labelHeight + gapY;
      const gridHeight = Math.max(height, start + rows * rowHeight + footer);
      const slack = Math.max(0, gridHeight - footer - start - rows * rowHeight) / 2;

      size = {
        width,
        height,
        gridHeight,
        art,
        orbit,
        cell,
        rx,
        ry,
        cy: orbitHeight / 2,
        labelInset: isPhone ? 46 : 0,
        headY: top - titleHeight * (1 - HEADING_SCALE) + headHeight / 2,
        slots: nodes.map((_, i) => {
          const row = Math.floor(i / columns);
          const inRow = Math.min(columns, count - row * columns);
          return {
            x: width / 2 + ((i % columns) - (inRow - 1) / 2) * columnWidth,
            y: start + slack + row * rowHeight + cell / 2,
          };
        }),
      };

      nodes.forEach(({ art: node, label }) => {
        node.style.width = `${art}px`;
        node.style.height = `${art}px`;
        node.style.margin = `${-art / 2}px`;
        label.style.width = `${isPhone ? 88 : Math.max(columnWidth - 10, 96)}px`;
      });
      render();
    }

    function render() {
      const g = layout.grid;
      stage.style.height =
        size.gridHeight > size.height ? `${mix(size.height, size.gridHeight, g)}px` : "";
      head.style.transform = `translate3d(-50%, calc(-50% + ${mix(size.cy, size.headY, g).toFixed(2)}px), 0)`;
      title.style.transform = `scale(${mix(1, HEADING_SCALE, g).toFixed(4)})`;

      nodes.forEach(({ root, art, label }, i) => {
        const item = items[i];
        const p = size.orbit.track(turn + i / count - layout.unwind * 0.16);
        const orbitX = size.width / 2 + p.x * item.out;
        const orbitY = size.cy + p.y * item.out;
        const slot = size.slots[i];

        const x = mix(orbitX, slot.x, item.grid);
        const y = mix(orbitY, slot.y, item.grid);
        const tilt = TILTS[i % TILTS.length];
        const rotation = mix(tilt, tilt * 0.22, item.grid) * (1 - item.lift * 0.6);
        const scale =
          mix(mix(0.55, 1, item.out), size.cell / size.art, item.grid) * (1 + item.lift * 0.08);

        root.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
        root.style.opacity = clamp(0, item.out * 1.6, 1).toFixed(3);
        art.style.transform = `rotate(${rotation.toFixed(2)}deg) scale(${scale.toFixed(4)})`;

        // Names sit under each product in the grid. Without a mouse there is
        // no hover pill, so they stay visible in the orbit too.
        const half = (size.art * mix(1, size.cell / size.art, item.grid)) / 2;
        // On phones, keep names on screen while products slip past the edge.
        const nudge = clamp(size.labelInset, x, size.width - size.labelInset) - x;
        label.style.transform = `translate3d(calc(-50% + ${nudge.toFixed(1)}px),${(half + 6).toFixed(1)}px,0)`;
        label.style.opacity = canHover.matches ? item.grid.toFixed(3) : "1";
      });
    }

    function tick(time, delta) {
      if (!inView) return;
      const dt = Math.min(delta, 50) / 1000;
      if (!isDragging && !isGrid) {
        const goal = isHeld || reduced.matches ? 0 : DRIFT;
        velocity += (goal - velocity) * (1 - Math.exp(-dt * (isHeld ? 6 : 1.7)));
        turn += velocity * dt;
      }
      render();
    }

    function arrange(toGrid) {
      isGrid = toGrid;
      velocity = 0;
      gsap.killTweensOf(items, "grid");
      gsap.killTweensOf(layout, "grid");
      const settle = () => {
        if (size.gridHeight > size.height) ScrollTrigger.refresh();
      };
      if (reduced.matches) {
        items.forEach((item) => { item.grid = toGrid ? 1 : 0; });
        layout.grid = toGrid ? 1 : 0;
        render();
        settle();
        return;
      }
      gsap.to(layout, { grid: toGrid ? 1 : 0, duration: 0.9, ease: "power3.inOut", onComplete: settle });
      gsap.to(items, {
        grid: toGrid ? 1 : 0,
        duration: 0.95,
        ease: "power3.inOut",
        stagger: 0.025,
      });
    }

    function hold(index, on) {
      isHeld = on;
      gsap.to(items[index], { lift: on ? 1 : 0, duration: 0.35, ease: "power2.out", overwrite: "auto" });
    }

    /* Drag to spin, release to throw */
    let gesture = null;
    const centreOffset = (event) => {
      const box = stage.getBoundingClientRect();
      return {
        x: event.clientX - box.left - size.width / 2,
        y: event.clientY - box.top - size.cy,
      };
    };

    function onDown(event) {
      wasDragged.current = false;
      if (isGrid || !event.isPrimary || event.button !== 0) return;
      if (event.target.closest("[data-no-drag]")) return;
      gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp, speed: 0 };
    }

    function onMove(event) {
      if (!gesture || gesture.id !== event.pointerId) return;
      const dx = event.clientX - gesture.x;
      const dy = event.clientY - gesture.y;
      if (!isDragging) {
        if (Math.hypot(dx, dy) < 6) return;
        isDragging = true;
        wasDragged.current = true;
        stage.setPointerCapture(event.pointerId);
        gsap.to(pillRef.current, { autoAlpha: 0, duration: 0.15 });
      }

      // How far the pointer moved along the track.
      const at = centreOffset(event);
      let along;
      if (event.pointerType === "touch") {
        along = at.y < 0 ? dx : -dx; // vertical swipes belong to the page
      } else {
        const angle = Math.atan2(at.y / size.ry, at.x / size.rx);
        along = -Math.sin(angle) * dx + Math.cos(angle) * dy;
      }
      const change = along / size.orbit.length;
      turn += change;

      const elapsed = Math.max(1, event.timeStamp - gesture.time) / 1000;
      gesture.speed = mix(gesture.speed, change / elapsed, 0.6);
      gesture.x = event.clientX;
      gesture.y = event.clientY;
      gesture.time = event.timeStamp;
    }

    function onUp(event) {
      if (!gesture || gesture.id !== event.pointerId) return;
      if (isDragging) {
        const stillMoving = event.timeStamp - gesture.time < 90 && !reduced.matches;
        velocity = stillMoving ? clamp(-1.1, gesture.speed, 1.1) : 0;
      }
      isDragging = false;
      gesture = null;
    }

    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);

    engine.current = { arrange, hold, isBusy: () => isDragging || isGrid, items, centreOf: (i) => {
      const box = nodes[i].root.getBoundingClientRect();
      const frame = stage.getBoundingClientRect();
      return { x: box.left - frame.left, y: box.top - frame.top };
    } };

    measure();
    const observer = new ResizeObserver(() => measure());
    observer.observe(sectionRef.current);
    observer.observe(head);
    gsap.ticker.add(tick);

    // Scrolling the page nudges the orbit along. The page is never held.
    let lastScroll = null;
    const visibility = ScrollTrigger.create({
      trigger: stage,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => { inView = self.isActive; lastScroll = null; },
      onUpdate: (self) => {
        const now = self.scroll();
        if (lastScroll !== null && !isGrid && !isDragging && !reduced.matches) {
          turn += clamp(-200, now - lastScroll, 200) * SCROLL_SPIN;
        }
        lastScroll = now;
      },
    });
    inView = visibility.isActive;

    // Entrance: products fly out from the heading and settle on the orbit.
    let entrance = null;
    if (reduced.matches) {
      items.forEach((item) => { item.out = 1; });
      layout.unwind = 0;
      render();
    } else {
      gsap.set(head, { opacity: 0 });
      entrance = gsap
        .timeline({ scrollTrigger: { trigger: stage, start: "top 62%", once: true } })
        .to(head, { opacity: 1, duration: 0.7, ease: "power1.out" }, 0)
        .to(items, { out: 1, duration: 1.25, ease: "expo.out", stagger: 0.045 }, 0.05)
        .to(layout, { unwind: 0, duration: 1.7, ease: "power3.out" }, 0.05);
    }

    // The thumbnail in the heading turns through the range.
    let flip = null;
    let flipTimer = null;
    if (!reduced.matches && thumbs.length > 1) {
      flipTimer = window.setInterval(() => {
        if (!inView || isGrid || document.hidden || !thumbRef.current) return;
        flip = gsap
          .timeline()
          .to(thumbRef.current, { rotationY: 90, duration: 0.28, ease: "power2.in" })
          .call(() => setThumb((current) => (current + 1) % thumbs.length))
          .set(thumbRef.current, { rotationY: -90 })
          .to(thumbRef.current, { rotationY: 0, duration: 0.5, ease: "power3.out" });
      }, 2200);
    }

    return () => {
      window.clearInterval(flipTimer);
      flip?.kill();
      entrance?.scrollTrigger?.kill();
      entrance?.kill();
      visibility.kill();
      observer.disconnect();
      gsap.ticker.remove(tick);
      gsap.killTweensOf(items);
      gsap.killTweensOf(layout);
      gsap.set([head, thumbRef.current].filter(Boolean), { clearProps: "opacity" });
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      engine.current = null;
    };
  }, [count, thumbs.length]);

  function changeView(next) {
    if (next === view) return;
    setView(next);
    gsap.to(pillRef.current, { autoAlpha: 0, duration: 0.15 });
    engine.current?.arrange(next === "grid");
  }

  /* ---------- Name pill ---------- */

  function showPill(index, x, y) {
    if (!engine.current || engine.current.isBusy()) return;
    setHoveredName(visibleProducts[index].name);
    gsap.set(pillRef.current, { x, y });
    gsap.to(pillRef.current, { autoAlpha: 1, duration: 0.2, overwrite: "auto" });
  }

  function hidePill() {
    gsap.to(pillRef.current, { autoAlpha: 0, duration: 0.15, overwrite: "auto" });
  }

  function pointerPosition(event) {
    const box = stageRef.current.getBoundingClientRect();
    // Keep the pill inside the stage near the right-hand edge.
    const x = Math.min(event.clientX - box.left + 16, box.width - 190);
    return [x, event.clientY - box.top + 18];
  }

  const itemEvents = (index) => ({
    onPointerEnter: (event) => {
      if (event.pointerType !== "mouse") return;
      engine.current?.hold(index, true);
      showPill(index, ...pointerPosition(event));
    },
    onPointerMove: (event) => {
      if (event.pointerType !== "mouse") return;
      const [x, y] = pointerPosition(event);
      gsap.set(pillRef.current, { x, y });
    },
    onPointerLeave: () => {
      engine.current?.hold(index, false);
      hidePill();
    },
    onFocus: (event) => {
      if (!event.currentTarget.matches(":focus-visible")) return;
      engine.current?.hold(index, true);
      const at = engine.current?.centreOf(index);
      if (at) showPill(index, clamp(8, at.x - 60, stageRef.current.offsetWidth - 190), at.y);
    },
    onBlur: () => {
      engine.current?.hold(index, false);
      hidePill();
    },
  });

  if (!count) return null;

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className="relative overflow-hidden bg-[#E8F3FB] text-[#0D293D]"
    >
      <div
        ref={stageRef}
        onClickCapture={(event) => {
          // A drag that ends on a product should not open it.
          if (!wasDragged.current) return;
          wasDragged.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}
        onDragStart={(event) => event.preventDefault()}
        className={`relative h-[clamp(620px,92svh,760px)] touch-pan-y select-none sm:h-[clamp(640px,100svh,960px)] ${view === "orbit" ? "cursor-grab active:cursor-grabbing" : ""}`}
      >
        {/* Heading */}
        <div
          ref={headRef}
          className="pointer-events-none absolute left-1/2 top-0 z-20 flex w-[min(58vw,240px)] flex-col items-center text-center sm:w-[min(62vw,900px)]"
        >
          <h2
            ref={titleRef}
            id={headingId}
            className="origin-bottom whitespace-nowrap text-[clamp(44px,12.4vw,56px)] font-semibold leading-[1.02] tracking-[-0.055em] sm:text-[clamp(56px,7vw,116px)]"
          >
            Our{" "}
            <span
              aria-hidden="true"
              className="relative -mx-[0.03em] inline-block h-[0.86em] w-[0.86em] align-[-0.13em]"
              style={{ perspective: "500px" }}
            >
              <span ref={thumbRef} className="absolute inset-0 block">
                <Image
                  src={thumbs[thumb % thumbs.length]}
                  alt=""
                  fill
                  unoptimized
                  sizes="100px"
                  draggable={false}
                  className="rotate-[-6deg] object-contain"
                />
              </span>
            </span>{" "}
            <br className="sm:hidden" />
            Products
          </h2>
          <p className="mt-3 max-w-[44ch] text-[15px] [text-wrap:balance] leading-[1.5] text-[#456075] sm:mt-4 sm:text-[17px]">
            Explore our range of industrial chemicals and raw materials.
          </p>
          <Link
            href="/products"
            data-no-drag
            className="pointer-events-auto mt-4 inline-flex h-12 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#0D293D] px-6 text-[15px] font-semibold text-white transition-colors duration-300 hover:bg-[#006EBB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006EBB] sm:mt-5"
          >
            View all products
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        {/* Products */}
        <ul className="m-0 list-none p-0">
          {visibleProducts.map((product, index) => (
            <li
              key={`${product.id}-${index}`}
              ref={(element) => { itemRefs.current[index] = element; }}
              className="absolute left-0 top-0 z-10 h-0 w-0 will-change-transform"
              style={{ opacity: 0 }}
            >
              <Link
                href={product.href}
                draggable={false}
                {...itemEvents(index)}
                className="group absolute left-0 top-0 block cursor-pointer outline-none"
              >
                <span
                  data-art
                  className="relative block rounded-[18px] group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-[#006EBB]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-[10%] -bottom-[7%] h-[17%]"
                    style={{
                      background:
                        "radial-gradient(closest-side, rgba(13,41,61,0.26), rgba(13,41,61,0.09) 58%, rgba(13,41,61,0))",
                    }}
                  />
                  <Image
                    src={product.image}
                    alt=""
                    fill
                    unoptimized
                    sizes="(max-width: 639px) 31vw, 270px"
                    draggable={false}
                    className="object-contain"
                  />
                </span>
                <span
                  data-label
                  className="absolute left-0 top-0 block text-center text-[13px] font-semibold leading-[1.25] sm:text-[16px]"
                >
                  {product.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Name of the product under the pointer */}
        <div
          ref={pillRef}
          aria-hidden="true"
          className="pointer-events-none invisible absolute left-0 top-0 z-30 whitespace-nowrap rounded-full bg-[#0D293D] px-4 py-2 text-[14px] font-semibold text-white opacity-0"
        >
          {hoveredName}
        </div>

        <p
          className={`pointer-events-none absolute bottom-8 left-8 z-20 hidden text-[14px] text-[#456075] transition-opacity duration-300 lg:block ${view === "orbit" ? "opacity-100" : "opacity-0"}`}
        >
          Drag to spin
        </p>

        {/* View switch */}
        <div
          role="group"
          aria-label="Product layout"
          data-no-drag
          className="absolute bottom-4 right-4 z-30 flex cursor-default rounded-full bg-white p-1 shadow-[0_6px_24px_-8px_rgba(13,41,61,0.35)] sm:bottom-6 sm:right-6"
        >
          <span
            aria-hidden="true"
            className={`absolute bottom-1 left-1 top-1 w-[72px] rounded-full bg-[#0D293D] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none ${view === "grid" ? "translate-x-full" : ""}`}
          />
          {[["orbit", "Orbit"], ["grid", "Grid"]].map(([value, text]) => (
            <button
              key={value}
              type="button"
              aria-pressed={view === value}
              onClick={() => changeView(value)}
              className={`relative h-10 w-[72px] cursor-pointer rounded-full text-[14px] font-semibold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006EBB] ${view === value ? "text-white" : "text-[#0D293D] hover:text-[#006EBB]"}`}
            >
              {text}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}