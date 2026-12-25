"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Headset,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const CONTACT = {
  phones: [
    { label: "+91-85275 57778", href: "tel:+918527557778" },
    { label: "+91-89201 09583", href: "tel:+918920109583" },
  ],
  emails: [
    "sales@aanyaenterprise.com",
    "info@aanyaenterprise.com",
  ],
  address: [
    "Plot No 67/2 Kh. No. 154,",
    "Village Pooth Khurd,",
    "New Delhi-110039, Delhi, India.",
  ],
};

const PRODUCT_OPTIONS = [
  "Titanium Dioxide",
  "Wax",
  "Optical Brightener (OB)",
  "Lithopone",
  "Calcium Carbonate",
  "Barium",
  "Aluminium Powder",
  "Other / Custom Requirement",
];

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  product: "",
  message: "",
};

const MAP_QUERY = encodeURIComponent(
  "Plot No 67/2 Kh. No. 154, Village Pooth Khurd, New Delhi 110039, Delhi, India"
);

// Replace the default query-based map with your verified Google Maps embed URL.
const DEFAULT_MAP_EMBED = `https://maps.google.com/maps?q=${MAP_QUERY}&z=15&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

const inputClass =
  "w-full rounded-[10px] border border-[#D9CFC0] bg-[#F7F4EF] px-4 py-3.5 text-sm text-[#302820] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[#8C8276] focus:border-[#B89B65] focus:ring-2 focus:ring-[#B89B65]/25 disabled:cursor-not-allowed disabled:opacity-70";

function SectionHeading({ children, id }) {
  return (
    <h2
      id={id}
      className="flex items-center gap-3 text-[clamp(24px,3vw,35px)] font-bold leading-tight tracking-[-0.035em] text-[#302820]"
    >
      <span
        aria-hidden="true"
        className="h-7 w-[5px] shrink-0 rounded-sm bg-[#B89B65]"
      />
      {children}
    </h2>
  );
}

function Field({ label, id, children }) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-[#302820]"
      >
        {label} <span aria-hidden="true" className="text-[#927342]">*</span>
      </label>
      {children}
    </div>
  );
}

function ContactHero() {
  return (
    <section
      aria-labelledby="contact-page-heading"
      className="relative isolate overflow-hidden bg-[#F7F4EF] px-5 py-14 text-center sm:px-8 sm:pt-30"
    >
      {/* Subtle line decoration, no background assets needed */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-[220px] -top-[265px] -z-10 hidden h-[440px] w-[440px] rounded-full border border-[#B89B65]/35 sm:block" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-[194px] -top-[275px] -z-10 hidden h-[440px] w-[440px] rounded-full border border-[#B89B65]/25 sm:block" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[310px] -right-[210px] -z-10 hidden h-[440px] w-[440px] rounded-full border border-[#B89B65]/35 sm:block" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-[295px] -right-[240px] -z-10 hidden h-[440px] w-[440px] rounded-full border border-[#B89B65]/25 sm:block" />

      <div className="mx-auto max-w-[1000px]">
        <nav
          aria-label="Breadcrumb"
          className="contact-hero-breadcrumb flex items-center justify-center gap-2 text-sm font-medium text-[#655B50]"
        >
          <Link href="/" className="transition-colors hover:text-[#302820]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#927342]">Contact</span>
        </nav>

        <div className="mt-5 overflow-hidden pb-2">
          <h1
            id="contact-page-heading"
            className="contact-hero-title text-[clamp(46px,6vw,76px)] font-bold leading-[1.06] tracking-[-0.055em] text-[#302820]"
          >
            Contact Us
          </h1>
        </div>

        <div aria-hidden="true" className="contact-hero-line mx-auto mt-3 h-[4px] w-14 rounded-full bg-[#B89B65]" />

        <p className="contact-hero-copy mx-auto mt-5 max-w-[670px] text-[15px] leading-[1.7] text-[#655B50] sm:text-[18px]">
          Get in touch with us for product enquiries and supply requirements.
        </p>
      </div>
    </section>
  );
}

function EnquiryForm({ endpoint }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const submittingRef = useRef(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    if (status) setStatus(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submittingRef.current) return;

    const payload = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [key, value.trim()])
    );

    if (Object.values(payload).some((value) => !value)) {
      setStatus({ type: "error", text: "Please complete all the required fields." });
      return;
    }

    submittingRef.current = true;
    setLoading(true);
    setStatus(null);

    try {
      // Connect this URL to your existing enquiry/contact API.
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          pageUrl: window.location.origin + window.location.pathname,
        }),
      });

      const result = await response.json().catch(() => null);

      // The default contract accepts {"success": true} or HTTP 204.
      if (!response.ok || (response.status !== 204 && result?.success !== true)) {
        throw new Error("The enquiry was not confirmed.");
      }

      setForm(INITIAL_FORM);
      setStatus({
        type: "success",
        text: "Thank you! Your enquiry has been submitted successfully.",
      });
    } catch {
      setStatus({
        type: "error",
        text: "We couldn't submit your enquiry. Please try again or contact us by phone or email.",
      });
    } finally {
      setLoading(false);
      submittingRef.current = false;
    }
  }

  return (
    <div className="contact-form min-w-0">
      <SectionHeading id="enquiry-heading">Send us an enquiry</SectionHeading>

      <form
        onSubmit={handleSubmit}
        aria-labelledby="enquiry-heading"
        aria-busy={loading}
        className="mt-7"
      >
        <fieldset disabled={loading} className="grid min-w-0 grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
          <Field label="Full Name" id="contact-name">
            <input
              id="contact-name"
              name="name"
              value={form.name}
              onChange={handleChange}
              type="text"
              autoComplete="name"
              placeholder="Enter your full name"
              className={inputClass}
              required
              maxLength={100}
            />
          </Field>

          <Field label="Phone Number" id="contact-phone">
            <input
              id="contact-phone"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="Enter your phone number"
              className={inputClass}
              required
              maxLength={30}
            />
          </Field>

          <Field label="Email Address" id="contact-email">
            <input
              id="contact-email"
              name="email"
              value={form.email}
              onChange={handleChange}
              type="email"
              autoComplete="email"
              placeholder="Enter your email address"
              className={inputClass}
              required
              maxLength={254}
            />
          </Field>

          <Field label="Product Required" id="contact-product">
            <div className="relative">
              <select
                id="contact-product"
                name="product"
                value={form.product}
                onChange={handleChange}
                className={`${inputClass} appearance-none pr-10`}
                required
              >
                <option value="" disabled>Select product</option>
                {PRODUCT_OPTIONS.map((product) => (
                  <option key={product} value={product}>{product}</option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                size={18}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#655B50]"
              />
            </div>
          </Field>

          <div className="sm:col-span-2">
            <Field label="Message" id="contact-message">
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                placeholder="Share your requirements (product grade, quantity, delivery, etc.)"
                className={`${inputClass} min-h-[135px] resize-y`}
                required
                maxLength={3000}
              />
            </Field>
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="group inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-[#B89B65] px-7 py-3 text-sm font-bold text-[#302820] transition-colors duration-300 hover:bg-[#302820] hover:text-white disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89B65]"
            >
              {loading ? "Sending..." : "Send Enquiry"}
              {loading ? (
                <LoaderCircle aria-hidden="true" size={18} className="animate-spin" />
              ) : (
                <ArrowRight aria-hidden="true" size={18} className="transition-transform duration-300 motion-safe:group-hover:translate-x-1" />
              )}
            </button>
          </div>
        </fieldset>

        {status && (
          <div
            role="status"
            className={`mt-4 flex items-start gap-2 rounded-lg border px-4 py-3 text-sm leading-relaxed ${
              status.type === "success"
                ? "border-green-200 bg-green-50 text-green-800"
                : "border-red-200 bg-red-50 text-red-800"
            }`}
          >
            {status.type === "success" && <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />}
            {status.text}
          </div>
        )}
      </form>
    </div>
  );
}

function EnquiryCard() {
  return (
    <aside className="contact-enquiry-card flex min-w-0 flex-col justify-center rounded-[22px] bg-[#302820] p-7 text-[#F7F4EF] sm:p-9">
      <Headset
        size={56}
        strokeWidth={1.45}
        className="mb-6 text-[#D4B77D]"
        aria-hidden="true"
      />

      <h2 className="text-[clamp(25px,2.8vw,34px)] font-bold leading-[1.15] tracking-[-0.035em]">
        Let’s talk about your requirements.
      </h2>

      <p className="mt-5 text-[15px] leading-[1.75] text-[#EDE5D8] sm:text-base">
        Share the product grade, quantity and delivery requirements with our team.
      </p>

      <a
        href={CONTACT.phones[0].href}
        className="group mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#B89B65] px-5 py-3.5 text-base font-bold text-[#302820] transition-colors hover:bg-[#D4B77D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4B77D]"
      >
        <Phone size={19} aria-hidden="true" className="transition-transform motion-safe:group-hover:-rotate-12" />
        Call Us
      </a>

      <a
        href={CONTACT.phones[0].href}
        className="mt-4 break-words text-center text-[clamp(21px,2vw,27px)] font-bold tracking-tight text-white underline-offset-4 hover:underline"
      >
        {CONTACT.phones[0].label}
      </a>
    </aside>
  );
}

function DetailCard({ icon: Icon, heading, children, white = false }) {
  return (
    <div className={`contact-info-card flex min-w-0 items-start gap-4 rounded-[20px] border p-5 transition-colors duration-300 hover:border-[#B89B65] sm:p-6 xl:p-7 ${white ? "border-[#EDE5D8] bg-white" : "border-transparent bg-[#F7F4EF]"}`}>
      <div className="shrink-0 border-r border-[#B89B65]/50 pr-3 pt-1 text-[#302820] sm:pr-4">
        <Icon size={32} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <h3 className="mb-3 text-xl font-bold tracking-tight text-[#302820]">{heading}</h3>
        <div className="space-y-1.5 text-[14px] leading-[1.6] text-[#655B50] sm:text-[15px]">
          {children}
        </div>
      </div>
    </div>
  );
}

function ContactDetails() {
  const contactLinkClass =
    "inline-block max-w-full break-words underline-offset-4 transition-colors hover:text-[#927342] hover:underline focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B89B65]";

  return (
    <section aria-label="Contact details" className="contact-details mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-12">
      <DetailCard icon={Phone} heading="Call Us">
        {CONTACT.phones.map((phone) => (
          <p key={phone.href}>
            <a className={contactLinkClass} href={phone.href}>{phone.label}</a>
          </p>
        ))}
      </DetailCard>

      <DetailCard icon={Mail} heading="Email Us" white>
        {CONTACT.emails.map((email) => (
          <p key={email}>
            <a className={`${contactLinkClass} [overflow-wrap:anywhere]`} href={`mailto:${email}`}>{email}</a>
          </p>
        ))}
      </DetailCard>

      <DetailCard icon={MapPin} heading="Visit Us">
        <address className="not-italic">
          {CONTACT.address.map((line) => <p key={line}>{line}</p>)}
        </address>
      </DetailCard>
    </section>
  );
}

function ContactMap({ mapEmbedSrc }) {
  return (
    <section aria-labelledby="map-heading" className="contact-map mt-10 lg:mt-12">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <SectionHeading id="map-heading">Find Us</SectionHeading>
        <a
          href={MAP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#927342] underline-offset-4 hover:underline"
        >
          Open in Google Maps
          <ArrowUpRight size={16} aria-hidden="true" className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
        </a>
      </div>

      <div className="h-[300px] overflow-hidden rounded-[20px] border border-[#EDE5D8] bg-[#F7F4EF] sm:h-[340px]">
        <iframe
          title="Map of Aanya Enterprises, Pooth Khurd, New Delhi"
          src={mapEmbedSrc}
          width="100%"
          height="100%"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-full w-full border-0"
        />
      </div>
    </section>
  );
}

export default function ContactPage({
  endpoint = "/api/contact",
  mapEmbedSrc = DEFAULT_MAP_EMBED,
}) {
  const pageRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".contact-hero-breadcrumb", { y: 12, autoAlpha: 0, duration: 0.5 })
          .from(".contact-hero-title", { yPercent: 110, duration: 0.85, ease: "power4.out" }, "-=0.2")
          .from(".contact-hero-line", { scaleX: 0, duration: 0.45 }, "-=0.4")
          .from(".contact-hero-copy", { y: 14, autoAlpha: 0, duration: 0.6 }, "-=0.3");

        gsap.from(".contact-form, .contact-enquiry-card", {
          y: 30,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-form-grid",
            start: "top 88%",
            once: true,
          },
        });

        gsap.from(".contact-info-card", {
          y: 24,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.13,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-details",
            start: "top 90%",
            once: true,
          },
        });

        gsap.from(".contact-map", {
          y: 24,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-map",
            start: "top 90%",
            once: true,
          },
        });
      },
      pageRef
    );

    return () => mm.revert();
  }, []);

  return (
    <main ref={pageRef} className="bg-white text-[#302820]">
      <ContactHero />
      <div className="mx-auto max-w-[1400px] px-5 py-10 sm:px-8 sm:py-12">
        <div className="contact-form-grid grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,0.95fr)] lg:gap-10">
          <EnquiryForm endpoint={endpoint} />
          <EnquiryCard />
        </div>

        <ContactDetails />
        <ContactMap mapEmbedSrc={mapEmbedSrc} />
      </div>
    </main>
  );
}
