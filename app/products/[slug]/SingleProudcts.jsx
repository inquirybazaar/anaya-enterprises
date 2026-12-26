"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Boxes,
  Check,
  CheckCircle2,
  FileText,
  FlaskConical,
  LoaderCircle,
  Mail,
  Phone,
  Truck,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Replace these sample fields and image paths with your own product data.
const DEFAULT_PRODUCT = {
  slug: "kronos-titanium-dioxide",
  title: "KRONOS Titanium Dioxide",
  category: "Titanium Dioxide",
  description:
    "Titanium dioxide (TiO₂) is a white pigment widely used in industrial formulations to improve whiteness, opacity and brightness. It is used across paints, coatings, plastics and printing inks.",
  // Temporary: the same photo fills all four slots until the real gallery photos are added.
  images: [
    { src: "/categories/titanium.png", alt: "KRONOS Titanium Dioxide packaging" },
    { src: "/categories/titanium.png", alt: "KRONOS Titanium Dioxide packaging, image 2" },
    { src: "/categories/titanium.png", alt: "KRONOS Titanium Dioxide packaging, image 3" },
    { src: "/categories/titanium.png", alt: "KRONOS Titanium Dioxide packaging, image 4" },
  ],
  details: [
    { label: "Physical form", value: "Powder" },
    { label: "Packaging", value: "On enquiry" },
    { label: "Specifications", value: "Available on request" },
  ],
  overview:
    "Titanium dioxide (TiO₂) is a white pigment used in industrial formulations to improve whiteness, opacity and brightness. Selecting a suitable grade depends on the intended application and required technical specifications.",
  features: [
    { label: "Physical form", value: "White powder" },
    { label: "Whiteness", value: "Helps improve visual whiteness" },
    { label: "Opacity", value: "Supports hiding power and coverage" },
    { label: "Brightness", value: "Helps enhance brightness" },
    { label: "Technical specifications", value: "Available on request" },
  ],
  applications: [
    { name: "Paints", description: "Enhances whiteness, opacity and coverage." },
    { name: "Coatings", description: "Supports brightness and hiding power." },
    { name: "Plastics", description: "Improves whiteness and opacity." },
    { name: "Printing Inks", description: "Provides brightness and opacity." },
  ],
};

const WHY_CHOOSE = [
  {
    icon: "flask",
    title: "Grade Guidance",
    description: "Discuss suitable materials for your application.",
  },
  {
    icon: "boxes",
    title: "Product Sourcing",
    description: "Enquire about the required grade and quantity.",
  },
  {
    icon: "file",
    title: "Specification Support",
    description: "Request relevant product information.",
  },
  {
    icon: "truck",
    title: "Delivery Coordination",
    description: "Discuss dispatch and delivery requirements.",
  },
];

// Icon identifiers are strings, so product data can be passed from a Server Component.
const ICONS = {
  flask: FlaskConical,
  boxes: Boxes,
  file: FileText,
  truck: Truck,
};

const CONTACT = {
  email: "sales@aanyaenterprise.com",
  phone: "+91-85275 57778",
  phoneHref: "tel:+918527557778",
};

const INITIAL_FORM = { name: "", phone: "", email: "", message: "" };

const inputClass =
  "w-full rounded-lg border border-[#D9CFC0] bg-white px-4 py-3 text-[14px] text-[#302820] outline-none transition-[border-color,box-shadow] placeholder:text-[#93897D] focus:border-[#B89B65] focus:ring-2 focus:ring-[#B89B65]/25 disabled:cursor-not-allowed disabled:opacity-70";

function normalizeImages(images, title) {
  if (!Array.isArray(images)) return [];

  return images
    .map((item, index) =>
      typeof item === "string"
        ? { src: item, alt: `${title} — image ${index + 1}` }
        : item
    )
    .filter((item) => item && typeof item.src === "string" && item.src.trim())
    .map((item, index) => ({
      src: item.src,
      alt: item.alt || `${title} — image ${index + 1}`,
    }));
}

function SectionHeading({ children, id, light = false }) {
  return (
    <div>
      <h2
        id={id}
        className={`text-[clamp(24px,2.7vw,34px)] font-bold leading-tight tracking-[-0.035em] ${light ? "text-[#F7F4EF]" : "text-[#302820]"}`}
      >
        {children}
      </h2>
      <div aria-hidden="true" className="mt-3 h-[3px] w-12 rounded-full bg-[#B89B65]" />
    </div>
  );
}

function FeatureTable({ rows, caption, compact = false }) {
  if (!rows?.length) return null;

  return (
    <div className="overflow-hidden rounded-lg border border-[#D9C9AD]">
      <table className="w-full table-fixed border-collapse text-left text-[13px] leading-relaxed sm:text-[14px]">
        <caption className="sr-only">{caption}</caption>
        {compact ? (
          <thead className="bg-[#302820] text-white">
            <tr>
              <th colSpan={2} className="px-3 py-2.5 font-bold">
                {caption}
              </th>
            </tr>
          </thead>
        ) : (
          <thead className="bg-[#302820] text-white">
            <tr>
              <th scope="col" className="w-[42%] border-r border-white/20 px-4 py-3 font-semibold">
                Feature
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">Description</th>
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map(({ label, value }, index) => (
            <tr
              key={`${label}-${index}`}
              className="border-t border-[#D9C9AD]/70 even:bg-[#EDE5D8]/70 odd:bg-white"
            >
              <th
                scope="row"
                className={`w-[42%] break-words border-r border-[#D9C9AD]/70 text-left font-semibold text-[#302820] ${compact ? "px-3 py-2" : "px-4 py-3"}`}
              >
                {label}
              </th>
              <td className={`break-words text-[#655B50] ${compact ? "px-3 py-2" : "px-4 py-3"}`}>
                {value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ProductHero({ product, images, quoteHref, contactHref }) {
  const galleryRef = useRef(null);
  const productKey = product.slug || product.title;
  const [selection, setSelection] = useState({ key: productKey, index: 0 });

  const activeIndex =
    selection.key === productKey
      ? Math.min(selection.index, Math.max(0, images.length - 1))
      : 0;
  const activeImage = images[activeIndex];

  useLayoutEffect(() => {
    if (!activeImage) return;
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          ".gallery-active-image",
          { autoAlpha: 0, scale: 0.97 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.45,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
          }
        );
      },
      galleryRef
    );

    return () => mm.revert();
  }, [activeImage?.src]);

  return (
    <>
      <nav aria-label="Breadcrumb" className="product-breadcrumb mb-5 flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#655B50] sm:text-sm">
        <Link href="/" className="hover:text-[#302820]">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/products" className="hover:text-[#302820]">Products</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="font-semibold text-[#927342]">
          {product.title}
        </span>
      </nav>

      <section
        aria-labelledby="product-title"
        className="product-hero grid items-center gap-7 rounded-[24px] border border-[#EDE5D8] bg-[#F7F4EF] p-5 sm:p-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.05fr)_minmax(0,0.9fr)] lg:gap-6 xl:p-10"
      >
        {/* LEFT — title, description and CTA buttons */}
        <div className="product-hero-copy min-w-0">
          <div className="overflow-hidden pb-1">
            <h1
              id="product-title"
              className="product-hero-title text-[clamp(34px,3.9vw,58px)] font-bold leading-[1.07] tracking-[-0.055em] text-[#302820]"
            >
              {product.title}
            </h1>
          </div>
          <div aria-hidden="true" className="mt-4 h-[3px] w-12 rounded-full bg-[#B89B65]" />

          {product.description && (
            <p className="product-hero-description mt-5 text-[15px] leading-[1.8] text-[#655B50] lg:text-[15px] xl:text-base">
              {product.description}
            </p>
          )}

          <div className="product-hero-buttons mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={quoteHref}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#B89B65] px-5 py-3 text-sm font-bold text-[#302820] transition-colors hover:bg-[#D4B77D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#927342]"
            >
              Get a Quote
              <ArrowRight size={18} aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-1" />
            </Link>
            <Link
              href={contactHref}
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#302820] px-5 py-3 text-sm font-semibold text-[#302820] transition-colors hover:bg-[#302820] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#927342]"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* CENTRE — active large product image */}
        <div className="product-main-visual min-w-0">
          <div
            ref={galleryRef}
            id="product-gallery-image"
            className="relative mx-auto h-[300px] w-full sm:h-[365px] lg:h-[410px] xl:h-[450px]"
          >
            {activeImage ? (
              <div className="gallery-active-image absolute inset-0" key={`${activeIndex}-${activeImage.src}`}>
                <Image
                  unoptimized
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  loading={activeIndex === 0 ? "eager" : "lazy"}
                  sizes="(max-width: 1023px) 90vw, 36vw"
                  className="object-contain object-center"
                />
              </div>
            ) : (
              <div className="grid h-full place-items-center text-sm text-[#655B50]">
                Product image unavailable
              </div>
            )}
          </div>
        </div>

        {/* RIGHT — thumbnails and product summary table */}
        <div className="product-hero-side min-w-0 space-y-5">
          {images.length > 0 && (
            <div aria-label="Product gallery thumbnails" className="grid grid-cols-4 gap-2 lg:grid-cols-2 lg:gap-3">
              {images.map((image, index) => (
                <button
                  key={`${image.src}-${index}`}
                  type="button"
                  aria-label={`View ${image.alt}`}
                  aria-pressed={activeIndex === index}
                  aria-controls="product-gallery-image"
                  onClick={() => setSelection({ key: productKey, index })}
                  className={`group relative aspect-square min-w-0 overflow-hidden rounded-[10px] border-2 bg-[#EDE5D8]/65 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#927342] lg:aspect-[4/3] ${
                    activeIndex === index
                      ? "border-[#B89B65]"
                      : "border-transparent hover:border-[#B89B65]/60"
                  }`}
                >
                  <Image
                    unoptimized
                    src={image.src}
                    alt=""
                    fill
                    sizes="(max-width: 1023px) 23vw, 13vw"
                    className="object-contain p-1 transition-transform duration-300 motion-safe:group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          )}

          <FeatureTable rows={product.details} caption="Product Details" compact />
        </div>
      </section>
    </>
  );
}

function ProductInformation({ product }) {
  const reasons = product.whyChoose ?? WHY_CHOOSE;

  return (
    <div className="mt-7 grid min-w-0 items-stretch gap-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
      {/* Product Overview and Key Features */}
      <section aria-labelledby="overview-heading" data-reveal className="min-w-0 rounded-[22px] border border-[#EDE5D8] bg-[#F7F4EF] p-6 sm:p-8">
        <SectionHeading id="overview-heading">Product Overview</SectionHeading>
        {product.overview && (
          <p className="mt-4 text-[15px] leading-[1.8] text-[#655B50]">
            {product.overview}
          </p>
        )}

        {product.features?.length > 0 && (
          <div className="mt-7 space-y-4">
            <SectionHeading id="features-heading">Key Features</SectionHeading>
            <FeatureTable rows={product.features} caption="Key Features" />
          </div>
        )}
      </section>

      {/* Dark contrasting Why Choose Us panel */}
      {reasons.length > 0 && (
        <section
          aria-labelledby="why-choose-heading"
          data-reveal
          className="flex min-w-0 flex-col rounded-[22px] bg-[#302820] p-6 text-[#F7F4EF] sm:p-8"
        >
          <SectionHeading id="why-choose-heading" light>
            Why Choose Aanya Enterprises?
          </SectionHeading>

          <ul className="mt-4 flex flex-1 flex-col justify-evenly divide-y divide-[#B89B65]/35">
            {reasons.map((item, index) => {
              const Icon = ICONS[item.icon] || Check;
              return (
                <li key={`${item.title}-${index}`} className="flex flex-1 items-center gap-4 py-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#B89B65] text-[#302820] sm:h-14 sm:w-14">
                    <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[17px] font-bold leading-tight text-white sm:text-lg">{item.title}</h3>
                    <p className="mt-1 text-sm leading-[1.6] text-[#EDE5D8]">{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}

function Applications({ applications }) {
  if (!applications?.length) return null;

  return (
    <section aria-labelledby="applications-heading" data-reveal className="mt-7 rounded-[20px] border border-[#EDE5D8] bg-white p-6 sm:p-8">
      <SectionHeading id="applications-heading">Applications</SectionHeading>
      <ul className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
        {applications.map((item, index) => (
          <li
            key={`${item.name}-${index}`}
            className="flex min-w-0 items-start gap-3 border-b border-[#EDE5D8] py-4 text-[15px] leading-[1.65] text-[#655B50]"
          >
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#B89B65] text-[#302820]">
              <Check size={15} strokeWidth={2.5} aria-hidden="true" />
            </span>
            <p>
              <strong className="font-bold text-[#302820]">{item.name}</strong>
              {item.description ? <> — {item.description}</> : null}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProductEnquiry({ product, images, endpoint, enquiryId }) {
  const formId = useId();
  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const submitting = useRef(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    if (status) setStatus(null);
  };

  const submitEnquiry = async (event) => {
    event.preventDefault();
    if (submitting.current) return;

    const values = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [key, value.trim()])
    );

    if (Object.values(values).some((value) => !value)) {
      setStatus({ type: "error", text: "Please complete all required fields." });
      return;
    }

    submitting.current = true;
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          product: product.title,
          productSlug: product.slug || "",
          pageUrl: window.location.origin + window.location.pathname,
        }),
      });

      const result = await response.json().catch(() => null);

      // Your backend must confirm success with {"success": true} or HTTP 204.
      if (!response.ok || (response.status !== 204 && result?.success !== true)) {
        throw new Error("Enquiry was not confirmed");
      }

      setForm(INITIAL_FORM);
      setStatus({ type: "success", text: "Thank you! Your enquiry has been submitted." });
    } catch {
      setStatus({
        type: "error",
        text: "Unable to submit your enquiry. Please try again or contact us directly.",
      });
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  };

  return (
    <section
      id={enquiryId}
      aria-labelledby="product-enquiry-heading"
      className="mt-7 grid scroll-mt-28 items-stretch gap-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]"
    >
      {/* Contact information + product image */}
      <aside data-reveal className="relative isolate grid min-w-0 grid-cols-1 items-start overflow-hidden rounded-[22px] bg-[#302820] p-6 text-[#F7F4EF] sm:grid-cols-[minmax(0,1fr)_minmax(0,0.65fr)] sm:gap-3 sm:p-8">
        <div className="min-w-0">
          <SectionHeading light>Need the right grade?</SectionHeading>
          <p className="mt-4 text-[15px] leading-[1.75] text-[#EDE5D8]">
            Get in touch with our team for grade selection, product information and supply support.
          </p>

          <div className="mt-6 space-y-4 text-sm sm:text-[15px]">
            <a
              href={`mailto:${CONTACT.email}`}
              className="flex min-w-0 items-center gap-3 text-[#F7F4EF] underline-offset-4 hover:underline"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#B89B65] text-[#302820]">
                <Mail size={17} aria-hidden="true" />
              </span>
              <span className="[overflow-wrap:anywhere]">{CONTACT.email}</span>
            </a>
            <a
              href={CONTACT.phoneHref}
              className="flex min-w-0 items-center gap-3 text-[#F7F4EF] underline-offset-4 hover:underline"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#B89B65] text-[#302820]">
                <Phone size={17} aria-hidden="true" />
              </span>
              {CONTACT.phone}
            </a>
          </div>
        </div>

        {images[0] && (
          <div className="relative mt-5 h-[185px] min-w-0 self-end sm:mt-0 sm:h-[235px]">
            <Image
              unoptimized
              src={images[0].src}
              alt={images[0].alt}
              fill
              sizes="(max-width: 639px) 80vw, (max-width: 1023px) 40vw, 22vw"
              className="object-contain object-bottom"
            />
          </div>
        )}
      </aside>

      {/* Product-specific enquiry form */}
      <div data-reveal className="min-w-0 rounded-[22px] border border-[#EDE5D8] bg-white p-6 sm:p-8">
        <SectionHeading id="product-enquiry-heading">Send a product enquiry</SectionHeading>

        <form onSubmit={submitEnquiry} aria-busy={loading} className="mt-5">
          <fieldset disabled={loading} className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`${formId}-name`} className="mb-2 block text-sm font-semibold text-[#302820]">Name *</label>
              <input
                id={`${formId}-name`}
                name="name"
                autoComplete="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={updateField}
                className={inputClass}
                type="text"
                required
                maxLength={100}
              />
            </div>

            <div>
              <label htmlFor={`${formId}-phone`} className="mb-2 block text-sm font-semibold text-[#302820]">Phone *</label>
              <input
                id={`${formId}-phone`}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="Enter your phone number"
                value={form.phone}
                onChange={updateField}
                className={inputClass}
                required
                maxLength={30}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor={`${formId}-email`} className="mb-2 block text-sm font-semibold text-[#302820]">Email *</label>
              <input
                id={`${formId}-email`}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={updateField}
                className={inputClass}
                required
                maxLength={254}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor={`${formId}-message`} className="mb-2 block text-sm font-semibold text-[#302820]">Message *</label>
              <textarea
                id={`${formId}-message`}
                name="message"
                placeholder="Tell us your required grade, quantity, application, etc."
                value={form.message}
                onChange={updateField}
                className={`${inputClass} min-h-[110px] resize-y`}
                rows={4}
                required
                maxLength={3000}
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#B89B65] px-6 py-3 text-sm font-bold text-[#302820] transition-colors hover:bg-[#302820] hover:text-white disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#927342]"
              >
                {loading ? "Sending..." : "Send Enquiry"}
                {loading ? (
                  <LoaderCircle size={17} aria-hidden="true" className="animate-spin" />
                ) : (
                  <ArrowRight size={17} aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-1" />
                )}
              </button>
            </div>
          </fieldset>

          {status && (
            <div
              role="status"
              className={`mt-4 flex items-start gap-2 rounded-lg border p-3 text-sm leading-relaxed ${status.type === "success" ? "border-green-200 bg-green-50 text-green-800" : "border-red-200 bg-red-50 text-red-800"}`}
            >
              {status.type === "success" && <CheckCircle2 size={18} aria-hidden="true" className="mt-0.5 shrink-0" />}
              {status.text}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

export default function SingleProductPage({
  product = DEFAULT_PRODUCT,
  endpoint = "/api/contact",
  contactHref = "/contact",
  quoteHref = "#product-enquiry",
}) {
  const pageRef = useRef(null);
  const productKey = product.slug || product.title;
  const images = normalizeImages(product.images, product.title);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".product-breadcrumb", { y: 10, autoAlpha: 0, duration: 0.4 })
          .from(".product-hero-title", { yPercent: 110, duration: 0.85, ease: "power4.out" }, "-=0.15")
          .from(".product-hero-description, .product-hero-buttons", { y: 20, autoAlpha: 0, duration: 0.65, stagger: 0.12 }, "-=0.45")
          .from(".product-main-visual", { y: 22, autoAlpha: 0, duration: 0.85 }, "-=0.65")
          .from(".product-hero-side", { x: 18, autoAlpha: 0, duration: 0.65 }, "-=0.55");

        pageRef.current?.querySelectorAll("[data-reveal]").forEach((element) => {
          gsap.from(element, {
            y: 24,
            autoAlpha: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 90%",
              once: true,
            },
          });
        });
      },
      pageRef
    );

    return () => mm.revert();
  }, [productKey]);

  return (
    <main ref={pageRef} className="bg-white text-[#302820]">
      <div className="mx-auto max-w-[1500px]  px-4 py-7 sm:px-[4%] sm:pt-30">
        <ProductHero
          product={product}
          images={images}
          quoteHref={quoteHref}
          contactHref={contactHref}
        />

        <ProductInformation product={product} />
        <Applications applications={product.applications} />

        <ProductEnquiry
          key={productKey}
          product={product}
          images={images}
          endpoint={endpoint}
          enquiryId="product-enquiry"
        />
      </div>
    </main>
  );
}
