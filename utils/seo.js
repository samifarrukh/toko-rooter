import { businessInfo, testimonials } from "../data/siteData.js";

export function getCanonicalSiteUrl() {
  const raw = (businessInfo && businessInfo.website) || "https://www.tokorooter.ca";
  return raw.replace(/\/+$/, "");
}

export function getBaseUrl(req) {
  if (req) {
    const proto = (req.headers["x-forwarded-proto"] || req.protocol || "https").split(",")[0].trim();
    const host = (req.headers["x-forwarded-host"] || req.get("host") || "").split(",")[0].trim();
    if (host && !/^(localhost|127\.0\.0\.1|0\.0\.0\.0)(:\d+)?$/i.test(host)) {
      return `${proto}://${host}`;
    }
  }
  return getCanonicalSiteUrl();
}

export function buildPlumberSchema(baseUrl) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    "@id": `${baseUrl}/#plumber`,
    name: businessInfo.name,
    description: `${businessInfo.ownership}. 24/7 plumbing services, drain cleaning, hot water tank replacement and repair, kitchen/vent/sink faucet installation, toilet installation and repair, sump pump installation and repair, and leaky basement repair across Edmonton, St. Albert, Sherwood Park, Leduc, Spruce Grove, and Stony Plain, Alberta.`,
    url: baseUrl,
    sameAs: [businessInfo.website],
    telephone: businessInfo.phone,
    logo: `${baseUrl}${businessInfo.logo}`,
    image: `${baseUrl}/assets/aistudio/53608_7ddca9c8.jpg`,
    areaServed: [
      { "@type": "City", name: "Edmonton", addressRegion: "AB", addressCountry: "CA" },
      { "@type": "City", name: "St. Albert", addressRegion: "AB", addressCountry: "CA" },
      { "@type": "City", name: "Sherwood Park", addressRegion: "AB", addressCountry: "CA" },
      { "@type": "City", name: "Leduc", addressRegion: "AB", addressCountry: "CA" },
      { "@type": "City", name: "Spruce Grove", addressRegion: "AB", addressCountry: "CA" },
      { "@type": "City", name: "Stony Plain", addressRegion: "AB", addressCountry: "CA" }
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        opens: "00:00",
        closes: "23:59"
      }
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: String(testimonials.length),
      bestRating: "5",
      worstRating: "1"
    }
  };
  if (businessInfo.email) {
    schema.email = businessInfo.email;
  }
  return schema;
}

export function buildBreadcrumbSchema(baseUrl, items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith("http") ? item.path : `${baseUrl}${item.path}`
    }))
  };
}

export function buildServiceSchema(baseUrl, service, canonicalPath) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.name} in Edmonton, AB`,
    serviceType: service.name,
    description: service.seo.description,
    url: `${baseUrl}${canonicalPath}`,
    provider: {
      "@id": `${baseUrl}/#plumber`
    },
    areaServed: [
      { "@type": "City", name: "Edmonton" },
      { "@type": "City", name: "St. Albert" },
      { "@type": "City", name: "Sherwood Park" },
      { "@type": "City", name: "Leduc" },
      { "@type": "City", name: "Spruce Grove" },
      { "@type": "City", name: "Stony Plain" }
    ]
  };
}

export function buildFaqSchema(faqList) {
  if (!faqList || faqList.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqList.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a
      }
    }))
  };
}

export function buildSeoPayload(req, {
  title,
  description,
  keywords,
  canonicalPath,
  ogImage = "/assets/aistudio/53608_7ddca9c8.jpg",
  ogType = "website",
  noindex = false,
  breadcrumbs = null,
  extraSchemas = []
}) {
  const baseUrl = getCanonicalSiteUrl();
  const normalizedPath = canonicalPath === "/" ? "/" : (canonicalPath.endsWith("/") ? canonicalPath : `${canonicalPath}/`);
  const canonicalUrl = `${baseUrl}${normalizedPath}`;
  const fullOgImage = ogImage.startsWith("http") ? ogImage : `${baseUrl}${ogImage}`;

  const schemas = [buildPlumberSchema(baseUrl)];
  if (breadcrumbs && breadcrumbs.length > 0) {
    schemas.push(buildBreadcrumbSchema(baseUrl, breadcrumbs));
  }
  for (const s of extraSchemas) {
    if (s) schemas.push(s);
  }

  return {
    title,
    description,
    keywords,
    canonicalUrl,
    canonicalPath: normalizedPath,
    ogImage: fullOgImage,
    ogType,
    noindex,
    schemas
  };
}
