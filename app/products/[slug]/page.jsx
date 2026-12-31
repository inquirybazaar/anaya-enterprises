import { Suspense } from "react";
import { notFound } from "next/navigation";
import SingleProductPage from "./SingleProudcts";
import { PRODUCTS } from "../../../libs/products";

// Shared text for every product in a category: [property, what it does]
const CATEGORY_INFO = {
  "titanium-dioxide": {
    label: "Titanium Dioxide",
    summary:
      "Titanium dioxide (TiO₂) is a white pigment used in industrial formulations to improve whiteness, opacity and brightness.",
    form: "White powder",
    features: [
      ["Whiteness", "Helps improve visual whiteness"],
      ["Opacity", "Supports hiding power and coverage"],
      ["Brightness", "Helps enhance brightness"],
    ],
    applications: [
      ["Paints", "Enhances whiteness, opacity and coverage."],
      ["Coatings", "Supports brightness and hiding power."],
      ["Plastics", "Improves whiteness and opacity."],
      ["Printing Inks", "Provides brightness and opacity."],
    ],
  },
  wax: {
    label: "Wax",
    summary:
      "Industrial wax is used in coatings, printing, packaging and PVC processing.",
    form: "Solid",
    features: [
      ["Lubrication", "Can aid processing"],
      ["Water resistance", "Helps repel moisture"],
      ["Surface finish", "Can improve the surface of finished goods"],
    ],
    applications: [
      ["Coatings", "Supports surface protection."],
      ["Printing", "Used in ink formulations."],
      ["Packaging", "Helps resist moisture."],
      ["PVC", "Used as a processing lubricant."],
    ],
  },
  ob: {
    label: "Optical Brightener",
    summary:
      "Optical brighteners absorb ultraviolet light and emit blue light, making materials look whiter and brighter.",
    form: "Depends on grade",
    features: [
      ["Brightness", "Helps materials look brighter"],
      ["Whiteness", "Helps reduce a yellowish appearance"],
    ],
    applications: [
      ["Plastics", "Improves visual whiteness."],
      ["Textiles", "Brightens fabric appearance."],
      ["Paper", "Enhances brightness."],
      ["Detergents", "Gives washed fabrics a whiter look."],
    ],
  },
  calcium: {
    label: "Calcium Carbonate",
    summary:
      "Calcium carbonate is an industrial filler for coatings, plastics, rubber, paper and adhesives.",
    form: "White powder",
    features: [
      ["Filling", "Adds volume to formulations"],
      ["Cost", "Can help lower formulation cost"],
    ],
    applications: [
      ["Coatings", "Used as an extender."],
      ["Plastics and Rubber", "Used as a filler."],
      ["Paper", "Used as a filler and coating pigment."],
      ["Adhesives", "Adds body to formulations."],
    ],
  },
  lithopone: {
    label: "Lithopone",
    summary:
      "Lithopone is a white pigment made of barium sulphate and zinc sulphide.",
    form: "White powder",
    features: [
      ["Whiteness", "Gives a white colour"],
      ["Opacity", "Supports coverage"],
    ],
    applications: [
      ["Paints", "Used as a white pigment."],
      ["Plastics", "Adds whiteness and opacity."],
      ["Rubber", "Used in light-coloured goods."],
      ["Inks", "Used in white and pale shades."],
    ],
  },
  barium: {
    label: "Barium Sulphate",
    summary:
      "Barium sulphate is a dense, chemically inert filler for coatings and plastics.",
    form: "White powder",
    features: [
      ["Density", "Adds weight to formulations"],
      ["Chemical resistance", "Largely inert"],
    ],
    applications: [
      ["Coatings", "Used as an extender."],
      ["Plastics", "Adds density."],
      ["Rubber", "Used as a filler."],
    ],
  },
  "aluminium-powder": {
    label: "Aluminium Powder",
    summary:
      "Aluminium powder is a metallic powder for specialist coatings and other industrial applications.",
    form: "Silver-grey powder",
    features: [
      ["Appearance", "Gives a metallic look"],
      ["Reflectivity", "Can reflect light and heat"],
    ],
    applications: [
      ["Coatings", "Used in metallic and reflective finishes."],
      ["Industrial processes", "Suitability depends on the grade."],
    ],
  },
};

// Links that point to a whole category rather than one product
const CATEGORY_SLUGS = {
  "titanium-dioxide": "titanium-dioxide",
  wax: "wax",
  "optical-brightener": "ob",
  "calcium-carbonate": "calcium",
  lithopone: "lithopone",
  barium: "barium",
  "barium-sulphate": "barium",
  "aluminium-powder": "aluminium-powder",
};

function findProduct(slug) {
  const item = PRODUCTS.find((product) => product.id === slug);
  if (item) {
    return { title: item.name.join(" "), category: item.category, image: item.image };
  }

  if (!Object.hasOwn(CATEGORY_SLUGS, slug)) return null;
  const category = CATEGORY_SLUGS[slug];
  const file = category === "titanium-dioxide" ? "titanium" : category;
  return {
    title: CATEGORY_INFO[category].label,
    category,
    image: `/categories/${file}.png`,
  };
}

function buildDetails(slug, { title, category, image }) {
  const info = CATEGORY_INFO[category];

  return {
    slug,
    title,
    category: info.label,
    description: info.summary,
    // The same photo fills all four slots until more photos are added.
    images: [1, 2, 3, 4].map((n) => ({
      src: image,
      alt: n === 1 ? `${title} packaging` : `${title} packaging, image ${n}`,
    })),
    details: [
      { label: "Physical form", value: info.form },
      { label: "Packaging", value: "On enquiry" },
      { label: "Specifications", value: "Available on request" },
    ],
    overview: `${info.summary} Selecting a suitable grade depends on the intended application and required technical specifications.`,
    features: [
      { label: "Physical form", value: info.form },
      ...info.features.map(([label, value]) => ({ label, value })),
      { label: "Technical specifications", value: "Available on request" },
    ],
    applications: info.applications.map(([name, description]) => ({ name, description })),
  };
}

export function generateStaticParams() {
  const slugs = new Set([...PRODUCTS.map((p) => p.id), ...Object.keys(CATEGORY_SLUGS)]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = findProduct(slug);
  return { title: product ? product.title : "Product not found" };
}

// Reads the URL data, so it has to render inside <Suspense>
async function ProductContent({ params }) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  return <SingleProductPage product={buildDetails(slug, product)} />;
}

function ProductSkeleton() {
  return (
    <div role="status" className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2">
      <span className="sr-only">Loading product</span>
      <div className="aspect-square rounded-2xl bg-slate-100 motion-safe:animate-pulse" />
      <div className="space-y-4">
        <div className="h-8 w-3/4 rounded bg-slate-100 motion-safe:animate-pulse" />
        <div className="h-4 w-full rounded bg-slate-100 motion-safe:animate-pulse" />
        <div className="h-4 w-5/6 rounded bg-slate-100 motion-safe:animate-pulse" />
      </div>
    </div>
  );
}

// Not async: pass the params promise down without awaiting it
export default function ProductPage({ params }) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}