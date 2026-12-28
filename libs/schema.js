const BASE_URL = "https://www.cubiloocubicles.com";
const ORGANIZATION_ID = `${BASE_URL}/#organization`;

const mm = (name, value) => ({
  "@type": "PropertyValue",
  name,
  value,
  unitCode: "MMT",
});

const text = (name, value) => ({ "@type": "PropertyValue", name, value });

// Schema-only details per product slug. Name, description and image come from
// src/data.js unless overridden here.
const productDetails = {
  "maxi-pro": {
    material: "HPL panels, aluminium frame, stainless steel hardware",
    properties: [
      mm("Panel thickness", "12"),
      mm("Door height", "1815"),
      mm("Door width (regular)", "600"),
      mm("Door width (specially abled)", "900"),
      mm("Cubicle depth", "1550"),
      text("Range", "Classic"),
    ],
  },
  maxi: {
    material:
      "Grade 304/316 stainless steel feet and hardware, anodized aluminium profiles",
    properties: [
      mm("Door height", "1815"),
      mm("Door width (regular)", "600"),
      mm("Door width (specially abled)", "900"),
      mm("Cubicle depth", "1550"),
      mm("Ground clearance", "150"),
      text("Range", "Classic"),
    ],
  },
  duro: {
    material: "Grade 316 stainless steel feet and U-channels",
    properties: [
      mm("Door height", "1830"),
      mm("Door width (regular)", "600"),
      mm("Door width (specially abled)", "900"),
      mm("Ground clearance", "150"),
      text("Range", "Classic"),
    ],
  },
  "duro-pro": {
    material: "Grade 316 stainless steel feet and U-channels",
    properties: [
      mm("Door height", "1815"),
      mm("Door width (regular)", "600"),
      mm("Door width (specially abled)", "900"),
      mm("Cubicle depth", "1550"),
      mm("Ground clearance", "150"),
      text("Range", "Classic"),
    ],
  },
  neo: {
    material: "Compact laminate panels, aluminium supports, nylon legs",
    properties: [
      mm("Door height", "1815"),
      mm("Door width (regular)", "600"),
      mm("Door width (specially abled)", "900"),
      mm("Cubicle depth", "1550"),
      mm("Ground clearance", "150"),
      text("Range", "Classic"),
    ],
  },
  // Ground clearance is left out: the page text and size table disagree.
  luron: {
    material:
      "Grade 316 stainless steel shoe box, Grade 304 stainless steel top rail",
    properties: [
      mm("Door height", "1815"),
      mm("Door width (regular)", "600"),
      mm("Door width (specially abled)", "900"),
      mm("Cubicle depth", "1550"),
      text("Range", "Classic"),
    ],
  },
  "cubic-doorz": {
    name: "Cubi Doorz",
    material:
      "12 mm compact board, aluminium or nylon D-poles, stainless steel or nylon hardware",
    properties: [
      mm("Door thickness", "12"),
      mm("Door height", "1815"),
      mm("Door width (regular)", "600"),
      mm("Door width (specially abled)", "900"),
      text("Hinges", "3, rubber lined"),
      text("Range", "Classic"),
    ],
  },
  kiddiez: {
    material: "Aluminium frame, adjustable nylon legs, stainless steel hardware",
    properties: [
      mm("Door height", "1815"),
      mm("Door width (regular)", "600"),
      mm("Cubicle depth", "1550"),
      mm("Ground clearance", "150"),
      text("Range", "Kids"),
    ],
  },
  "kiddiez-pro": {
    material: "Grade 304 or 316 stainless steel",
    properties: [
      mm("Door height", "1815"),
      mm("Door width (regular)", "600"),
      mm("Cubicle depth", "1550"),
      mm("Ground clearance", "150"),
      text("Range", "Kids"),
    ],
  },
  "urinal-modesty-panels": {
    description:
      "Our Urinal Modesty Panels provide a stylish, durable, and hygienic privacy solution for modern public restrooms. Manufactured from high-quality compact-grade laminates with a strong phenolic core and a minimum thickness of 12 mm, these panels are designed for high-traffic environments.",
    material: "Compact-grade laminate with phenolic core",
    properties: [
      mm("Panel thickness (minimum)", "12"),
      text("Standard size", "450 x 900 mm"),
      text("Standard size", "450 x 1200 mm"),
      text("Standard size", "550 x 1200 mm"),
      text("Range", "Urinal Partitions"),
    ],
  },
};

export function getProductSchema(product) {
  const details = productDetails[product.slug];
  if (!details) return null;

  const url = `${BASE_URL}/products/${product.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: details.name || product.name,
    description: details.description || product.shortDescription,
    url,
    image: [new URL(product.image, BASE_URL).href],
    brand: { "@type": "Brand", name: "Cubiloo" },
    manufacturer: { "@id": ORGANIZATION_ID },
    category: "Toilet Cubicles and Restroom Partitions",
    material: details.material,
    additionalProperty: details.properties,
  };
}

export function getBlogSchema(blog) {
  const url = `${BASE_URL}/blogs/${blog.slug}`;
  const published = new Date(blog.publishDate || blog.createdAt);
  // A post saved before its scheduled date must not look modified before it was published.
  const modified = new Date(Math.max(published, new Date(blog.updatedAt || published)));

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: blog.title.slice(0, 110),
    description: blog.metaDescription || `Read ${blog.title} on Cubiloo Cubicles.`,
    ...(blog.image ? { image: [new URL(blog.image, BASE_URL).href] } : {}),
    datePublished: published.toISOString(),
    dateModified: modified.toISOString(),
    author: {
      "@type": "Organization",
      name: "Cubiloo Cubicles",
      url: `${BASE_URL}/`,
    },
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: "en-IN",
  };
}
