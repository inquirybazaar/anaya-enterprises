"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// ================= NAVIGATION =================

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
];

// ================= CATEGORIES =================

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

// ================= POLICIES =================

const POLICIES = [
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
  },
  {
    label: "Terms and Conditions",
    href: "/terms-and-conditions",
  },
  {
    label: "Shipping Policy",
    href: "/shipping-policy",
  },
  {
    label: "Refund and Returns Policy",
    href: "/refund-and-returns-policy",
  },
  {
    label: "Sitemap",
    href: "/sitemap",
  },
];

// ================= CONTACT =================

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
  "inline-block text-[14px] leading-[1.65] text-[#E1EDF6] underline-offset-4 transition-colors duration-300 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

// ================= FOOTER HEADING =================

function FooterHeading({ children }) {
  return (
    <h2 className="mb-3 text-[15px] font-semibold text-white sm:mb-4">
      {children}
    </h2>
  );
}

// ================= REUSABLE LINKS =================

function FooterLinks({ heading, links }) {
  return (
    <nav
      aria-label={heading}
      className="footer-reveal min-w-0"
    >
      <FooterHeading>{heading}</FooterHeading>

      <ul className="space-y-1.5">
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

// ================= MAIN FOOTER =================

export default function Footer({
  copyrightYear = 2025,
  marketplaceHref = "https://inquirybazaar.com",
  logoSrc = "/Logo.webp",
  quoteHref = "/contact",
}) {
  const footerRef = useRef(null);

  // ================= GSAP ANIMATION =================

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const root = footerRef.current;

        root
          .querySelectorAll(".footer-reveal")
          .forEach((element) => {
            gsap.from(element, {
              y: 18,
              opacity: 0,
              duration: 0.65,
              ease: "power3.out",

              scrollTrigger: {
                trigger: element,
                start: "top 95%",
                once: true,
              },
            });
          });

        root
          .querySelectorAll(".footer-divider")
          .forEach((element) => {
            gsap.from(element, {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.8,
              ease: "power3.out",

              scrollTrigger: {
                trigger: element,
                start: "top 95%",
                once: true,
              },
            });
          });
      },
      footerRef
    );

    return () => mm.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      aria-label="Website footer"
      className="bg-[#F4F8FC] px-0"
    >

      {/* ================= INNER FOOTER CARD ================= */}

      <div className="mx-auto max-w-full rounded-xl bg-[#102F49] px-6 py-7 text-white sm:px-9 sm:py-9 lg:px-12 lg:py-10">

        {/* ================= TOP CTA ================= */}

        <div className="footer-reveal flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">

          <h2 className="max-w-[580px] text-[clamp(23px,2.7vw,36px)] font-semibold leading-[1.18] tracking-[-0.035em]">
            Need the right materials

            <span className="block text-[#B8E3FF]">
              for your business?
            </span>
          </h2>

          <Link
            href={quoteHref}
            className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#0096FF] px-6 py-3 text-sm font-semibold text-[#fff] transition-colors duration-300 hover:bg-[#B8E3FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Get a Quote

            <ArrowUpRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            />
          </Link>

        </div>

        {/* ================= DIVIDER ================= */}

        <div
          aria-hidden="true"
          className="footer-divider my-7 h-px w-full bg-white/25 sm:my-8"
        />

        {/* ================= MAIN CONTENT ================= */}

        <div className="grid items-start gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.3fr)_minmax(0,1.15fr)_minmax(0,0.7fr)] lg:gap-x-8">

          {/* ================= COMPANY LOGO ================= */}

          <div className="footer-reveal">

            <Link
              href="/"
              aria-label="Aanya Enterprises home"
              className="inline-flex rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >

              <div className="relative h-[125px] w-[142px] sm:h-[146px] sm:w-[160px] lg:h-[150px] lg:w-[170px]">

                <Image
                  src={logoSrc}
                  alt="Aanya Enterprises"
                  fill
                  sizes="(max-width: 639px) 142px, (max-width: 1023px) 160px, 170px"
                  className="object-contain"
                />

              </div>

            </Link>

          </div>

          {/* ================= CONTACT DETAILS ================= */}

          <div className="footer-reveal min-w-0">

            <FooterHeading>
              Contact Details
            </FooterHeading>

            <address className="space-y-3 text-[14px] leading-[1.65] text-[#E1EDF6] not-italic">

              {/* Address */}

              <div>
                {CONTACT.address.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>

              {/* Email addresses */}

              <div className="flex flex-col items-start gap-1">

                {CONTACT.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className={`${linkClass} max-w-full [overflow-wrap:anywhere]`}
                  >
                    {email}
                  </a>
                ))}

              </div>

              {/* Phone numbers */}

              <div className="flex flex-col items-start gap-1">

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

          {/* ================= PRODUCT CATEGORIES ================= */}

          <FooterLinks
            heading="Categories"
            links={CATEGORIES}
          />

          {/* ================= USEFUL LINKS ================= */}

          <FooterLinks
            heading="Useful Links"
            links={NAV_LINKS}
          />

        </div>

        {/* ================= BOTTOM DIVIDER ================= */}

        <div
          aria-hidden="true"
          className="footer-divider mb-5 mt-8 h-px w-full bg-white/25 sm:mt-10"
        />

        {/* ================= BOTTOM FOOTER ================= */}

        <div className="footer-reveal space-y-4">

          {/* Policy links */}

          <nav aria-label="Policies">

            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">

              {POLICIES.map(({ label, href }) => (
                <li key={href}>

                  <Link
                    href={href}
                    className="text-[12px] leading-relaxed text-[#E1EDF6] underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    {label}
                  </Link>

                </li>
              ))}

            </ul>

          </nav>

          {/* Copyright and website credit */}

          <div className="flex flex-col gap-2 text-[12px] leading-relaxed text-[#C4D9E8] lg:flex-row lg:items-center lg:justify-between">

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
                className="text-white underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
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