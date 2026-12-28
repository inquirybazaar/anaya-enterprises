"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* ================= FEATURED BLOG ================= */

const FEATURED_POST = {
  slug: "understanding-titanium-dioxide",
  title: "Understanding Titanium Dioxide and Its Industrial Applications",
  excerpt:
    "A practical overview of titanium dioxide, its key properties and how it adds value across paints, plastics and coatings.",
  image: "/images/blogs/featured.webp",
  imageAlt: "Technician examining white titanium dioxide powder in a laboratory",
};

/* ================= BLOG DATA ================= */

const POSTS = [
  {
    slug: "how-to-choose-titanium-dioxide-grade",
    title: "How to Choose a Titanium Dioxide Grade",
    excerpt:
      "Understand grade types, key properties and selection factors for different industrial uses.",
    image: "/singleblog.webp",
    imageAlt: "Pile of fine white titanium dioxide powder",
  },
  {
    slug: "titanium-dioxide-in-paints-and-coatings",
    title: "Titanium Dioxide in Paints and Coatings",
    excerpt:
      "How titanium dioxide contributes to whiteness, opacity and coating performance.",
    image: "/singleblog.webp",
    imageAlt: "Industrial paint mixing",
  },
  {
    slug: "key-additives-for-pvc-manufacturing",
    title: "Key Additives for PVC Manufacturing",
    excerpt:
      "Explore additives used to support PVC processing, appearance and performance.",
    image: "/singleblog.webp",
    imageAlt: "White PVC extrusion profiles and plastic pellets",
  },
  {
    slug: "how-paper-makers-improve-brightness",
    title: "How Paper Makers Improve Brightness",
    excerpt:
      "Discover the role of pigments and fillers in paper brightness, opacity and print quality.",
    image: "/singleblog.webp",
    imageAlt: "Paper manufacturing production line",
  },
  {
    slug: "sourcing-industrial-chemicals-in-bulk",
    title: "Sourcing Industrial Chemicals in Bulk",
    excerpt:
      "A practical guide to material requirements, supplier selection and consistent supply.",
    image: "/singleblog.webp",
    imageAlt: "Industrial chemical warehouse",
  },
  {
    slug: "what-to-check-in-a-pigment-sample",
    title: "What to Check in a Pigment Sample",
    excerpt:
      "Explore key quality indicators and specifications to consider when evaluating a pigment.",
   image: "/singleblog.webp",
    imageAlt: "Laboratory technician inspecting white pigment",
  },
];

function getPostHref(post) {
  return post.href || `/blogs/${post.slug}`;
}

/* ================= FEATURED BLOG COMPONENT ================= */

function FeaturedBlog({ post }) {
  return (
   <article className="blog-feature relative grid items-center overflow-hidden rounded-[20px] bg-[#0D2238] text-white lg:min-h-[360px] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">

  {/* ================= LEFT CONTENT ================= */}

  <div className="flex flex-col items-start px-6 py-10 sm:px-10 lg:px-12 lg:py-12">

    <div className="blog-feature-content mb-4 flex items-center gap-3">
      <span
        aria-hidden="true"
        className="h-[3px] w-8 bg-gold"
      />

      <p className="text-xs font-bold uppercase tracking-[0.15em] text-white">
        Featured Article
      </p>
    </div>

    <h2 className="blog-feature-content max-w-[590px] text-[clamp(28px,3.1vw,46px)] font-bold leading-[1.12] tracking-[-0.035em]">
      {post.title}
    </h2>

    <p className="blog-feature-content mt-4 max-w-[520px] text-[15px] leading-[1.7] text-[#E8F2FC] sm:text-[16px]">
      {post.excerpt}
    </p>

    <Link
      href={getPostHref(post)}
      aria-label={`Read article: ${post.title}`}
      className="blog-feature-content group mt-6 inline-flex w-fit items-center gap-3 rounded-lg bg-[#b17f1c] px-5 py-3.5 text-sm font-bold text-[#fff] transition-colors duration-300 hover:bg-[#45B5FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      Read Article

      <ArrowRight
        size={18}
        aria-hidden="true"
        className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
      />
    </Link>

  </div>

  {/* ================= RIGHT PRODUCT IMAGE ================= */}

  <div className="flex h-full min-w-0 items-end justify-center px-5 pt-2 sm:px-8 lg:justify-end lg:pl-0 lg:pr-6 lg:pt-6">

    <div className="relative aspect-[4/3] w-full max-w-[540px] lg:h-full lg:min-h-[340px] lg:aspect-auto">

      <Image
        src="/blogs.webp"
        alt="Industrial chemical bags stacked on a wooden pallet"
        fill
        unoptimized
        priority
        sizes="(max-width: 1023px) 1500vw, 45vw"
        className="blog-feature-image object-contain object-bottom"
      />

    </div>

  </div>

</article>
  );
}

/* ================= BLOG CARD COMPONENT ================= */

function BlogCard({ post }) {
  return (
    <article className="blog-card min-w-0">

      <Link
        href={getPostHref(post)}
        className="group flex h-full flex-col overflow-hidden rounded-[16px] border border-[#DCE5ED] bg-white transition-[border-color,box-shadow] duration-300 hover:border-[#0096FF]/50 hover:shadow-[0_12px_32px_-18px_rgba(7,43,77,0.28)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006EBB]"
      >

        {/* Blog Image */}

        <div className="relative aspect-[2.2] overflow-hidden bg-[#EAF3FA]">
          <Image
            src={post.image}
            alt={post.imageAlt || post.title}
            fill
            unoptimized
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1400px) 33vw, 420px"
            className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.045]"
          />
        </div>

        {/* Blog Content */}

        <div className="flex flex-1 flex-col p-5 sm:p-6">

          <h3 className="text-[21px] font-bold leading-[1.25] tracking-[-0.025em] text-[#12243A] transition-colors duration-300 group-hover:text-[#006EBB]">
            {post.title}
          </h3>

          <p className="mb-5 mt-2 text-sm leading-[1.65] text-[#4B5B6D]">
            {post.excerpt}
          </p>

          <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-[#006EBB]">
            Read more

            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
            />
          </span>

        </div>
      </Link>
    </article>
  );
}

/* ================= MAIN BLOGS PAGE ================= */

export default function AllBlogsPage({
  featuredPost = FEATURED_POST,
  posts = POSTS,
}) {
  const pageRef = useRef(null);

  /* ================= GSAP ANIMATIONS ================= */

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const root = pageRef.current;

        /* Page heading reveal */

        gsap.from(".blog-intro", {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: root,
            start: "top 90%",
            once: true,
          },
        });

        /* Featured article animation */

        const feature = root.querySelector(".blog-feature");

        if (feature) {
          const tl = gsap.timeline({
            defaults: {
              ease: "power3.out",
            },
            scrollTrigger: {
              trigger: feature,
              start: "top 90%",
              once: true,
            },
          });

          tl.from(
            ".blog-feature-image",
            {
              scale: 1.065,
              duration: 1.25,
            },
            0
          ).from(
            ".blog-feature-content",
            {
              y: 22,
              opacity: 0,
              duration: 0.65,
              stagger: 0.1,
            },
            0.15
          );
        }

        /* Latest Articles heading */

        const latestHeading = root.querySelector(
          ".blog-latest-heading"
        );

        gsap.from(latestHeading, {
          y: 16,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: {
            trigger: latestHeading,
            start: "top 92%",
            once: true,
          },
        });

        /* Blog card staggered reveal */

        root.querySelectorAll(".blog-card").forEach((card, index) => {
          gsap.from(card, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            delay: (index % 3) * 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 94%",
              once: true,
            },
          });
        });
      },
      pageRef
    );

    return () => mm.revert();
  }, [featuredPost, posts]);

  return (
    <main
      ref={pageRef}
      className="bg-white text-[#12243A]"
    >
      <div className="mx-auto max-w-[1400px] px-5 pb-14 pt-6 sm:px-8 sm:pb-20 sm:pt-30">

        {/* ================= BREADCRUMBS ================= */}

        <nav
          aria-label="Breadcrumb"
          className="blog-intro"
        >
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link
                href="/"
                className="text-[#4B5B6D] transition-colors hover:text-[#006EBB]"
              >
                Home
              </Link>
            </li>

            <li aria-hidden="true">
              <ChevronRight
                size={15}
                className="text-[#8293A5]"
              />
            </li>

            <li
              aria-current="page"
              className="font-semibold text-[#006EBB]"
            >
              Blogs
            </li>
          </ol>
        </nav>

        {/* ================= PAGE HEADING ================= */}

        <header className="mx-auto max-w-[820px] pb-8 pt-5 text-center sm:pb-5 sm:pt-6">

          <h1 className="blog-intro text-[clamp(34px,4.3vw,60px)] font-bold leading-[1.08] tracking-[-0.045em] text-[#12243A]">
            Insights &amp; Resources
          </h1>

          <p className="blog-intro mx-auto mt-3 max-w-[700px] text-[15px] leading-relaxed text-[#4B5B6D] sm:text-[17px]">
            Practical guides to industrial chemicals, material
            selection and manufacturing.
          </p>

        </header>

        {/* ================= FEATURED BLOG ================= */}

        {featuredPost && (
          <FeaturedBlog post={featuredPost} />
        )}

        {/* ================= LATEST ARTICLES ================= */}

        <section
          aria-labelledby="latest-articles"
          className="mt-9 sm:mt-10"
        >
          <h2
            id="latest-articles"
            className="blog-latest-heading mb-5 text-[clamp(27px,3vw,38px)] font-bold leading-tight tracking-[-0.035em]"
          >
            Latest Articles
          </h2>

          {/* Blog Cards Grid */}

          {posts.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {posts.map((post) => (
                <BlogCard
                  key={post.slug || post.href}
                  post={post}
                />
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-[#DCE5ED] bg-[#F7FAFD] p-8 text-center text-[#4B5B6D]">
              New articles are coming soon.
            </p>
          )}
        </section>

      </div>
    </main>
  );
}