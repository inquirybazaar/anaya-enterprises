"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_POST = {
  category: "Titanium Dioxide",

  readTime: "2 min read",

  title: "Understanding Titanium Dioxide and Its Industrial Applications",

  introduction:
    "Titanium dioxide (TiO₂) is a widely used white pigment in industrial applications. Its brightness and opacity make it an important raw material across paints, plastics, paper and printing inks.",

  image: "/singleblog.webp",

  imageAlt:
    "Laboratory technician examining a sample of white pigment powder",

  sections: [
    {
      title: "What is Titanium Dioxide?",
      paragraphs: [
        "Titanium dioxide, commonly known as TiO₂, is an oxide of titanium. It is valued for its whiteness, hiding power and optical properties, which help improve the appearance of finished products.",

        "Commercial titanium dioxide is available in different grades, including rutile and anatase. The appropriate grade depends on the product formulation and application requirements.",
      ],
    },
    {
      title: "Industrial Applications of Titanium Dioxide",

      paragraphs: [
        "Titanium dioxide is used across a wide range of industrial products, including:",
      ],

      items: [
        {
          title: "Paints & coatings",
          text: "Provides whiteness and opacity in architectural, industrial and automotive coatings.",
        },
        {
          title: "Plastics",
          text: "Improves brightness, opacity and the appearance of plastic products.",
        },
        {
          title: "Paper",
          text: "Contributes to whiteness, brightness and opacity in paper products.",
        },
        {
          title: "Printing inks",
          text: "Provides opacity and brightness in white printing ink formulations.",
        },
      ],
    },
  ],

  conclusion:
    "At Aanya Enterprises, we supply titanium dioxide grades and industrial chemicals for a range of business requirements. Contact our team to discuss the right material for your application.",
};

const paragraphClass =
  "text-[15px] leading-[1.85] text-[#465365] sm:text-[16px]";

export default function SingleBlogPage({
  post = DEFAULT_POST,
}) {
  const articleRef = useRef(null);

  // ================= GSAP ANIMATIONS =================

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        // Header and featured image animation

        gsap.from(".blog-intro-item", {
          y: 18,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: "power3.out",
        });

        // Individual content section animations

        gsap.utils
          .toArray(".blog-section")
          .forEach((section) => {
            gsap.from(section, {
              y: 20,
              autoAlpha: 0,
              duration: 0.7,
              ease: "power3.out",

              scrollTrigger: {
                trigger: section,
                start: "top 95%",
                once: true,
              },
            });
          });
      },
      articleRef
    );

    return () => mm.revert();
  }, [post]);

  return (
    <main className="bg-[#F4F8FC] px-4 py-6 sm:px-8 sm:pt-30">

      <article
        ref={articleRef}
        className="mx-auto max-w-[1020px] rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-9 lg:p-12"
      >

        {/* ================= ARTICLE HEADER ================= */}

        <header>

          {/* Category and reading time */}

          <div className="blog-intro-item mb-4 flex flex-wrap items-center gap-3 text-[13px] sm:text-sm">

            <span className="font-semibold text-[#006EBB]">
              {post.category}
            </span>



          </div>

          {/* Blog title */}

          <h1 className="blog-intro-item text-[clamp(28px,4vw,48px)] font-bold leading-[1.12] tracking-[-0.04em] text-[#12243A]">
            {post.title}
          </h1>

          {/* Introduction */}

          <p
            className={`blog-intro-item mt-4 ${paragraphClass}`}
          >
            {post.introduction}
          </p>

        </header>

        {/* ================= FEATURED IMAGE ================= */}

        <div className="blog-intro-item relative mt-6 aspect-video overflow-hidden rounded-xl bg-[#E6F2FA] sm:mt-8">

          <Image
            src={post.image}
            alt={post.imageAlt || post.title}
            fill
            unoptimized
            priority
            sizes="(max-width: 640px) 100vw, 820px"
            className="object-cover object-[65%_center]"
          />

        </div>

        {/* ================= BLOG CONTENT ================= */}

        <div className="mt-7 space-y-8 sm:mt-9 sm:space-y-10">

          {post.sections.map((section) => (

            <section
              key={section.title}
              className="blog-section"
            >

              {/* Section heading */}

              <h2 className="mb-3 text-[clamp(22px,2.6vw,30px)] font-bold leading-[1.25] tracking-[-0.025em] text-[#12243A]">
                {section.title}
              </h2>

              {/* Paragraphs */}

              <div className="space-y-3">

                {section.paragraphs?.map(
                  (paragraph, index) => (

                    <p
                      key={index}
                      className={paragraphClass}
                    >
                      {paragraph}
                    </p>

                  )
                )}

              </div>

              {/* Bullet points */}

              {section.items?.length > 0 && (

                <ul
                  className={`mt-4 list-disc space-y-3 pl-5 marker:text-gold ${paragraphClass}`}
                >

                  {section.items.map((item) => (

                    <li
                      key={item.title}
                      className="pl-1"
                    >

                      <strong className="font-bold text-[#12243A]">
                        {item.title}:
                      </strong>{" "}

                      {item.text}

                    </li>

                  ))}

                </ul>

              )}

            </section>

          ))}

        </div>

        {/* ================= CONCLUSION ================= */}

        <footer className="blog-section mt-8 border-t border-[#E2E8F0] pt-6">

          <p className={paragraphClass}>
            {post.conclusion}
          </p>

          {/* Back to blogs */}

          <Link
            href="/blogs"
            className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#006EBB] transition-colors hover:text-[#00558F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0096FF]"
          >

            <ArrowLeft
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 motion-safe:group-hover:-translate-x-1"
            />

            Back to Blogs

          </Link>

        </footer>

      </article>

    </main>
  );
}