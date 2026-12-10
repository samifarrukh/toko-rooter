import mongoose from "mongoose";
import express from "express";
import multer from "multer";
import path from "path";
import Booking from "../models/plumber.js";
import { GoogleGenAI } from "@google/genai";
import {
  businessInfo,
  services,
  emergencyPageData,
  serviceAreas,
  testimonials,
  faqCategories,
  getServiceBySlug,
  getAreaBySlug
} from "../data/siteData.js";
import {
  getCanonicalSiteUrl,
  buildSeoPayload,
  buildServiceSchema,
  buildFaqSchema
} from "../utils/seo.js";

const router = express.Router();
let aiClient = null;

function getGeminiClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      return null;
    }
    try {
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build"
          }
        }
      });
    } catch (initError) {
      console.error("Failed to initialize Gemini AI Client:", initError);
      return null;
    }
  }
  return aiClient;
}

// In-memory fallback store when MongoDB is offline
const mockBookings = [];
const isDbConnected = () => mongoose.connection.readyState === 1;

// Safe memory-only upload handler for optional quote photos
const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 3 * 1024 * 1024, files: 5 },
  fileFilter: (req, file, cb) => {
    if (ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPG, PNG, and WebP images are allowed."));
    }
  }
});

function handleOptionalUpload(req, res, next) {
  const contentType = req.headers["content-type"] || "";
  if (!contentType.includes("multipart/form-data")) {
    return next();
  }
  upload.array("photos", 5)(req, res, (err) => {
    if (err) {
      req.uploadError = err.message || "Invalid file upload.";
    }
    next();
  });
}

function asCleanString(val, maxLen = 1000) {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}

// Make shared brand data available to all views
router.use((req, res, next) => {
  res.locals.businessInfo = businessInfo;
  res.locals.services = services;
  res.locals.serviceAreas = serviceAreas;
  res.locals.testimonials = testimonials;
  res.locals.currentPath = req.path;
  next();
});

// ========================
// AUTH & ADMIN PORTAL
// ========================
router.get("/login", (req, res) => {
  res.render("login", { error: null });
});

router.post("/login", (req, res) => {
  const username = asCleanString(req.body.username, 120);
  const password = asCleanString(req.body.password, 120);
  const expectedUser = process.env.LOGIN_USERNAME;
  const expectedPass = process.env.LOGIN_PASSWORD;
  if (!expectedUser || !expectedPass) {
    return res.render("login", { error: "Admin login credentials are not configured in environment variables." });
  }
  if (username === expectedUser && password === expectedPass) {
    req.session.user = username;
    return res.redirect("/dashboard");
  }
  return res.render("login", { error: "Invalid username or password." });
});

router.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
});

// ========================
// PUBLIC SEO & WEBSITE PAGES
// ========================
router.get("/", (req, res) => {
  const homepageFaqs = [
    faqCategories[0].items[0],
    faqCategories[1].items[0],
    faqCategories[2].items[0],
    faqCategories[4].items[1]
  ];
  const seo = buildSeoPayload(req, {
    title: "Toko Rooter | 24/7 Plumber Edmonton, St. Albert & Sherwood Park",
    description: "Locally Canadian owned and operated. 24/7 plumbing repair, hot water tanks, drain & sewer clearing, toilets, faucets, and sump pumps in Edmonton, AB.",
    keywords: "plumber Edmonton, Toko Rooter, 24/7 plumbing Edmonton, hot water tanks Edmonton, drain cleaning Edmonton, sump pumps Edmonton",
    canonicalPath: "/",
    ogImage: "/assets/aistudio/53608_7ddca9c8.jpg",
    extraSchemas: [buildFaqSchema(homepageFaqs)]
  });
  res.render("homepage", { seo, homepageFaqs });
});

router.get("/about", (req, res) => {
  const seo = buildSeoPayload(req, {
    title: "About Toko Rooter | Edmonton Plumbing, Heating & Drain Pros",
    description: "Meet Toko Rooter—locally Canadian owned and operated plumbers serving Edmonton, St. Albert, and Sherwood Park 24/7 with honest quotes and careful workmanship.",
    keywords: "about Toko Rooter, locally owned plumber Edmonton, Edmonton plumbing company",
    canonicalPath: "/about/",
    ogImage: "/images/about-edmonton-plumber.jpg",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About", path: "/about/" }
    ]
  });
  res.render("about", { seo });
});

router.get("/services", (req, res) => {
  const seo = buildSeoPayload(req, {
    title: "Plumbing, Hot Water & Drain Services Edmonton | Toko Rooter",
    description: "Explore Toko Rooter services in Edmonton, AB: plumbing repair, hot water tanks, drain & sewer cleaning, toilet installs, kitchen faucets, and sump pumps.",
    keywords: "plumbing services Edmonton, hot water tank service Edmonton, drain cleaning Edmonton, sump pump Edmonton",
    canonicalPath: "/services/",
    ogImage: "/images/water-heater.jpg",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services/" }
    ]
  });
  res.render("service", { seo });
});

router.get("/services/:slug", (req, res, next) => {
  const slug = asCleanString(req.params.slug, 80).toLowerCase();
  const service = getServiceBySlug(slug);
  if (!service) return next();

  const relatedServices = (service.relatedSlugs || []).map((relSlug) => {
    if (relSlug === "emergency-plumbing") {
      return {
        name: "24/7 Emergency Plumbing",
        shortName: "Emergency Plumbing",
        heroSubtitle: emergencyPageData.heroSubtitle,
        url: "/emergency-plumbing/"
      };
    }
    const found = getServiceBySlug(relSlug);
    return found ? { ...found, url: `/services/${found.slug}/` } : null;
  }).filter(Boolean);

  const canonicalPath = `/services/${service.slug}/`;
  const seo = buildSeoPayload(req, {
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords,
    canonicalPath,
    ogImage: service.cardImage,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services/" },
      { name: service.name, path: canonicalPath }
    ],
    extraSchemas: [
      buildServiceSchema(getCanonicalSiteUrl(), service, canonicalPath),
      buildFaqSchema(service.faqs)
    ]
  });

  res.render("service-detail", { seo, service, relatedServices });
});

router.get("/emergency-plumbing", (req, res) => {
  const seo = buildSeoPayload(req, {
    title: emergencyPageData.seo.title,
    description: emergencyPageData.seo.description,
    keywords: emergencyPageData.seo.keywords,
    canonicalPath: "/emergency-plumbing/",
    ogImage: "/assets/aistudio/53608_7ddca9c8.jpg",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Emergency Plumbing", path: "/emergency-plumbing/" }
    ],
    extraSchemas: [buildFaqSchema(emergencyPageData.faqs)]
  });
  res.render("emergency-plumbing", { seo, emergency: emergencyPageData });
});

router.get("/service-areas/:slug", (req, res, next) => {
  const slug = asCleanString(req.params.slug, 80).toLowerCase();
  const area = getAreaBySlug(slug);
  if (!area) return next();

  const canonicalPath = `/service-areas/${area.slug}/`;
  const seo = buildSeoPayload(req, {
    title: area.seo.title,
    description: area.seo.description,
    keywords: area.seo.keywords,
    canonicalPath,
    ogImage: area.cardImage || "/assets/aistudio/53608_7ddca9c8.jpg",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: area.fullLabel, path: canonicalPath }
    ],
    extraSchemas: [buildFaqSchema(area.faqs)]
  });

  res.render("service-area", { seo, area });
});

router.get("/faq", (req, res) => {
  const allFaqs = faqCategories.flatMap((c) => c.items);
  const seo = buildSeoPayload(req, {
    title: "Edmonton Plumbing FAQs | Hot Water Tanks, Drains & More | Toko Rooter",
    description: "Get clear answers to common Edmonton plumbing questions about hot water tanks, main line sewer clogs, sump pumps, toilet repairs, and 24/7 dispatch.",
    keywords: "plumbing FAQ Edmonton, hot water tank FAQ, drain cleaning FAQ, Toko Rooter FAQ",
    canonicalPath: "/faq/",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "FAQ", path: "/faq/" }
    ],
    extraSchemas: [buildFaqSchema(allFaqs)]
  });
  res.render("faq", { seo, faqCategories });
});

router.get("/frequently-asked-questions", (req, res) => {
  res.redirect(301, "/faq/");
});

router.get("/contact", (req, res) => {
  const success = req.query.success === "true";
  const errorMsg = asCleanString(req.query.error, 240);
  const selectedService = asCleanString(req.query.service, 80);
  const selectedLocation = asCleanString(req.query.location, 80) || "Edmonton, AB";

  const seo = buildSeoPayload(req, {
    title: "Contact & Book a Plumber in Edmonton 24/7 | Toko Rooter",
    description: "Book 24/7 plumbing service or request a quote from Toko Rooter in Edmonton, St. Albert, Sherwood Park, Leduc, Spruce Grove, and Stony Plain. Call 780-709-1080 or submit your request online.",
    keywords: "contact Toko Rooter, book plumber Edmonton, plumbing quote Edmonton, 24/7 emergency plumber phone",
    canonicalPath: "/contact/",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact/" }
    ]
  });

  res.render("contact", {
    seo,
    success,
    errorMsg,
    selectedService,
    selectedLocation,
    message: "Thank you! Toko Rooter has received your request and will reach out shortly."
  });
});

// ========================
// TECHNICAL SEO: SITEMAP & ROBOTS
// ========================
function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Accurate YYYY-MM-DD lastmod only for pages meaningfully updated/added recently
const MEANINGFUL_LASTMOD = {
  "/": "2026-12-10",
  "/services/": "2026-12-10",
  "/services/leaky-basement-repair/": "2026-12-10",
  "/services/storm-drain-cleaning/": "2026-12-10",
  "/services/main-water-valve-repair-replacement/": "2026-12-10",
  "/services/drain-and-sewer/": "2026-12-09",
  "/services/sewer-drain-unclogging-repair/": "2026-12-09",
  "/services/video-camera-inspection-locating/": "2026-12-09",
  "/service-areas/edmonton/": "2026-12-09",
  "/service-areas/st-albert/": "2026-12-09",
  "/service-areas/sherwood-park/": "2026-12-09",
  "/service-areas/leduc/": "2026-12-09",
  "/service-areas/spruce-grove/": "2026-12-09",
  "/service-areas/stony-plain/": "2026-12-09"
};

router.get("/sitemap.xml", (req, res) => {
  const baseUrl = getCanonicalSiteUrl();
  const rawPaths = [
    "/",
    "/about/",
    "/services/",
    "/emergency-plumbing/",
    ...services.map((s) => `/services/${s.slug}/`),
    ...serviceAreas.map((a) => `/service-areas/${a.slug}/`),
    "/faq/",
    "/contact/"
  ];

  const seen = new Set();
  const urls = [];
  for (const rawPath of rawPaths) {
    const normalized = rawPath === "/" ? "/" : (rawPath.endsWith("/") ? rawPath : `${rawPath}/`);
    if (seen.has(normalized)) continue;
    seen.add(normalized);
    urls.push({
      loc: `${baseUrl}${normalized}`,
      lastmod: MEANINGFUL_LASTMOD[normalized] || null
    });
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((u) => {
      const lines = ["  <url>", `    <loc>${escapeXml(u.loc)}</loc>`];
      if (u.lastmod) {
        lines.push(`    <lastmod>${escapeXml(u.lastmod)}</lastmod>`);
      }
      lines.push("  </url>");
      return lines.join("\n");
    }),
    "</urlset>"
  ].join("\n");

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.send(xml);
});

router.get("/robots.txt", (req, res) => {
  const baseUrl = getCanonicalSiteUrl();
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.send(
`User-agent: *
Allow: /
Disallow: /dashboard
Disallow: /login
Disallow: /api/

Sitemap: ${baseUrl}/sitemap.xml
`
  );
});

// ========================
// LEAD CAPTURE & DASHBOARD APIs
// ========================
router.post("/booking", handleOptionalUpload, async (req, res) => {
  try {
    if (req.uploadError) {
      return res.redirect(`/contact/?error=${encodeURIComponent(req.uploadError)}#quote-form`);
    }

    // Honeypot anti-spam trap
    const honeypot = asCleanString(req.body.website_url, 100);
    if (honeypot) {
      return res.redirect("/contact/?success=true#quote-form");
    }

    const name = asCleanString(req.body.name, 120);
    const email = asCleanString(req.body.email, 160);
    const phone = asCleanString(req.body.phone, 40);
    const service = asCleanString(req.body.service, 100) || "Plumbing Services";
    const location = asCleanString(req.body.location, 100) || "Edmonton, AB";
    const address = asCleanString(req.body.address, 200);
    const formType = asCleanString(req.body.formType, 100) || "Service Request";
    const preferredDate = asCleanString(req.body.preferredDate, 40);
    const arrivalWindow = asCleanString(req.body.arrivalWindow, 40);
    const message = asCleanString(req.body.message, 2500);

    const phoneDigits = phone.replace(/\D/g, "");
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (name.length < 2 || !emailValid || phoneDigits.length < 10 || message.length < 3) {
      return res.redirect(`/contact/?error=${encodeURIComponent("Please provide a valid name, email, 10-digit phone number, and details.")}#quote-form`);
    }

    const photoNames = Array.isArray(req.files)
      ? req.files.map((f) => path.basename(f.originalname).replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80))
      : [];

    const payload = {
      name,
      email,
      phone,
      service,
      location,
      address,
      formType,
      preferredDate,
      arrivalWindow,
      message,
      photoNames,
      status: "Pending"
    };

    if (isDbConnected()) {
      await Booking.create(payload);
    } else {
      mockBookings.unshift({
        _id: `mock_${Date.now()}`,
        ...payload,
        createdAt: new Date()
      });
    }

    return res.redirect("/contact/?success=true#quote-form");
  } catch (error) {
    console.error("BOOKING ERROR:", error.message);
    return res.status(500).redirect(`/contact/?error=${encodeURIComponent("Unable to save request right now. Please call 780-709-1080.")}#quote-form`);
  }
});

router.get("/dashboard", async (req, res) => {
  try {
    if (!req.session.user) return res.redirect("/login");
    const allBookings = isDbConnected()
      ? await Booking.find().sort({ createdAt: -1 })
      : [...mockBookings];
    res.render("dashboard", { booking: allBookings });
  } catch (error) {
    console.error("DASHBOARD ERROR:", error.message);
    res.status(500).send("System Error: " + error.message);
  }
});

router.post("/delete/:id", async (req, res) => {
  try {
    if (!req.session.user) return res.status(401).send("Unauthorized");
    const id = asCleanString(req.params.id, 80);
    if (isDbConnected()) {
      await Booking.findByIdAndDelete(id);
    } else {
      const idx = mockBookings.findIndex((b) => b._id === id);
      if (idx !== -1) mockBookings.splice(idx, 1);
    }
    res.redirect("/dashboard");
  } catch (error) {
    console.error("DELETE ERROR:", error.message);
    res.status(500).send("Error deleting booking");
  }
});

const VALID_STATUSES = new Set(["Pending", "Approved", "Rejected", "Completed"]);
router.post("/status/:id", async (req, res) => {
  try {
    if (!req.session.user) return res.status(401).send("Unauthorized");
    const id = asCleanString(req.params.id, 80);
    const status = asCleanString(req.body.status, 30);
    if (!VALID_STATUSES.has(status)) {
      return res.status(400).send("Invalid status value");
    }
    if (isDbConnected()) {
      await Booking.findByIdAndUpdate(id, { status });
    } else {
      const item = mockBookings.find((b) => b._id === id);
      if (item) item.status = status;
    }
    res.redirect("/dashboard");
  } catch (error) {
    console.error("STATUS UPDATE ERROR:", error.message);
    res.status(500).send("Error updating booking status");
  }
});

router.post("/api/chat", async (req, res) => {
  try {
    const message = asCleanString(req.body.message, 800);
    if (!message) return res.status(400).json({ error: "Message is required" });

    const msg = message.toLowerCase();
    let reply = "";

    if (msg.includes("price") || msg.includes("cost") || msg.includes("how much") || msg.includes("quote")) {
      reply = "Pricing depends on the plumbing job. Toko Rooter provides clear estimates before starting work (with Senior Discounts Available)—call 780-709-1080 or submit a quote request on our Contact page!";
    } else if (msg.includes("book") || msg.includes("appointment") || msg.includes("hire") || msg.includes("schedule")) {
      reply = "You can book a service or request a quote on our Contact page, or call 780-709-1080 24/7 across Edmonton, St. Albert, Sherwood Park, Leduc, Spruce Grove, and Stony Plain.";
    } else if (msg.includes("emergency") || msg.includes("burst") || msg.includes("flood") || msg.includes("backup")) {
      reply = "EMERGENCY! Shut off your main water valve if leaking and call Toko Rooter immediately at 780-709-1080. We operate 24/7 across Greater Edmonton with a 30–60 minute dispatch target.";
    }

    const ai = getGeminiClient();
    if (ai && !reply) {
      try {
        const prompt = `You are a helpful plumbing assistant for "Toko Rooter" (https://www.tokorooter.ca/) in Edmonton, St. Albert, Sherwood Park, Leduc, Spruce Grove, and Stony Plain, Alberta.
Services offered: 24/7 Emergency Plumbing (780-709-1080), Plumbing Services, Drain Cleaning, Hot Water Tank Replacement and Repair, Kitchen, Vent and Sink Faucet Installation, Toilet Installation and Repair, Sump Pump New Installation and Repair, Leaky Basement Repair, Sewer Drain Unclogging & Repair, Video Camera Inspection and Locating, Storm Drain Cleaning, and Main Water Valve Repair & Replacement. Senior Discounts Available.
Rules: Keep answers concise (2-3 sentences), factual, polite, plain text (no markdown), and never invent warranties, prices, or emails. Direct users to call 780-709-1080 or use the Contact page.
User: ${message}`;

        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: prompt
        });
        reply = response.text;
      } catch (aiError) {
        console.error("AI Error:", aiError.message);
        if (aiError.message && (aiError.message.includes("429") || aiError.message.includes("quota"))) {
          reply = "We are experiencing high chat volume—please call our 24/7 Edmonton line at 780-709-1080 for immediate help!";
        } else if (!reply) {
          reply = "Please call our 24/7 Edmonton team at 780-709-1080 or visit our Contact page for help right away!";
        }
      }
    }

    if (!reply) {
      reply = "I can help answer questions about plumbing services, drain cleaning, storm drain cleaning, main water valve repair & replacement, sewer drain unclogging & repair, video camera inspection and locating, hot water tanks, kitchen/vent/sink faucets, toilets, sump pumps, or leaky basement repair. Call 780-709-1080 24/7 or visit our Contact page!";
    }

    res.json({ reply });
  } catch (error) {
    console.error("Chatbot Engine Error:", error);
    res.status(500).json({ error: "Failed to process chat" });
  }
});

// ========================
// 404 CATCH-ALL HANDLER
// ========================
router.use((req, res) => {
  const seo = buildSeoPayload(req, {
    title: "Page Not Found (404) | Toko Rooter Edmonton",
    description: "The requested page could not be found on Toko Rooter.",
    canonicalPath: req.path,
    noindex: true
  });
  res.status(404).render("404", { seo });
});

export default router;
