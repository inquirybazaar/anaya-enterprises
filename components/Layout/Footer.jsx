"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// NAVIGATION LINKS
// ==========================================

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
];

// ==========================================
// PRODUCT CATEGORIES
// ==========================================

const CATEGORIES = [
  {
    label: "Titanium Dioxide (TiO₂)",
    href: "/products/titanium-dioxide",
  },
  {
    label: "Titanium Dioxide Rutile",
    href: "/products/titanium-dioxide-rutile",
  },
  {
    label: "Lithopone",
    href: "/products/lithopone",
  },
  {
    label: "Optical Brighter",
    href: "/products/optical-brightener",
  },
  {
    label: "Caustic Soda",
    href: "/products/caustic-soda",
  },
  {
    label: "Carbon",
    href: "/products/carbon",
  },
  {
    label: "Calcium Carbonate",
    href: "/products/calcium-carbonate",
  },
];

// ==========================================
// POLICIES
// ==========================================

const POLICIES = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  {
    label: "Terms and Conditions",
    href: "/terms-and-conditions",
  },
  { label: "Shipping Policy", href: "/shipping-policy" },
  {
    label: "Refund and Returns Policy",
    href: "/refund-and-returns-policy",
  },
  { label: "Sitemap", href: "/sitemap" },
];

// ==========================================
// CONTACT DETAILS
// ==========================================

const CONTACT = {
  address: [
    "Plot No 67/2 Kh. No. 154,",
    "Village Pooth Khurd,",
    "New Delhi-110039, Delhi, India",
  ],

  emails: [
    "sales@aanyaenterprise.com",
    "info@aanyaenterprise.com",
  ],

  phones: [
    {
      label: "+91-85275 57778",
      value: "+918527557778",
    },
    {
      label: "+91-89201 09583",
      value: "+918920109583",
    },
  ],
};

const linkClass =
  "inline-block max-w-full text-[14px] leading-[1.55] text-[#F7F4EF] underline-offset-4 transition-colors duration-300 hover:text-[#D4B77D] hover:underline focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89B65] sm:text-[15px]";

// ==========================================
// FOOTER HEADING
// ==========================================

function FooterHeading({ children }) {
  return (
    <h2 className="mb-5 text-[12px] font-bold uppercase tracking-[0.18em] text-[#D4B77D] sm:mb-6 sm:text-[13px]">
      {children}
    </h2>
  );
}

// ==========================================
// REUSABLE FOOTER LINKS
// ==========================================

function FooterLinks({
  heading,
  links,
  className = "",
}) {
  return (
    <nav
      aria-label={heading}
      className={`footer-column min-w-0 ${className}`}
    >
      <FooterHeading>{heading}</FooterHeading>

      <ul className="space-y-3">
        {links.map(({ label, href }) => (
          <li key={href}>
            <Link href={href} className={linkClass}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// ==========================================
// MAIN FOOTER COMPONENT
// ==========================================

export default function Footer({
  logoSrc = "/Logo.Webp",
  copyrightYear = 2025,
  marketplaceHref = "https://dir.inquirybazaar.com",
}) {
  const footerRef = useRef(null);

  // ==========================================
  // GSAP ANIMATIONS
  // ==========================================

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        // Footer columns entrance

        gsap.from(".footer-column", {
          opacity: 0,
          y: 24,
          stagger: 0.11,
          duration: 0.75,
          ease: "power3.out",

          scrollTrigger: {
            trigger: ".footer-grid",
            start: "top 90%",
            once: true,
          },
        });

        // Reveal the copyright divider and text independently.
        // The oversized wordmark was removed from the final layout.
        const bottomTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: ".footer-bottom-group",
            start: "top 92%",
            once: true,
          },
        });

        bottomTimeline
          .from(".footer-divider", {
            scaleX: 0,
            transformOrigin: "left",
            duration: 0.65,
            ease: "power3.out",
          })
          .from(
            ".footer-bottom",
            {
              opacity: 0,
              y: 12,
              duration: 0.5,
              ease: "power3.out",
            },
            "-=0.2"
          );
      },
      footerRef
    );

    return () => mm.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      aria-label="Website footer"
      className="relative isolate flex min-h-[580px] flex-col overflow-hidden bg-[#302820] py-16 text-[#F7F4EF] sm:min-h-[640px] sm:py-12   "
    >

      {/* ==========================================
          CENTERED BACKGROUND LOGO
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex select-none items-center justify-center overflow-hidden"
      >
        <div className="relative h-[300px] w-[300px] shrink-0 opacity-[0.17] sm:h-[480px] sm:w-[480px] lg:h-[620px] lg:w-[620px] lg:opacity-[0.22] ">

          <Image
            unoptimized
            src={logoSrc}
            alt=""
            fill
            sizes="(max-width: 639px) 300px, (max-width: 1023px) 480px,  720px"
            className="object-contain"
          />

        </div>
      </div>

      {/* ==========================================
          MAIN FOOTER CONTENT
      ========================================== */}

      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-5 pt-6 sm:px-8 sm:pt-8 lg:px-12 lg:pt-10">

        {/* ==========================================
            FOUR CONTENT COLUMNS
        ========================================== */}

        <div className="footer-grid grid grid-cols-1 items-start gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-[minmax(0,0.68fr)_minmax(0,1.5fr)_minmax(0,1.15fr)_minmax(0,0.9fr)] xl:gap-x-0">

          {/* COLUMN 1 — USEFUL LINKS */}

          <FooterLinks
            heading="Useful Links"
            links={NAV_LINKS}
            className="xl:pr-7"
          />

          {/* COLUMN 2 — PRODUCT CATEGORIES */}

          <nav
            aria-label="Product categories"
            className="footer-column min-w-0 xl:border-l xl:border-[#B89B65]/35 xl:px-7"
          >
            <FooterHeading>
              Categories
            </FooterHeading>

            <div className="grid grid-cols-1 gap-x-5 gap-y-3 min-[480px]:grid-cols-[1.2fr_1fr] sm:grid-cols-1 lg:grid-cols-[1.2fr_1fr]">

              <ul className="space-y-3">
                {CATEGORIES.slice(0, 4).map(
                  ({ label, href }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className={linkClass}
                      >
                        {label}
                      </Link>
                    </li>
                  )
                )}
              </ul>

              <ul className="space-y-3">
                {CATEGORIES.slice(4).map(
                  ({ label, href }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className={linkClass}
                      >
                        {label}
                      </Link>
                    </li>
                  )
                )}
              </ul>

            </div>
          </nav>

          {/* COLUMN 3 — CONTACT DETAILS */}

          <div className="footer-column min-w-0 xl:border-l xl:border-[#B89B65]/35 xl:px-7">

            <FooterHeading>
              Contact Details
            </FooterHeading>

            <address className="flex flex-col gap-4 not-italic">

              {/* Address */}

              <div className="text-[14px] leading-[1.65] text-[#F7F4EF] sm:text-[15px]">

                {CONTACT.address.map((line) => (
                  <p key={line}>{line}</p>
                ))}

              </div>

              {/* Email */}

              <div className="flex flex-col items-start gap-1.5">

                {CONTACT.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className={`${linkClass} break-all`}
                  >
                    {email}
                  </a>
                ))}

              </div>

              {/* Phone Numbers */}

              <div className="flex flex-col items-start gap-1.5">

                {CONTACT.phones.map((phone) => (
                  <a
                    key={phone.value}
                    href={`tel:${phone.value}`}
                    className={linkClass}
                  >
                    {phone.label}
                  </a>
                ))}

              </div>

            </address>
          </div>

          {/* COLUMN 4 — POLICIES */}

          <FooterLinks
            heading="Policies"
            links={POLICIES}
            className="xl:border-l xl:border-[#B89B65]/35 xl:pl-7"
          />

        </div>

        {/* ==========================================
            COPYRIGHT — STAYS AT THE BOTTOM
        ========================================== */}

        <div className="footer-bottom-group mt-auto pt-12 sm:pt-16 lg:pt-20">

          <div
            aria-hidden="true"
            className="footer-divider h-px w-full bg-[#B89B65]/80"
          />

          {/* ==========================================
              COPYRIGHT AND WEBSITE CREDIT
          ========================================== */}

          <div className="footer-bottom flex flex-col gap-2 pt-5 text-[12px] leading-[1.65] text-[#EDE5D8] sm:text-[13px] lg:flex-row lg:items-center lg:justify-between">

            <p>
              Copyright © {copyrightYear} Aanya Enterprises.
              All Right Reserved.
            </p>

            <p>
              Website Designed By Inquiry Bazaar Pvt. Ltd.{" "}

              <a
                href={marketplaceHref}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 transition-colors duration-300 hover:text-[#D4B77D] hover:underline"
              >
                B2B Marketplace
              </a>
            </p>

          </div>
        </div>

      </div>

    </footer>
  );
}
