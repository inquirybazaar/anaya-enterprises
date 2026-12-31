"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaHome, FaIdBadge, FaBoxes, FaMailBulk, FaPhoneAlt } from "react-icons/fa";
import { contact } from "@/data/content";
import { categoryList, catalogue } from "@/data/products";
import { handleCallClick } from "@/lib/track";

const itemCls =
  "flex h-16 flex-col items-center justify-end gap-1 pb-2 text-[12px] max-[360px]:text-[11px] font-medium leading-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand";

const SHEET_ANIMATION_MS = 220;

function Item({ href, label, Icon, active }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`${itemCls} ${active ? "text-brand" : "text-black"}`}
    >
      <Icon size={22} aria-hidden="true" />
      <span className="whitespace-nowrap">{label}</span>
    </Link>
  );
}

// Bottom menu bar, phones only (below the md breakpoint).
export default function MobileBottomBar() {
  const pathname = usePathname();
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const [query, setQuery] = useState("");
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const closeBtnRef = useRef(null);
  const closeTimer = useRef(null);

  // Category and product pages live at /<slug>, so they count as "Products" too.
  const productsActive =
    pathname === "/products" ||
    [...categoryList, ...catalogue].some((entry) => pathname === `/${entry.slug}`);

  const showSearch = categoryList.length > 8;
  const filtered = query.trim()
    ? categoryList.filter((c) =>
        c.name.toLowerCase().includes(query.trim().toLowerCase())
      )
    : categoryList;

  const openSheet = () => {
    clearTimeout(closeTimer.current);
    setQuery("");
    setMounted(true);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => setShown(true))
    );
  };

  const closeSheet = useCallback((restoreFocus = true) => {
    setShown(false);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      setMounted(false);
      if (restoreFocus) triggerRef.current?.focus();
    }, SHEET_ANIMATION_MS);
  }, []);

  // lock page scroll while the sheet is open
  useEffect(() => {
    if (!mounted) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mounted]);

  // move focus into the sheet on open
  useEffect(() => {
    if (shown) closeBtnRef.current?.focus();
  }, [shown]);

  // Escape to close + simple focus trap
  useEffect(() => {
    if (!mounted) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        closeSheet();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll(
        'button, a[href], input, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mounted, closeSheet]);

  // if the screen grows to desktop size, drop the sheet immediately
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => {
      if (e.matches) {
        clearTimeout(closeTimer.current);
        setShown(false);
        setMounted(false);
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // Close sheet when route changes
  useEffect(() => {
    if (mounted) closeSheet(false);
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  const goToCategory = (slug) => {
    closeSheet(false);
    setTimeout(() => {
      router.push(`/${slug}`);
    }, SHEET_ANIMATION_MS + 20);
  };

  return (
    <>
      <nav
        aria-label="Quick links"
        className="fixed inset-x-0 bottom-0 z-40 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(15,37,87,0.14)] md:hidden"
      >
        <ul className="grid grid-cols-5">
          <li>
            <Item href="/" label="Home" Icon={FaHome} active={pathname === "/"} />
          </li>
          <li>
            <Item
              href="/about"
              label="About Us"
              Icon={FaIdBadge}
              active={pathname === "/about"}
            />
          </li>
          <li>
            <button
              ref={triggerRef}
              type="button"
              onClick={openSheet}
              aria-haspopup="dialog"
              aria-expanded={mounted}
              aria-current={productsActive ? "page" : undefined}
              className={`${itemCls} relative ${productsActive ? "text-brand" : "text-black"}`}
            >
              <span className="absolute -top-5 grid h-14 w-14 place-items-center rounded-full bg-[#ffcc00] text-black shadow-[0_4px_12px_rgba(15,37,87,0.22)]">
                <FaBoxes size={24} aria-hidden="true" />
              </span>
              <span className="text-[13px] max-[360px]:text-[11px]">Products</span>
            </button>
          </li>
          <li>
            <Item
              href="/contact"
              label="Contact Us"
              Icon={FaMailBulk}
              active={pathname === "/contact"}
            />
          </li>
          <li>
            <a
              href={`tel:${contact.phoneHref}`}
              onClick={() => handleCallClick({ source: "website" })}
              className={`${itemCls} text-black`}
            >
              <FaPhoneAlt size={20} aria-hidden="true" />
              <span className="whitespace-nowrap">Call Now</span>
            </a>
          </li>
        </ul>
      </nav>

      {/* Category bottom sheet – same pattern as CategorySlider */}
      {mounted && (
        <div className="fixed inset-0 z-[60] md:hidden">
          {/* backdrop */}
          <div
            onClick={() => closeSheet()}
            aria-hidden="true"
            className={
              "absolute inset-0 bg-navy/45 backdrop-blur-[2px] transition-opacity duration-200 motion-reduce:transition-none " +
              (shown ? "opacity-100" : "opacity-0")
            }
          />

          {/* panel */}
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Browse categories"
            className={
              "absolute inset-x-0 bottom-0 flex max-h-[82dvh] flex-col rounded-t-3xl bg-white shadow-[0_-20px_48px_-16px_rgba(15,29,74,0.35)] transition-transform duration-[220ms] ease-out motion-reduce:transition-none " +
              (shown ? "translate-y-0" : "translate-y-full")
            }
          >
            {/* grab handle */}
            <div className="flex justify-center pt-2.5" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-[#d5ddef]" />
            </div>

            {/* header */}
            <div className="flex items-center justify-between gap-3 px-5 pb-3 pt-3">
              <div>
                <h2 className="text-[17px] font-bold leading-tight text-navy">
                  Browse categories
                </h2>
                <p className="mt-0.5 text-[12.5px] text-navy/55">
                  {categoryList.length} categories
                </p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => closeSheet()}
                aria-label="Close"
                className="grid h-10 w-10 place-items-center rounded-xl border border-[#e3e9f6] bg-white text-navy transition active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="h-4 w-4"
                >
                  <path d="M5 5l10 10M15 5L5 15" />
                </svg>
              </button>
            </div>

            {/* search (only when the list is long) */}
            {showSearch && (
              <div className="px-5 pb-3">
                <label className="relative block">
                  <span className="sr-only">Search categories</span>
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40"
                  >
                    <circle cx="9" cy="9" r="5.5" />
                    <path d="M13.5 13.5L17 17" />
                  </svg>
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search categories"
                    className="h-11 w-full rounded-xl border border-[#e3e9f6] bg-[#f1f5fc] pl-10 pr-3 text-[16px] text-navy placeholder:text-navy/40 focus:border-brand/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/20"
                  />
                </label>
              </div>
            )}

            {/* All products shortcut */}
            <div className="px-3 pb-1">
              <Link
                href="/products"
                onClick={() => closeSheet(false)}
                className="flex min-h-[48px] items-center gap-3 rounded-xl bg-[#f1f5fc] px-3 py-2.5 text-[15px] font-semibold text-navy transition active:bg-brand/10"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-white text-brand shadow-sm ring-1 ring-[#e3e9f6]">
                  <FaBoxes size={16} />
                </span>
                <span className="flex-1">All products</span>
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 text-navy/40"
                >
                  <path d="M4 10h12M11 5l5 5-5 5" />
                </svg>
              </Link>
            </div>

            {/* category list */}
            <ul className="min-h-0 flex-1 overflow-y-auto overscroll-contain border-t border-[#eef2fa] px-3 py-2 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {filtered.length === 0 && (
                <li className="px-3 py-10 text-center text-[14px] text-navy/55">
                  No categories match “{query.trim()}”.
                </li>
              )}

              {filtered.map((c) => {
                const isActive =
                  pathname === `/${c.slug}` ||
                  pathname.startsWith(`/${c.slug}/`);
                return (
                  <li key={c.slug}>
                    <button
                      type="button"
                      onClick={() => goToCategory(c.slug)}
                      aria-current={isActive ? "true" : undefined}
                      className={
                        "flex w-full min-h-[52px] items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[15px] font-semibold transition-colors active:bg-[#f1f5fc] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand " +
                        (isActive ? "bg-brand/[0.07] text-brand" : "text-navy")
                      }
                    >
                      <span className="min-w-0 flex-1 break-words leading-snug">
                        {c.name}
                      </span>
                      <span
                        className={
                          "grid h-6 min-w-6 shrink-0 place-items-center rounded-lg px-1.5 text-[11px] font-extrabold ring-1 " +
                          (isActive
                            ? "bg-brand text-white ring-brand"
                            : "bg-[#f1f5fc] text-navy/70 ring-[#e3e9f6]")
                        }
                      >
                        {c.count}
                      </span>
                      {isActive && (
                        <span className="grid h-5 w-5 shrink-0 place-items-center">
                          <svg
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-4 w-4 text-brand"
                          >
                            <path d="M4 10.5l4 4 8-9" />
                          </svg>
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}