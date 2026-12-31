"use client";

import { Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Headset,
} from "lucide-react";
import { PRODUCTS as SHOP_PRODUCTS } from "../../libs/products";

const CATEGORIES = [
  { label: "All Products", value: "all" },
  { label: "Titanium", value: "titanium-dioxide" },
  { label: "Wax", value: "wax" },
  { label: "OB", value: "ob" },
  { label: "Lithopone", value: "lithopone" },
  { label: "Calcium", value: "calcium" },
  { label: "Barium", value: "barium" },
  { label: "Aluminium Powder", value: "aluminium-powder" },
];

const PAGE_SIZE = 12;

// products.js has no descriptions, so each category shares one.
const DESCRIPTIONS = {
  "titanium-dioxide":
    "White pigment for paints, plastics, coatings, inks and other industrial applications.",
  ob: "Optical brighteners for plastics, textiles, paper and detergents.",
  lithopone:
    "A versatile white pigment used in paints, plastics, rubber and inks.",
  calcium:
    "Industrial filler for coatings, plastics, rubber, paper and adhesives.",
};

// Categories that have no items in products.js yet.
const EXTRA_PRODUCTS = [
  {
    id: "wax",
    title: "Wax",
    category: "wax",
    description:
      "Industrial waxes for coatings, printing, packaging and PVC applications.",
    image: "/categories/wax.png",
    href: "/products/wax",
  },
  {
    id: "barium",
    title: "Barium",
    category: "barium",
    description:
      "Barium compounds for coatings, plastics and other industrial applications.",
    image: "/categories/barium.png",
    href: "/products/barium",
  },
  {
    id: "aluminium-powder",
    title: "Aluminium Powder",
    category: "aluminium-powder",
    description:
      "Metallic powder for suitable industrial coatings and other specialist applications.",
    image: "/categories/aluminium-powder.png",
    href: "/products/aluminium-powder",
  },
];

const PRODUCTS = [
  ...SHOP_PRODUCTS.map((product) => ({
    ...product,
    title: product.name.join(" "),
    description: DESCRIPTIONS[product.category],
  })),
  ...EXTRA_PRODUCTS,
];

function ProductsHero() {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".hero-breadcrumb", {
            autoAlpha: 0,
            y: 12,
            duration: 0.45,
          })
          .from(
            ".hero-title",
            { yPercent: 105, duration: 0.9, ease: "power4.out" },
            "-=0.2"
          )
          .from(
            ".hero-description",
            { autoAlpha: 0, y: 18, duration: 0.65 },
            "-=0.5"
          )
          .from(
            ".hero-product-image",
            { autoAlpha: 0, x: 32, duration: 1 },
            "-=0.75"
          );
      },
      heroRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      aria-labelledby="products-heading"
      className="relative isolate overflow-hidden pt-20 bg-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[8%] -top-[50%] -z-10 h-[185%] w-[65%] rounded-full bg-soft/65"
      />

      <div className="mx-auto grid max-w-[1600px] items-center gap-3 px-5 pb-5 pt-10 sm:px-8 lg:min-h-[340px] lg:grid-cols-[0.85fr_1.15fr] lg:gap-8 lg:px-[5%] lg:py-8">
        {/* Hero text */}
        <div>
          <nav
            aria-label="Breadcrumb"
            className="hero-breadcrumb mb-5 flex flex-wrap items-center gap-2 text-sm font-medium text-muted"
          >
            <Link
              href="/"
              className="transition-colors hover:text-ink"
            >
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-gold-dark">
              Products
            </span>
          </nav>

          <div className="overflow-hidden pb-2">
            <h1
              id="products-heading"
              className="hero-title text-[clamp(42px,5vw,72px)] font-bold leading-[1.02] tracking-[-0.055em] text-ink"
            >
              Our Products
            </h1>
          </div>

          <p className="hero-description mt-3 max-w-[480px] text-[15px] leading-[1.7] text-muted sm:text-lg">
            Explore our range of industrial chemicals and raw materials.
          </p>
        </div>

        {/* Combined transparent product image */}
        <div className="hero-product-image relative mx-auto h-[220px] w-full max-w-[740px] sm:h-[280px] lg:h-[330px]">
          <Image
            unoptimized
            src="/allproducts.webp"
            alt="KRONOS Titanium Dioxide, CALPURE Calcium Carbonate and SILVERSTAR Lithopone"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 1023px) 95vw, 54vw"
            className="object-contain object-center lg:object-right"
          />
        </div>
      </div>
    </section>
  );
}

function EnquiryCard() {
  return (
    <aside
      aria-labelledby="product-enquiry-heading"
      className="min-w-0 md:sticky md:top-28"
    >
      <div className="relative isolate overflow-hidden rounded-[20px] bg-[#b17f1c] p-6 text-white sm:p-7">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-white/40 text-white">
          <Headset size={31} strokeWidth={1.6} aria-hidden="true" />
        </div>

        <h2
          id="product-enquiry-heading"
          className="text-[clamp(24px,2.3vw,30px)] font-bold leading-[1.2] tracking-[-0.035em]"
        >
          Can’t find the product you need?
        </h2>

        <div aria-hidden="true" className="mt-4 h-0.5 w-9 bg-white" />

        <p className="mt-4 text-[15px] leading-[1.75] text-white">
          Tell us your required grade, specification or quantity.
          We’ll help you find the right material.
        </p>

        <Link
          href="/contact"
          className="group mt-7 flex w-full items-center justify-between gap-3 rounded-lg bg-white px-5 py-3.5 text-sm font-bold text-black transition-colors hover:bg-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Contact Us
          <ArrowRight
            size={19}
            aria-hidden="true"
            className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
          />
        </Link>
      </div>
    </aside>
  );
}

function CategorySlider({ active, onSelect }) {
  const sliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const updateArrows = () => {
      const maximum = slider.scrollWidth - slider.clientWidth;
      setCanScrollLeft(slider.scrollLeft > 2);
      setCanScrollRight(slider.scrollLeft < maximum - 2);
    };

    updateArrows();

    const observer = new ResizeObserver(updateArrows);
    observer.observe(slider);
    slider.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);

    return () => {
      observer.disconnect();
      slider.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, []);

  // Bring the selected button into view, e.g. when arriving from a category card.
  useEffect(() => {
    const slider = sliderRef.current;
    const button = slider?.querySelector('[aria-pressed="true"]');
    if (!button) return;

    const sliderBox = slider.getBoundingClientRect();
    const buttonBox = button.getBoundingClientRect();
    slider.scrollLeft +=
      buttonBox.left - sliderBox.left - (sliderBox.width - buttonBox.width) / 2;
  }, [active]);

  const scrollByDirection = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    slider.scrollBy({
      left: direction * Math.max(160, slider.clientWidth * 0.65),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const arrowClass =
    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/50 bg-[#123F6E] text-white transition-colors hover:bg-[#123F6E] hover:text-white disabled:cursor-default disabled:bg-surface disabled:text-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  return (
    <div
      className="mb-6 flex min-w-0 items-center gap-2 sm:gap-3"
      role="group"
      aria-label="Filter products by category"
    >
      <button
        type="button"
        aria-label="Scroll categories left"
        disabled={!canScrollLeft}
        onClick={() => scrollByDirection(-1)}
        className={arrowClass}
      >
        <ArrowLeft size={17} aria-hidden="true" />
      </button>

      <div
        ref={sliderRef}
        className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto py-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {CATEGORIES.map(({ label, value }) => (
          <button
            key={value}
            type="button"
            aria-pressed={active === value}
            aria-controls="products-grid"
            onClick={() => onSelect(value)}
            className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2.5 text-[13px] font-semibold leading-none transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-5 sm:text-sm ${
              active === value
                ? "border-primary bg-[#123F6E] text-white"
                : "border-primary/70 bg-surface text-ink hover:bg-soft"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <button
        type="button"
        aria-label="Scroll categories right"
        disabled={!canScrollRight}
        onClick={() => scrollByDirection(1)}
        className={arrowClass}
      >
        <ArrowRight size={17} aria-hidden="true" />
      </button>
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <Link
      data-product-card
      href={product.href}
      className="group flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-tint bg-surface transition-colors duration-300 hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      {/* Square image area: the whole photo is visible, nothing sits on top */}
      <div className="relative aspect-square w-full overflow-hidden">
        <Image
          unoptimized
          src={product.image}
          alt=""
          fill
          sizes="(max-width: 479px) 90vw, (max-width: 1279px) 45vw, 25vw"
          className="object-contain object-center transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
      </div>

      {/* Name sits below the image */}
      <div className="relative flex flex-1 items-center justify-between gap-3 border-t border-tint bg-surface p-4">
        <h2 className="min-w-0 text-[clamp(16px,1.3vw,19px)] font-bold leading-[1.3] tracking-[-0.02em] text-ink">
          {product.title}
        </h2>
        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#123F6E] text-white transition-colors duration-300 group-hover:bg-[#123F6E]"
        >
          <ArrowUpRight size={19} strokeWidth={2} />
        </span>
      </div>
    </Link>
  );
}

function ProductCatalogue() {
  const router = useRouter();
  const pathname = usePathname();
  const requested = useSearchParams().get("category");

  // The URL decides the filter: /products?category=wax
  const activeCategory = CATEGORIES.some(({ value }) => value === requested)
    ? requested
    : "all";

  const [paging, setPaging] = useState({ category: "all", count: PAGE_SIZE });
  const visibleCount =
    paging.category === activeCategory ? paging.count : PAGE_SIZE;
  const gridRef = useRef(null);
  const animateFromRef = useRef(0);

  const filteredProducts =
    activeCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeCategory);
  const visibleProducts = filteredProducts.slice(0, visibleCount);

  const selectCategory = (value) => {
    animateFromRef.current = 0;
    setPaging({ category: value, count: PAGE_SIZE });
    router.replace(value === "all" ? pathname : `${pathname}?category=${value}`, {
      scroll: false,
    });
  };

  const loadMore = () => {
    animateFromRef.current = visibleCount;
    setPaging({ category: activeCategory, count: visibleCount + PAGE_SIZE });
  };

  // Animate only the cards that are new after a filter change or "Load more".
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const cards = gridRef.current?.querySelectorAll("[data-product-card]");
        if (!cards?.length) return;
        const newCards = Array.from(cards).slice(animateFromRef.current);

        gsap.fromTo(
          newCards,
          { y: 22, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.5,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          }
        );
      },
      gridRef
    );

    return () => mm.revert();
  }, [activeCategory, visibleCount]);

  return (
    <section aria-label="Product catalogue" className="py-8 sm:py-12 ">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-start gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,270px)_minmax(0,1fr)] lg:gap-6 lg:px-[4%] xl:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">

        {/* Left enquiry card; displayed below products on mobile. */}
        <div className="order-2 min-w-0 self-stretch lg:order-1">
          <EnquiryCard />
        </div>

        {/* Right catalogue */}
        <div className="order-1 min-w-0 lg:order-2">
          <CategorySlider
            active={activeCategory}
            onSelect={selectCategory}
          />

          <p role="status" aria-live="polite" className="sr-only">
            {visibleProducts.length} of {filteredProducts.length} products shown
          </p>

          <div
            id="products-grid"
            ref={gridRef}
            className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 xl:grid-cols-3"
          >
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}

            {filteredProducts.length === 0 && (
              <div className="col-span-full rounded-2xl border border-soft bg-surface p-8 text-center">
                <p className="font-semibold">No products found in this category.</p>
                <button
                  type="button"
                  onClick={() => selectCategory("all")}
                  className="mt-4 rounded-lg bg-[#123F6E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#123F6E]"
                >
                  Show All Products
                </button>
              </div>
            )}
          </div>

          {visibleProducts.length < filteredProducts.length && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={loadMore}
                className="rounded-full bg-[#123F6E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#123F6E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Load More ({filteredProducts.length - visibleProducts.length})
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default function AllProductsPage() {
  return (
    <main className="bg-white text-ink">
      <ProductsHero />

      {/* useSearchParams needs a Suspense boundary in the App Router */}
      <Suspense fallback={<div className="min-h-[600px]" />}>
        <ProductCatalogue />
      </Suspense>
    </main>
  );
}