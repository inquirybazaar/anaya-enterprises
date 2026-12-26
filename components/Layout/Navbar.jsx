"use client";

import { Suspense, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import gsap from "gsap";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact", href: "/contact" },
];

const isActive = (pathname, href) =>
  href === "/" ? pathname === "/" : pathname === href || pathname?.startsWith(href + "/");

// usePathname() suspends while prerendering routes with unknown params
// (e.g. /products/[slug]), so only these small components read it, each inside
// <Suspense>. The rest of the navbar stays in the prerendered HTML.
function WithPathname({ children }) {
  return children(usePathname());
}

function CloseOnNavigate({ onNavigate }) {
  const pathname = usePathname();
  useEffect(() => {
    onNavigate(false);
  }, [pathname, onNavigate]);
  return null;
}

export default function Navbar({
  overlay = false,
  logoSrc = "/Logo.webp",
  quoteHref = "/contact",
}) {
  const headerRef = useRef(null);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);
  const menuId = useId();
  const [menuOpen, setMenuOpen] = useState(false);

  // Independent navbar entrance animation.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(headerRef.current, {
        y: -25,
        autoAlpha: 0,
        duration: 0.75,
        ease: "power3.out",
      });
    });
    return () => mm.revert();
  }, []);

  useLayoutEffect(() => {
    if (!menuOpen || !menuRef.current) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(menuRef.current, {
        y: -8,
        autoAlpha: 0,
        duration: 0.28,
        ease: "power2.out",
      });
    });
    return () => mm.revert();
  }, [menuOpen]);

  // Close on Escape, outside click, or desktop resize.
  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const closeOnOutside = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutside);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutside);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  const renderDesktopLinks = (pathname) =>
    NAV_LINKS.map((link) => (
      <Link
        key={link.href}
        href={link.href}
        aria-current={isActive(pathname, link.href) ? "page" : undefined}
        className={`group relative whitespace-nowrap py-2 text-sm md:text-lg font-medium transition-colors hover:text-[#8E6B35] ${
          isActive(pathname, link.href) ? "text-[#8E6B35]" : "text-[#302820]"
        }`}
      >
        {link.name}
        <span
          aria-hidden="true"
          className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#B89B65] transition-transform duration-300 group-hover:scale-x-100 ${
            isActive(pathname, link.href) ? "scale-x-100" : "scale-x-0"
          }`}
        />
      </Link>
    ));

  const renderMobileLinks = (pathname) =>
    NAV_LINKS.map((link) => (
      <Link
        key={link.href}
        href={link.href}
        aria-current={isActive(pathname, link.href) ? "page" : undefined}
        onClick={() => setMenuOpen(false)}
        className={`block rounded-xl px-4 py-3 font-medium transition-colors hover:bg-[#EDE5D8] ${
          isActive(pathname, link.href) ? "bg-[#EDE5D8] text-[#8E6B35]" : "text-[#302820]"
        }`}
      >
        {link.name}
      </Link>
    ));

  return (
    <div
      className={`z-50 w-full px-2 sm:px-3 lg:px-4 ${
        overlay
          ? "pointer-events-none fixed inset-x-0 top-0 pt-2 sm:pt-3 lg:pt-4"
          : "sticky top-0 bg-[#F7F4EF] py-3 lg:py-2"
      }`}
    >
      <div className={`mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-[5%] ${
        overlay ? "pt-0" : ""
      }`}>
        <header ref={headerRef} className="pointer-events-auto relative">
          <Suspense fallback={null}>
            <CloseOnNavigate onNavigate={setMenuOpen} />
          </Suspense>
          <div className="flex  items-center justify-between gap-4 rounded-full bg-[#FCFAF6] px-4 py-3 md:py-1 text-[#302820] shadow-[0_8px_30px_rgba(0,0,0,0.08)] sm:px-6 xl:px-8">

            {/* Logo */}
            <Link href="/" aria-label="Aanya Enterprises home" className="relative block h-10 w-[130px] shrink-0 md:h-17 sm:w-[185px]">
              <Image
                unoptimized
                src={logoSrc}
                alt="Aanya Enterprises"
                height={100}
                width={100}
                className="object-cover h-auto object-left"
              />
            </Link>

            {/* Desktop navigation */}
            <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-9">
              <Suspense fallback={renderDesktopLinks(null)}>
                <WithPathname>{renderDesktopLinks}</WithPathname>
              </Suspense>
            </nav>

            {/* Desktop CTA */}
            <Link
              href={quoteHref}
              className="group hidden shrink-0 items-center gap-2 rounded-full bg-[#B89B65] px-5 py-3 text-sm md:text-base font-bold text-[#302820] transition-colors hover:bg-[#D0B983] lg:flex"
            >
              Get a Quote
              <ArrowUpRight size={16} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>

            {/* Mobile toggle */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls={menuId}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#E4DDD3] text-[#302820] lg:hidden"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Mobile dropdown */}
          <nav
            ref={menuRef}
            id={menuId}
            hidden={!menuOpen}
            aria-label="Mobile navigation"
            className="absolute inset-x-0 top-full mt-3 rounded-[20px] border border-[#E4DDD3] bg-[#FCFAF6] p-3 text-[#302820] shadow-xl lg:hidden"
          >
            <Suspense fallback={renderMobileLinks(null)}>
              <WithPathname>{renderMobileLinks}</WithPathname>
            </Suspense>
            <Link
              href={quoteHref}
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex items-center justify-between rounded-xl bg-[#B89B65] px-4 py-3 font-bold text-[#302820]"
            >
              Get a Quote <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </nav>
        </header>
      </div>
    </div>
  );
}
