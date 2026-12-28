"use client";

import { useId, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Use the transparent PNG/WebP product cutouts already in your website.
const PRODUCTS = [
    { id: "wax", name: "Wax", image: "/categories/wax.png", href: "/products/wax" },
    { id: "titanium-dioxide", name: "Titanium Dioxide", image: "/categories/titanium.png", href: "/products/titanium-dioxide", featured: true },
    { id: "lithopone", name: "Lithopone", image: "/categories/lithopone.png", href: "/products/lithopone" },
    { id: "optical-brightener", name: "Optical Brightener", image: "/categories/ob.png", href: "/products/optical-brightener" },
    { id: "calcium-carbonate", name: "Calcium Carbonate", image: "/categories/calcium.png", href: "/products/calcium-carbonate" },
    { id: "barium", name: "Barium", image: "/categories/titanium.png", href: "/products/barium" },
    { id: "aluminium-powder", name: "Aluminium Powder", image: "/categories/aluminium-powder.png", href: "/products/aluminium-powder" },
    { id: "aluminium-powder", name: "Aluminium Powder", image: "/categories/aluminium-powder.png", href: "/products/aluminium-powder" },
    { id: "aluminium-powder", name: "Aluminium Powder", image: "/categories/aluminium-powder.png", href: "/products/aluminium-powder" },
];

function ProductCard({ product, index, total }) {
    const remainder = total % 3;
    const isLastRow = index >= total - remainder;
    const placement = isLastRow && remainder === 1
        ? "lg:col-start-3"
        : isLastRow && remainder === 2
            ? (index === total - 2 ? "lg:col-start-2" : "lg:col-start-4")
            : "";
    return (
        <article data-product-card data-row={Math.floor(index / 3)} className={`relative min-w-0 snap-start lg:col-span-2 ${placement}`}>
            <Link
                href={product.href}
                className={`group relative isolate flex h-full flex-col overflow-hidden rounded-[22px] border p-5 sm:p-6  transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#006EBB] ${product.featured ? "border-[#A7D9FA] bg-[#D9EFFF] hover:bg-[#C9E8FF]" : "border-transparent bg-[#F1F8FC] hover:border-[#B9DFF8] hover:bg-[#EAF6FF]"}`}
            >
                {/* Curved blue background belongs to the card, not the image. */}
                <div aria-hidden="true" className={`pointer-events-none absolute -bottom-[40%] -left-[40%] -z-10 h-[74%] w-[190%] -rotate-12 rounded-[50%] ${product.featured ? "bg-[#BDE4FF]" : "bg-[#D2EBFC]"}`} />

                <div className="relative mx-auto aspect-[4/4] w-full max-w-[370px]">
                    <Image
                        src={product.image}
                        alt={`${product.name} product packaging`}
                        unoptimized
                        fill
                        sizes="(max-width: 639px) 65vw, (max-width: 1023px) 30vw, 270px"
                        className="object-cover drop-shadow-[0_8px_7px_rgba(13,41,61,0.09)] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.05]"
                    />
                </div>

                {/* Product name underneath the image */}
                <div className="relative mt-4 flex min-h-[60px] flex-1 items-end justify-between gap-3">
                    <h3 className="break-words text-[20px] font-bold leading-[1.18] tracking-[-0.025em] text-[#0D293D] lg:text-[clamp(22px,2.1vw,30px)]">
                        {product.name}
                    </h3>
                    <ArrowUpRight size={20} aria-hidden="true" className="ml-auto shrink-0 text-[#006EBB] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                </div>
            </Link>
        </article>
    );
}

export default function CenterOutProducts({ products = PRODUCTS, limit }) {
    const visibleProducts = typeof limit === "number" ? products.slice(0, Math.max(0, limit)) : products;
    const headingId = useId();
    const sectionRef = useRef(null);
    const gridRef = useRef(null);
    const animationsRef = useRef(new Map());

    useLayoutEffect(() => {
        const mm = gsap.matchMedia();

        // Animate each three-card row when it enters the viewport.
        mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
            const grid = gridRef.current;
            if (!grid) return;

            const cards = Array.from(grid.querySelectorAll("[data-product-card]"));
            const centerOf = (card) => card.offsetLeft + card.offsetWidth / 2;
            const animations = animationsRef.current;

            for (let start = 0; start < cards.length; start += 3) {
                const row = cards.slice(start, start + 3);
                const rowIndex = Math.floor(start / 3);
                const centerCard = row[Math.floor(row.length / 2)];

                gsap.set(row, { opacity: 0 });
                gsap.set(centerCard, { zIndex: 3 });

                const tl = gsap.timeline({
                    defaults: { ease: "power3.out" },
                    scrollTrigger: {
                        trigger: centerCard,
                        start: "top 85%",
                        once: true,
                        invalidateOnRefresh: true,
                    },
                    onComplete: () => gsap.set(row, { clearProps: "transform,opacity,zIndex" }),
                });

                animations.set(rowIndex, tl);

                // Center card enters before its neighbours.
                tl.fromTo(centerCard,
                    { opacity: 0, y: 24, scale: 0.84 },
                    { opacity: 1, y: 0, scale: 1, duration: 0.65 },
                    0
                );

                // Both side cards slide out from the center simultaneously.
                row.filter((card) => card !== centerCard).forEach((card) => {
                    tl.fromTo(card,
                        { x: () => centerOf(centerCard) - centerOf(card), opacity: 0, y: 12, scale: 0.8 },
                        { x: 0, opacity: 1, y: 0, scale: 1, duration: 0.95 },
                        0.55
                    );
                });
            }

            return () => animations.clear();
        }, sectionRef);

        return () => mm.revert();
    }, [products, limit]);

    return (
        <section ref={sectionRef} aria-labelledby={headingId} className="overflow-hidden bg-white px-4 py-10 sm:px-0sm:py-12 xl:px-8">
            <div className="mx-auto max-w-[1440px]">
                <header className="mb-8 text-center sm:mb-10">
                    <h2 id={headingId} className="text-[clamp(34px,4.1vw,64px)] font-bold leading-[1.08] tracking-[-0.045em] text-[#0D293D]">
                        Our Products
                    </h2>
                    <p className="mx-auto mt-3 max-w-[620px] text-[15px] leading-relaxed text-[#526476] sm:text-[17px]">
                        Explore our range of industrial chemicals and raw materials.
                    </p>
                </header>

                <div
                    ref={gridRef}
                    onFocusCapture={(event) => {
                        const card = event.target.closest("[data-product-card]");
                        const tl = card && animationsRef.current.get(Number(card.dataset.row));
                        if (tl && tl.progress() < 1) tl.progress(1);
                    }}
                    className="relative grid auto-cols-[minmax(168px,70%)] grid-flow-col gap-4 overflow-x-auto overscroll-x-contain scroll-smooth snap-x snap-mandatory pb-4 [scrollbar-width:thin] sm:auto-cols-[44%] lg:auto-cols-auto lg:grid-flow-row lg:grid-cols-6 lg:gap-5 lg:overflow-visible lg:pb-0 lg:snap-none"
                >
                    {visibleProducts.map((product, index) => (
                        <ProductCard key={product.id} product={product} index={index} total={visibleProducts.length} />
                    ))}
                </div>

                <div className="mt-7 flex justify-center sm:mt-9">
                    <Link href="/products" className="group inline-flex items-center gap-2 rounded-md px-4 py-2 text-[16px] font-semibold text-[#006EBB] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0096FF]">
                        View all products
                        <ArrowRight size={19} aria-hidden="true" className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
