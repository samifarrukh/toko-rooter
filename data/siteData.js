export const businessInfo = {
  name: "Toko Rooter",
  legalDisplay: "Toko Rooter — Plumbing, Heating & Drain Services",
  tagline: "Plumbing, Heating & Drain Services",
  ownership: "Locally Canadian Owned & Operated",
  phone: "780-709-1080",
  phoneDisplay: "780-709-1080",
  phoneHref: "tel:+17807091080",
  whatsappHref: "https://wa.me/17806046878",
  website: "https://www.tokorooter.ca/",
  email: process.env.BUSINESS_EMAIL && process.env.BUSINESS_EMAIL.includes("@") ? process.env.BUSINESS_EMAIL : null,
  hours: "24 Hours / 7 Days a Week",
  hoursShort: "Open 24/7 Plumbing & Sewer Drain Solutions",
  dispatchTime: "30-60 Minutes Dispatch",
  region: "Edmonton, Alberta, Canada",
  serviceAreaSummary: "Edmonton, St. Albert, Sherwood Park, Leduc, Spruce Grove & Stony Plain",
  highlights: [
    "Locally Canadian Owned & Operated",
    "Fast, Reliable & Professional",
    "24/7 Plumbing and Sewer Drain Solutions",
    "Senior Discounts Available"
  ],
  logo: "/images/toko-rooter-logo.jpg",
  favicon: "/images/toko-rooter-logo.jpg",
  heroBackdrop: "/assets/aistudio/53608_7ddca9c8.jpg",
  edmontonMapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2367.279193845367!2d-113.4817855!3d53.6063219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x65fc2158651dd677%3A0xabf46de82f535c62!2sRooter%20King%20Canada!5e0!3m2!1sen!2s!4v1796785296269!5m2!1sen!2s",
  edmontonMapLink: "https://www.google.com/maps/search/?api=1&query=53.6063219,-113.4817855"
};

// Strictly verified genuine reviews from original Toko Rooter homepage.ejs
export const testimonials = [
  {
    name: "Chamili Laskar",
    initials: "CL",
    location: "Edmonton, AB",
    rating: 5,
    service: "Hot Water Tanks",
    quote: "I had my hot water tank removed and a new one installed a few days ago. The job was done quite carefully and neatly. Reasonable price!"
  },
  {
    name: "Sajjad Khandker",
    initials: "SK",
    location: "Edmonton, AB",
    rating: 5,
    service: "Kitchen & Drain Services",
    quote: "Excellent plumbing service and reasonable price. Setup the bathroom vanity with basin and unclogged the drainage pipe of my house."
  },
  {
    name: "Jebin Thomas",
    initials: "JT",
    location: "Edmonton, AB",
    rating: 5,
    service: "Plumbing & Repair",
    quote: "Excellent and timely service will recommend to everyone who ever wants a plumbing related job."
  },
  {
    name: "Kazi Aurangzeb",
    initials: "KA",
    location: "Edmonton, AB",
    rating: 5,
    service: "General Plumbing",
    quote: "Excellent service and highly recommended. Professional and fast."
  },
  {
    name: "Shabbir Ahmed",
    initials: "SA",
    location: "Edmonton, AB",
    rating: 5,
    service: "Plumbing Service",
    quote: "Extremely professional and friendly person. Great service overall."
  }
];

// Preserves original Toko Rooter services & descriptions expanded naturally for dedicated Edmonton SEO pages
export const services = [
  {
    slug: "plumbing-repair",
    name: "Plumbing Services",
    shortName: "Plumbing Services",
    formValue: "Plumbing Services",
    iconKey: "wrench",
    badgeShortLabel: "REPAIR",
    cardImage: "/images/home-tools1.jpg",
    cardAlt: "Plumbing repair tools, copper pipes, and shutoff valves used by Toko Rooter in Edmonton",
    heroImage: "/assets/aistudio/53608_7ddca9c8.jpg",
    heroAlt: "Plumber repairing residential copper water pipes and shutoff valve in Edmonton",
    detailImage: "/images/home-tools2.jpg",
    detailAlt: "Plumbing technician tightening chrome P-trap pipe under residential sink",
    cardSummary: "Comprehensive general plumbing repairs for residential and commercial properties. We fix leaks, pipes, and general maintenance.",
    seo: {
      title: "Plumbing Repair Edmonton | Leak Detection & Pipe Fixing | Toko Rooter",
      description: "Comprehensive general plumbing repairs for residential and commercial properties in Edmonton, AB. Toko Rooter fixes leaks, pipes, and valves 24/7.",
      keywords: "plumbing repair Edmonton, leak detection Edmonton, pipe repair Edmonton, residential plumber Edmonton, Toko Rooter"
    },
    heroH1: "Plumbing & Repair Services in Edmonton",
    heroSubtitle: "Comprehensive general plumbing repairs for residential and commercial properties across Edmonton, St. Albert, and Sherwood Park.",
    topIssues: [
      {
        title: "Leaks Happen",
        text: "A dripping faucet or weeping pipe fitting might seem minor, but it adds up fast. We fix the leak properly so it does not come back."
      },
      {
        title: "Faulty Valves",
        text: "Corroded or stuck shutoff valves stop you from turning water off quickly when a fixture or supply hose starts leaking."
      },
      {
        title: "Outdated Piping",
        text: "Aging copper joints, frozen lines, or worn seals put your home at risk. We repair damaged piping cleanly to protect your property."
      }
    ],
    introEyebrow: "GENERAL PLUMBING",
    introHeading: "Comprehensive Plumbing Repairs for Edmonton Properties",
    introText: "From a leaking basement copper pipe during freezing Edmonton temperatures to an unexpected drip beneath a bathroom vanity, Toko Rooter provides reliable, honest diagnostics and repairs with upfront quotes and no hidden surprises.",
    solutionsHeading: "Plumbing Repair Solutions",
    solutionsSubheading: "Expert leak repair, pipe fixing, and general maintenance completed neatly on the first visit.",
    solutions: [
      {
        title: "Leak Repair & Detection",
        image: "/assets/aistudio/53608_7ddca9c8.jpg",
        imageAlt: "Technician fixing leaking copper pipe and shutoff valve",
        summary: "Targeted leak detection and repair for pressurized supply pipes, shutoff valves, hose bibs, and basement utility lines.",
        points: ["Pressurized water line checks", "Copper & PEX section repairs", "Clean workspace protection"]
      },
      {
        title: "Pipe & Valve Fixing",
        image: "/images/home-tools1.jpg",
        imageAlt: "Copper piping, brass ball valves, and pipe wrench",
        summary: "Replacing worn gate valves, leaking fixture stops, and split water lines with durable brass quarter-turn valves.",
        points: ["Main shutoff valve replacement", "Fixture stop valve upgrades", "Cold-weather pipe repairs"]
      },
      {
        title: "General Maintenance",
        image: "/images/home-tools2.jpg",
        imageAlt: "Gloved plumber servicing under-sink P-trap and valves",
        summary: "Dependable everyday plumbing repairs and preventative checks for Edmonton homeowners and local businesses.",
        points: ["Drain trap & seal fixes", "Pressure & connection checks", "Upfront pricing before work starts"]
      }
    ],
    whyUpgradeHeading: "Proper Mechanical Fixes Without Shortcuts",
    whyUpgradeText: "Temporary tape or sealants rarely hold under household water pressure. Toko Rooter fixes the cause of the leak cleanly and tests every joint under full pressure before finishing.",
    includedItems: [
      "Visual and pressure inspection of leaking supply or drain lines",
      "Repair or replacement of damaged copper, PEX, or drain trap assemblies",
      "Quarter-turn shutoff valve upgrades for reliable water isolation",
      "Full pressure test and leak verification on completed work",
      "Upfront quotes with no hidden surprises",
      "Clean, tidy work space left dry"
    ],
    benefits: [
      { title: "Stops Water Damage Fast", text: "Prompt leak repair protects drywall, flooring, and cabinets from hidden moisture spread." },
      { title: "Honest Pricing", text: "Upfront quotes with no hidden surprises. We value your trust over everything else." },
      { title: "24/7 Emergency Support", text: "Call 780-709-1080 any hour with a 30-60 minute dispatch target across Edmonton." },
      { title: "Locally Canadian Owned", text: "Committed to serving our neighbours in Edmonton, St. Albert, and Sherwood Park." }
    ],
    processSteps: [
      { step: "STEP 1", title: "Book Online or Call", text: "Call 780-709-1080 or submit our online form to tell us what pipe or fixture is leaking." },
      { step: "STEP 2", title: "On-Site Assessment", text: "We inspect the affected plumbing, explain what is needed, and confirm clear pricing upfront." },
      { step: "STEP 3", title: "We Fix It Right", text: "Once approved, we complete the repair properly, test water flow, and leave your home clean." }
    ],
    faqs: [
      {
        q: "What should I do if a water pipe starts leaking inside my Edmonton home?",
        a: "Shut off your main water shutoff valve right away, open a cold tap on the lowest level to relieve pressure, and call Toko Rooter at 780-709-1080."
      },
      {
        q: "Do you handle small plumbing repairs as well as larger pipe replacements?",
        a: "Yes. We handle everything from dripping shutoff valves and under-sink P-traps to burst basement supply lines."
      },
      {
        q: "How fast can Toko Rooter respond in Edmonton?",
        a: "We operate 24 Hours / 7 Days a Week with a 30-60 minute dispatch target for urgent plumbing calls."
      },
      {
        q: "Do you provide upfront quotes before starting work?",
        a: "Yes. We provide honest quotes with no hidden surprises before beginning any repair."
      }
    ],
    relatedSlugs: ["hot-water-tanks", "drain-and-sewer", "kitchen-and-faucets"]
  },
  {
    slug: "hot-water-tanks",
    name: "Hot Water Tank Replacement and Repair",
    shortName: "Hot Water Tanks",
    formValue: "Hot Water Tank Replacement and Repair",
    iconKey: "flame",
    badgeShortLabel: "HOT WATER",
    cardImage: "/images/water-heater.jpg",
    cardAlt: "Residential hot water tank installed neatly by Toko Rooter in Edmonton",
    heroImage: "/images/water-heater.jpg",
    heroAlt: "Residential gas hot water tank with copper piping in Edmonton mechanical room",
    detailImage: "/images/water-heater.jpg",
    detailAlt: "Residential hot water tank installation and replacement in Edmonton, AB",
    cardSummary: "Professional replacement and repair of hot water tanks. Standard, energy-efficient, and tankless options available.",
    seo: {
      title: "Hot Water Tank Repair & Replacement Edmonton | Toko Rooter",
      description: "Professional replacement and repair of all hot water tank types in Edmonton, AB. Energy-efficient and tankless water heater options by Toko Rooter.",
      keywords: "hot water tank Edmonton, hot water tank replacement Edmonton, water heater repair Edmonton, tankless water heater Edmonton"
    },
    heroH1: "Hot Water Tanks Repair & Replacement Edmonton",
    heroSubtitle: "Professional replacement and repair of hot water tanks across Edmonton, St. Albert, and Sherwood Park. Energy-efficient and tankless options available.",
    topIssues: [
      {
        title: "Cold Showers",
        text: "Running out of hot water mid-shower or getting only lukewarm water signals a failing thermostat, burner, or tank element."
      },
      {
        title: "Water Worries",
        text: "Loud popping noises or rust-coloured hot water warn of mineral sediment buildup inside an aging water heater."
      },
      {
        title: "Leaking Tank Base",
        text: "Puddles under your water heater mean a failing valve or rusted tank shell that needs fast attention to prevent flooding."
      }
    ],
    introEyebrow: "HOT WATER SYSTEMS",
    introHeading: "Careful Hot Water Tank Replacement & Repair in Edmonton",
    introText: "Reliable hot water is a must through cold Edmonton winters. Whether your water heater needs a quick component fix or old tank removal and a clean new installation, Toko Rooter sets up standard and tankless water heaters carefully and neatly.",
    solutionsHeading: "Hot Water Tank Services",
    solutionsSubheading: "New installs, fast repairs, and tankless options tailored to your household.",
    solutions: [
      {
        title: "New Hot Water Tank Install",
        image: "/images/water-heater.jpg",
        imageAlt: "New residential gas water heater installation",
        summary: "Careful removal of your failed unit and neat installation of a reliable residential tank sized for your home.",
        points: ["Safe drain & old tank removal", "Clean copper & valve hookups", "Tested heating & recovery"]
      },
      {
        title: "Fast Tank Repairs",
        image: "/assets/aistudio/53608_7ddca9c8.jpg",
        imageAlt: "Plumber testing water heater shutoff valves",
        summary: "Troubleshooting pilot lights, gas control valves, dripping relief valves, and inconsistent hot water temperatures.",
        points: ["Thermostat & burner checks", "Relief & drain valve service", "Honest repair vs. replace advice"]
      },
      {
        title: "Tankless Water Heater Options",
        image: "/images/home-tools1.jpg",
        imageAlt: "Brass valves and copper pipe components for tankless setup",
        summary: "Energy-efficient on-demand tankless systems for continuous hot water and compact utility rooms.",
        points: ["Continuous hot water supply", "Space-saving wall mount", "Matched to household demand"]
      }
    ],
    whyUpgradeHeading: "Removed & Installed Carefully and Neatly",
    whyUpgradeText: "Edmonton homeowners recommend Toko Rooter for careful, neat hot water tank removals and installations at reasonable prices. We protect your basement floor, verify venting and valves, and test everything before leaving.",
    includedItems: [
      "Full assessment to determine repair vs. tank replacement",
      "Careful draining and clean removal of the old hot water tank",
      "Installation of standard, power-vent, or tankless options",
      "Check of water shutoff valves, copper lines, and venting",
      "Complete fill, purge, and temperature test",
      "Reasonable price explained upfront before work starts"
    ],
    benefits: [
      { title: "Fast Hot Water Recovery", text: "24/7 response when your water heater stops working or starts leaking overnight." },
      { title: "Careful, Neat Setup", text: "Clean pipe connections and tidy mechanical room finish praised by Edmonton customers." },
      { title: "Energy-Efficient Options", text: "Guidance on standard tanks and tankless water heaters suited to your home." },
      { title: "Reasonable Pricing", text: "Honest estimates with no unnecessary products pushed." }
    ],
    processSteps: [
      { step: "STEP 1", title: "Call or Request a Quote", text: "Tell us your tank symptoms—no hot water, pilot out, or water around the base." },
      { step: "STEP 2", title: "On-Site Inspection", text: "We evaluate the water heater and venting, then provide a clear repair or replacement quote." },
      { step: "STEP 3", title: "Neat Install & Test", text: "We remove the old unit carefully, install your new system, and verify hot water flow." }
    ],
    faqs: [
      {
        q: "How do I know if my hot water tank needs repair or replacement?",
        a: "Leaks coming directly from the steel tank shell usually require replacement. Pilot, thermostat, or external valve issues can often be repaired."
      },
      {
        q: "Do you offer energy-efficient and tankless water heater options?",
        a: "Yes. We provide standard residential tanks as well as energy-efficient and tankless options."
      },
      {
        q: "Do you remove the old hot water tank?",
        a: "Yes. We drain and remove your old tank carefully and leave the utility area neat."
      },
      {
        q: "Are hot water tank emergencies covered 24/7 in Edmonton?",
        a: "Yes. Call 780-709-1080 any hour if your tank is leaking or has stopped heating."
      }
    ],
    relatedSlugs: ["plumbing-repair", "sump-pumps", "drain-and-sewer"]
  },
  {
    slug: "drain-and-sewer",
    name: "Drain Cleaning",
    shortName: "Drain Cleaning",
    formValue: "Drain Cleaning",
    iconKey: "waves",
    badgeShortLabel: "DRAIN & SEWER",
    cardImage: "/assets/aistudio/WhatsApp_Image_2026-12-09_at_6.08.33_AM_065c95fd.jpeg",
    cardAlt: "Plumbing technician operating RIDGID drum drain cleaning machine in Edmonton",
    heroImage: "/assets/aistudio/WhatsApp_Image_2026-12-09_at_6.08.33_AM_065c95fd.jpeg",
    heroAlt: "RIDGID drum drain cleaning equipment operated by Toko Rooter technician",
    detailImage: "/images/pro2.jpg",
    detailAlt: "Main line rooter drain cleaning machine on job site",
    cardSummary: "Advanced drain and sewer cleaning services using high-pressure technology to clear clogs and inspect main lines.",
    seo: {
      title: "Drain & Sewer Cleaning Edmonton | Main Line & Camera Inspection | Toko Rooter",
      description: "Advanced drain and sewer cleaning services in Edmonton, AB using high-pressure clearing, main line rooters, and sewer camera inspections by Toko Rooter.",
      keywords: "drain cleaning Edmonton, sewer cleaning Edmonton, main line clog Edmonton, sewer inspection Edmonton, rooter service Edmonton"
    },
    heroH1: "Drain & Sewer Cleaning in Edmonton",
    heroSubtitle: "Advanced drain and sewer cleaning using high-pressure technology, mechanical main-line clearing, and sewer inspections across Edmonton.",
    topIssues: [
      {
        title: "Slow or Gurgling Drains",
        text: "Multiple slow sinks or gurgling toilets often signal a main line obstruction building inside your home's sewer drain."
      },
      {
        title: "Basement Floor Backup",
        text: "Water rising in a basement floor drain needs rapid main-line rooter clearing before wastewater spreads."
      },
      {
        title: "Stubborn Recurring Clogs",
        text: "Grease buildup and tree roots in older Edmonton lines require thorough mechanical clearing and camera checks."
      }
    ],
    introEyebrow: "CLEAR DRAINS & SEWERS",
    introHeading: "Main Line Cleaning, Clog Removal & Sewer Inspections",
    introText: "Liquid drain chemicals rarely fix stubborn clogs and can harm household piping. Toko Rooter clears kitchen, bathroom, floor, and main building sewer lines with commercial rooters, high-pressure technology, and camera inspections.",
    solutionsHeading: "Drain & Sewer Services",
    solutionsSubheading: "Thorough clearing and inspection to restore fast drainage and protect your basement.",
    solutions: [
      {
        title: "Main Line Cleaning",
        image: "/images/pro2.jpg",
        imageAlt: "Heavy-duty main sewer rooter machine",
        summary: "Powerful rooter clearing for blocked main building drains, floor drains, and backed-up sewer lines.",
        points: ["Clears stubborn obstructions", "Restores full sewer flow", "24/7 backup dispatch"]
      },
      {
        title: "Sewer Camera Inspection",
        image: "/images/pro1.jpg",
        imageAlt: "Waterproof sewer inspection camera screen",
        summary: "Visual pipe inspection inside underground sewer laterals to check for roots, buildup, or damaged pipe sections.",
        points: ["Pinpoints blockage location", "Checks pipe interior condition", "Ideal for repeat clogs"]
      },
      {
        title: "High-Pressure Clog Removal",
        image: "/assets/aistudio/WhatsApp_Image_2026-12-09_at_6.08.33_AM_065c95fd.jpeg",
        imageAlt: "RIDGID drum drain cleaning machine clearing tough clogs",
        summary: "High-pressure drain clearing to scour grease, soap scale, and residue from sink, laundry, and floor drains.",
        points: ["Safe on household pipes", "No caustic drain chemicals", "Thorough end-to-end clearing"]
      }
    ],
    whyUpgradeHeading: "Clear the Entire Line, Not Just a Pinholes Gap",
    whyUpgradeText: "When multiple drains slow down or a basement floor drain backs up, proper mechanical rooter work and sewer camera inspection make sure the blockage is truly cleared.",
    includedItems: [
      "Assessment to separate single-fixture clogs from main sewer blockages",
      "Main line cleaning through cleanout or drain access",
      "High-pressure drain clearing for heavy grease or scale",
      "Video sewer inspection when needed to inspect line health",
      "Flow verification across sinks, tubs, and floor drains",
      "Clean protective setup around floor drains"
    ],
    benefits: [
      { title: "Fast Backup Relief", text: "24/7 dispatch available when sewer backups threaten Edmonton basements." },
      { title: "Pipe-Safe Technology", text: "Mechanical and high-pressure clearing avoids harsh corrosive chemicals." },
      { title: "Clear Diagnostics", text: "Sewer inspection cameras let us verify pipe condition and spot root growth." },
      { title: "Edmonton Neighbourhood Know-How", text: "Experience with both older Edmonton sewer laterals and modern PVC/ABS systems." }
    ],
    processSteps: [
      { step: "STEP 1", title: "Identify the Affected Drains", text: "Tell us which sinks, toilets, or floor drains are backing up so we arrive equipped." },
      { step: "STEP 2", title: "Clear & Inspect Line", text: "We clear the blockage with rooter or high-pressure equipment and check flow with a camera if needed." },
      { step: "STEP 3", title: "Verify Smooth Drainage", text: "We flush multiple fixtures together and clean the work area before wrapping up." }
    ],
    faqs: [
      {
        q: "How do I know if my main sewer line is clogged versus one sink?",
        a: "If only one sink drains slowly, it is usually a branch clog. If flushing a toilet makes water gurgle or rise in a basement drain, the main sewer line is blocked."
      },
      {
        q: "Are liquid chemical drain cleaners safe?",
        a: "We recommend avoiding harsh chemical cleaners—they rarely clear main clogs and can create corrosive hazards inside standing pipe water."
      },
      {
        q: "When should I get a sewer inspection?",
        a: "Book a camera inspection if you get repeated sewer backups, have mature trees over an older line, or want clarity on drain condition."
      },
      {
        q: "Do you clear backed-up basement drains 24/7?",
        a: "Yes. Call 780-709-1080 any time for emergency drain clearing in Edmonton, St. Albert, and Sherwood Park."
      }
    ],
    relatedSlugs: ["emergency-plumbing", "toilet-services", "sump-pumps"]
  },
  {
    slug: "toilet-services",
    name: "Toilet Installation and Repair",
    shortName: "Toilet Services",
    formValue: "Toilet Installation and Repair",
    iconKey: "droplet",
    badgeShortLabel: "TOILET CARE",
    cardImage: "/images/bathroom-toilet.jpg",
    cardAlt: "Clean residential toilet and bathroom vanity serviced by Toko Rooter",
    heroImage: "/images/bathroom-toilet.jpg",
    heroAlt: "Residential bathroom toilet installation and repair in Edmonton",
    detailImage: "/images/pipe-inside2.jpg",
    detailAlt: "Professional drain auger clearing residential toilet stack blockage",
    cardSummary: "Toilet installation and overflow repair specialists. We handle emergency clogs, running tanks, and new installs.",
    seo: {
      title: "Toilet Installation & Overflow Repair Edmonton | Toko Rooter",
      description: "Toilet installation and overflow repair specialists in Edmonton, AB. Toko Rooter handles emergency clogs, running toilets, wax seals, and new installs 24/7.",
      keywords: "toilet repair Edmonton, toilet installation Edmonton, clogged toilet Edmonton, toilet overflow repair Edmonton"
    },
    heroH1: "Toilet Installation & Repair in Edmonton",
    heroSubtitle: "Toilet installation and overflow repair specialists handling emergency clog clearing, leaking wax seals, and new installs across Edmonton.",
    topIssues: [
      {
        title: "Toilet Overflows",
        text: "When plunging will not clear the bowl and water threatens to spill onto bathroom floors, prompt augering prevents water damage."
      },
      {
        title: "Running Tank Water",
        text: "A toilet that keeps refilling wastes water continuously and raises monthly utility bills."
      },
      {
        title: "Loose or Leaking Base",
        text: "Rocking bowls or moisture around the floor edge indicate a failing wax seal or flange issue."
      }
    ],
    introEyebrow: "BATHROOM SPECIALISTS",
    introHeading: "Fast Toilet Repair, Clog Clearing & Clean Replacement",
    introText: "A blocked or leaking toilet cannot wait in a busy household. Toko Rooter clears severe clogs safely without scratching porcelain, rebuilds noisy tanks, reseals leaking bases, and installs new toilets cleanly.",
    solutionsHeading: "Toilet Services We Provide",
    solutionsSubheading: "New installations, overflow repair, and stubborn clog clearing.",
    solutions: [
      {
        title: "New Toilet Installation",
        image: "/images/bathroom-toilet.jpg",
        imageAlt: "Installed white residential toilet",
        summary: "Safe removal of old units and level, watertight installation with fresh wax seals and braided supply lines.",
        points: ["Flange height inspection", "New wax ring & floor bolts", "Level, rock-free mounting"]
      },
      {
        title: "Overflow & Clog Clearing",
        image: "/images/pipe-inside2.jpg",
        imageAlt: "Closet auger clearing deep toilet line clog",
        summary: "Urgent clearing for overflowing toilets and blocked bathroom branch lines that plungers cannot move.",
        points: ["Porcelain-safe closet augering", "Stops overflow immediately", "24/7 emergency dispatch"]
      },
      {
        title: "Tank & Seal Repair",
        image: "/images/home-tools2.jpg",
        imageAlt: "Technician checking toilet water supply valve",
        summary: "Replacing worn fill valves, flappers, flush valves, and leaking base wax rings before subfloors rot.",
        points: ["Stops continuous running", "Replaces corroded shutoffs", "Multiple test flushes"]
      }
    ],
    whyUpgradeHeading: "Tight Base Seals & Quiet Flushing",
    whyUpgradeText: "A small leak beneath a toilet flange damages subflooring quietly. We inspect the flange collar, set a fresh wax seal, tighten stainless hardware properly, and verify dry seals across repeated flushes.",
    includedItems: [
      "Safe unbolting and removal of old toilets without damaging tile or vinyl",
      "Inspection and repair of toilet flange and closet bolts",
      "Fresh wax ring installation and new braided supply line check",
      "Fill valve and flapper repairs for constantly running toilets",
      "Porcelain-safe auger clearing for deep blockages",
      "Full flush test and tidy bathroom cleanup"
    ],
    benefits: [
      { title: "Emergency Clog Response", text: "24/7 help when a backed-up toilet overflows at night or on weekends." },
      { title: "Subfloor Protection", text: "Proper flange alignment and wax sealing keep moisture out of bathroom floors." },
      { title: "Lower Water Waste", text: "Fixing running tanks stops silent water loss immediately." },
      { title: "Clean Workmanship", text: "Careful handling in tight bathrooms with spotless cleanup." }
    ],
    processSteps: [
      { step: "STEP 1", title: "Turn Off Toilet Valve", text: "Close the small shutoff valve behind the toilet if it is overflowing and call 780-709-1080." },
      { step: "STEP 2", title: "Diagnose Tank, Seal or Clog", text: "We assess whether clearing, internal rebuild, or a new installation is best and quote upfront." },
      { step: "STEP 3", title: "Repair & Flush Test", text: "We complete the job neatly and verify leak-free flushes." }
    ],
    faqs: [
      {
        q: "Why does my toilet keep running every few minutes?",
        a: "A worn flapper or faulty fill valve lets water trickle from the tank into the bowl, forcing repeated refills."
      },
      {
        q: "What causes water around the bottom of a toilet?",
        a: "Usually a compressed wax seal or loose closet flange lets flush water seep under the bowl edge."
      },
      {
        q: "Can you install a new toilet I already bought?",
        a: "Yes. We remove the old unit, check the flange and shutoff valve, and install your new toilet cleanly."
      },
      {
        q: "Do you handle overflowing toilets after hours?",
        a: "Yes. Toko Rooter provides 24/7 emergency service across Edmonton, St. Albert, and Sherwood Park."
      }
    ],
    relatedSlugs: ["drain-and-sewer", "plumbing-repair", "kitchen-and-faucets"]
  },
  {
    slug: "kitchen-and-faucets",
    name: "Kitchen, Vent and Sink Faucet Installation",
    shortName: "Kitchen & Faucets",
    formValue: "Kitchen, Vent and Sink Faucet Installation",
    iconKey: "faucet",
    badgeShortLabel: "KITCHEN & TAP",
    cardImage: "/images/project6.jpg",
    cardAlt: "Installed chrome kitchen sink faucet by Toko Rooter in Edmonton",
    heroImage: "/images/project6.jpg",
    heroAlt: "Chrome kitchen sink faucet and sprayer installed cleanly",
    detailImage: "/images/project9.jpg",
    detailAlt: "Bathroom vanity faucet installation and basin plumbing",
    cardSummary: "Kitchen and vent sink repairs along with expert faucet installations and repairs for all brands.",
    seo: {
      title: "Kitchen Sink & Faucet Installation Edmonton | Vent Repair | Toko Rooter",
      description: "Kitchen and vent sink repairs along with expert faucet installations for all brands in Edmonton, AB. Book vanity & kitchen plumbing with Toko Rooter.",
      keywords: "kitchen sink repair Edmonton, faucet installation Edmonton, bathroom vanity setup Edmonton, sink vent repair Edmonton"
    },
    heroH1: "Kitchen Sinks, Vanities & Faucets Edmonton",
    heroSubtitle: "Kitchen and vent sink repairs along with expert faucet installations and bathroom vanity setups for all brands across Edmonton.",
    topIssues: [
      {
        title: "Dripping Kitchen & Bath Taps",
        text: "Worn cartridges or corroded valve seats waste water and leave hard-water stains inside sinks."
      },
      {
        title: "Under-Sink P-Trap Leaks",
        text: "Loose slip nuts, worn strainer gaskets, or dripping angle stops damage kitchen cabinets and vanities."
      },
      {
        title: "Gurgling Sinks & Vent Issues",
        text: "Slow sink drains and gurgling noises when draining often point to grease buildup or sink venting problems."
      }
    ],
    introEyebrow: "FIXTURES & VENTING",
    introHeading: "Sink Hookups, Faucet Installations & Vent Repair",
    introText: "Whether you need a leaking kitchen faucet fixed, a new bathroom vanity with basin set up neatly, or sink drain and vent repairs, Toko Rooter services all faucet brands cleanly and tests every connection under full flow.",
    solutionsHeading: "Kitchen & Faucet Services",
    solutionsSubheading: "Sink installs, faucet repair for all brands, and drain vent services.",
    solutions: [
      {
        title: "Faucet Installs & Repairs",
        image: "/images/project6.jpg",
        imageAlt: "Chrome kitchen faucet and side sprayer",
        summary: "Installation and repair of pull-down kitchen faucets, bathroom taps, and cartridges across all major brands.",
        points: ["Clean deck mounting", "Braided stainless supply lines", "Zero-drip cartridge fixes"]
      },
      {
        title: "Sink & Vanity Setups",
        image: "/images/project9.jpg",
        imageAlt: "Bathroom vanity faucet and basin setup",
        summary: "Complete drain hookups, basket strainers, P-traps, and dishwasher connections for kitchens and vanities.",
        points: ["Kitchen & vanity hookups", "Dishwasher drain routing", "Leak-tested under full basin"]
      },
      {
        title: "Vent & Drain Line Repair",
        image: "/images/home-tools2.jpg",
        imageAlt: "Plumber tightening chrome P-trap beneath sink",
        summary: "Fixing sluggish kitchen drains, gurgling traps, and faulty sink venting to keep water flowing smoothly.",
        points: ["Trap & continuous waste fixes", "Grease line clearing", "Proper sink venting checks"]
      }
    ],
    whyUpgradeHeading: "Dry Cabinets & Trouble-Free Fixtures",
    whyUpgradeText: "Edmonton homeowners trust Toko Rooter to set up bathroom vanities with basins, install faucets for all brands, and seal P-traps cleanly so cabinets stay bone dry.",
    includedItems: [
      "Removal of corroded old faucets, traps, and basket strainers",
      "Faucet installation and repair for all residential brands",
      "Bathroom vanity with basin and kitchen sink hookups",
      "P-trap, dishwasher branch, and vent repair checks",
      "Under-sink shutoff valve inspection and replacement if needed",
      "Full-basin drain and pressure leak check"
    ],
    benefits: [
      { title: "All Brands Supported", text: "Experienced installing single-handle, pull-down, and widespread faucets." },
      { title: "Protects Cabinetry", text: "Careful sealing around strainers and P-traps prevents silent cabinet drips." },
      { title: "Vent & Trap Expertise", text: "Solves gurgling kitchen sinks and sluggish branch drains." },
      { title: "Trusted Local Quality", text: "Praised by Edmonton customers for neat vanity and drain work." }
    ],
    processSteps: [
      { step: "STEP 1", title: "Tell Us What Needs Work", text: "Share whether you need a faucet replacement, vanity setup, or under-sink leak repair." },
      { step: "STEP 2", title: "Inspect Stops & Drain Height", text: "We inspect your shutoff valves, supply lines, and drain/vent layout and confirm pricing upfront." },
      { step: "STEP 3", title: "Install & Full-Flow Test", text: "We mount everything neatly and fill-test the sink with paper-dry joint inspection." }
    ],
    faqs: [
      {
        q: "Do you install kitchen and bathroom faucets purchased by homeowners?",
        a: "Yes. We install homeowner-supplied faucets, sinks, and vanities of all brands and test supply and drain connections thoroughly."
      },
      {
        q: "Why does my kitchen sink gurgle when draining?",
        a: "Gurgling typically points to a partial blockage in the kitchen drain branch or a sink venting restriction."
      },
      {
        q: "Can cooking grease go down the kitchen sink with hot water?",
        a: "No. Grease cools and hardens inside drain lines, building tough clogs in kitchen pipes."
      },
      {
        q: "Do you replace dripping shutoff valves under the sink?",
        a: "Yes. We can upgrade old stiff shutoff valves while installing your new faucet or vanity."
      }
    ],
    relatedSlugs: ["plumbing-repair", "drain-and-sewer", "toilet-services"]
  },
  {
    slug: "sump-pumps",
    name: "Sump Pump New Installation and Repair",
    shortName: "Sump Pumps",
    formValue: "Sump Pump New Installation and Repair",
    iconKey: "shield",
    badgeShortLabel: "SUMP PUMPS",
    cardImage: "/images/sump-pump-installation.jpg",
    cardAlt: "Basement sump pump system with sealed lid and PVC check valve installed by Toko Rooter",
    heroImage: "/images/sump-pump-installation.jpg",
    heroAlt: "Sump pump installation protecting an Edmonton residential basement",
    detailImage: "/images/sump-pump-installation.jpg",
    detailAlt: "Submersible sump pump discharge piping and brass check valve in basement",
    cardSummary: "Protection for your basement. We provide new sump pump installs, rapid repair services, and testing & maintenance.",
    seo: {
      title: "Sump Pump Installation & Repair Edmonton | Basement Protection | Toko Rooter",
      description: "Protection for your Edmonton basement. Toko Rooter provides new sump pump installs, rapid repair services, and testing & maintenance 24/7.",
      keywords: "sump pump Edmonton, sump pump installation Edmonton, sump pump repair Edmonton, basement sump pump Edmonton"
    },
    heroH1: "Sump Pump Installation & Repair in Edmonton",
    heroSubtitle: "Protection for your basement with new sump pump installs, rapid repair services, and testing & maintenance across Edmonton, St. Albert, and Sherwood Park.",
    topIssues: [
      {
        title: "Stuck Float Switch",
        text: "Silt or pit tilt can jam a float switch, letting groundwater overflow your basement floor."
      },
      {
        title: "Pump Hums or Fails",
        text: "Worn impellers or burned-out motors fail during heavy spring thaw or summer rainstorms."
      },
      {
        title: "Check Valve Slam",
        text: "A loud bang when your pump shuts off means water is dropping back down the pipe into the pit."
      }
    ],
    introEyebrow: "BASEMENT PROTECTION",
    introHeading: "New Sump Pump Installs, Repairs & Testing",
    introText: "Rapid spring snowmelt and heavy summer storms test every Edmonton basement drainage system. Toko Rooter keeps your lower level protected with properly sized new sump pump installs, fast breakdown repairs, check valve swaps, and seasonal testing.",
    solutionsHeading: "Sump Pump Services",
    solutionsSubheading: "Dependable installs, rapid repairs, and maintenance to keep basements dry.",
    solutions: [
      {
        title: "New Sump Pump Install",
        image: "/images/sump-pump-installation.jpg",
        imageAlt: "Newly installed basement sump pump with sealed lid and check valve",
        summary: "Properly sized primary sump pumps fitted with reliable check valves and clean PVC discharge piping.",
        points: ["Right capacity for your pit", "Quiet check valve install", "Sealed pit cover setup"]
      },
      {
        title: "Rapid Repair Services",
        image: "/assets/aistudio/53608_7ddca9c8.jpg",
        imageAlt: "Plumber servicing basement mechanical room valves and lines",
        summary: "Fast repairs when your sump pump quits, runs non-stop, or leaks along the discharge pipe.",
        points: ["Float & impeller checks", "Discharge blockage clearing", "24/7 wet-weather dispatch"]
      },
      {
        title: "Testing & Maintenance",
        image: "/images/home-tools1.jpg",
        imageAlt: "Tools and brass valves used for plumbing maintenance",
        summary: "Pit cleaning, check valve inspection, and live water cycle testing ahead of spring melt.",
        points: ["Debris & silt pit clearing", "Full float activation test", "Discharge run inspection"]
      }
    ],
    whyUpgradeHeading: "Check Your Sump Pump Before Melt Arrives",
    whyUpgradeText: "Many sump pumps sit idle through winter and fail only when spring melt fills the pit overnight. Proactive testing or timely pump replacement saves finished basements from costly flooding.",
    includedItems: [
      "Removal of failed or noisy old sump pump units",
      "Installation of dependable submersible sump pumps",
      "Check valve replacement to stop backflow slam",
      "PVC discharge pipe and exterior run inspection",
      "Pit cleaning and unobstructed float movement check",
      "Full water-fill cycle test before leaving"
    ],
    benefits: [
      { title: "Protects Basements", text: "Safeguards drywall, flooring, furnaces, and stored items from groundwater backups." },
      { title: "Quieter Shutdowns", text: "Fresh check valves prevent water hammer and shorten pump cycles." },
      { title: "24/7 Melt & Storm Dispatch", text: "Call 780-709-1080 any hour if your sump pit is rising." },
      { title: "Upfront Honest Quotes", text: "Clear pricing with zero pushy upsells." }
    ],
    processSteps: [
      { step: "STEP 1", title: "Call or Book Inspection", text: "Let us know if your sump pump is humming, silent, loud, or overdue for testing." },
      { step: "STEP 2", title: "Inspect Pit & Valve", text: "We check power, float clearance, check valve, and discharge flow and quote upfront." },
      { step: "STEP 3", title: "Install & Water Test", text: "We finish the install or repair cleanly and fill-test the basin to confirm strong pumping." }
    ],
    faqs: [
      {
        q: "How do I test my sump pump in Edmonton?",
        a: "Pour clean water into the pit before spring melt until the float lifts. The pump should start promptly, push water outside, and shut off smoothly."
      },
      {
        q: "Why does my sump pump bang loudly when it turns off?",
        a: "A worn or missing check valve allows water in the vertical pipe to slam back into the pit on shutoff."
      },
      {
        q: "How long do sump pumps usually last?",
        a: "Depending on run frequency, residential sump pumps commonly last roughly 7 to 10 years."
      },
      {
        q: "Do you respond 24/7 if a sump pump fails during a storm?",
        a: "Yes. Call 780-709-1080 day or night across Edmonton, St. Albert, and Sherwood Park."
      }
    ],
    relatedSlugs: ["plumbing-repair", "drain-and-sewer", "leaky-basement-repair"]
  },
  {
    slug: "leaky-basement-repair",
    name: "Leaky Basement Repair",
    shortName: "Leaky Basement Repair",
    formValue: "Leaky Basement Repair",
    iconKey: "basement",
    badgeShortLabel: "BASEMENT",
    cardImage: "/assets/aistudio/WhatsApp_Image_2026-12-10_at_8.52.43_AM__1__00fc9476.jpeg",
    cardAlt: "Sealed concrete basement foundation wall crack repair by Toko Rooter in Edmonton",
    heroImage: "/assets/aistudio/WhatsApp_Image_2026-12-10_at_8.52.43_AM__1__00fc9476.jpeg",
    heroAlt: "Foundation crack sealing and leaky basement repair service in Edmonton",
    detailImage: "/assets/aistudio/WhatsApp_Image_2026-12-10_at_8.52.43_AM__1__00fc9476.jpeg",
    detailAlt: "Injected and sealed concrete basement wall crack preventing water seepage",
    cardSummary: "Fast leak detection and lasting repairs for damp basements, weeping floor drains, foundation pipe seepage, and sump backups.",
    seo: {
      title: "Leaky Basement Repair Edmonton | Basement Leak & Drain Pros | Toko Rooter",
      description: "Protect your lower level with leaky basement repair in Edmonton, AB. Toko Rooter fixes basement pipe leaks, weeping drains, and sump backups 24/7.",
      keywords: "leaky basement repair Edmonton, basement leak plumber Edmonton, basement floor drain backup, weeping tile plumber Edmonton"
    },
    heroH1: "Leaky Basement Repair in Edmonton",
    heroSubtitle: "Pinpoint basement leak diagnostics, drain and weeping-line clearing, and sump system protection across Edmonton, St. Albert, Sherwood Park, Leduc, Spruce Grove, and Stony Plain.",
    topIssues: [
      {
        title: "Damp Floors & Seepage",
        text: "Moisture pooling near basement walls, utility rooms, or floor drains needs prompt inspection before mold or structural damage sets in."
      },
      {
        title: "Floor Drain Backups",
        text: "Water rising out of basement floor drains or backing up during heavy rain signals blocked weeping lines or main sewer buildup."
      },
      {
        title: "Leaking Utility Piping",
        text: "Weeping shutoff valves, sweating cold lines, or failing basement rough-ins quietly soak framing, drywall, and basement flooring."
      }
    ],
    introEyebrow: "BASEMENT PROTECTION",
    introHeading: "Reliable Leaky Basement Repair & Moisture Prevention",
    introText: "Spring snowmelt, heavy Alberta storms, and hidden basement pipe leaks can quickly turn a finished lower level into a headache. Toko Rooter traces the exact source—whether a backed-up floor drain, leaking mechanical room pipe, or overwhelmed sump system—and fixes it cleanly with honest upfront quotes.",
    solutionsHeading: "Leaky Basement Solutions",
    solutionsSubheading: "Thorough diagnostics and permanent plumbing repairs to keep your basement dry year-round.",
    solutions: [
      {
        title: "Basement Pipe & Valve Repair",
        image: "/images/home-tools2.jpg",
        imageAlt: "Technician fixing basement supply lines and shutoff valves",
        summary: "Tracking and repairing hidden supply leaks, split hose-bib lines, and corroded basement shutoff valves.",
        points: ["Pressurized supply line checks", "Copper & PEX section replacement", "Drywall-safe targeted repairs"]
      },
      {
        title: "Floor Drain & Weeping Line Clearing",
        image: "/images/pipe-inside2.jpg",
        imageAlt: "Auger clearing residential basement floor drain",
        summary: "Clearing clogged basement floor drains and inspecting weeping tile connections to stop groundwater backups.",
        points: ["Mechanical drain clearing", "Backwater valve inspection", "Camera check for roots & silt"]
      },
      {
        title: "Sump Pit & Discharge Upgrades",
        image: "/images/sump-pump-installation.jpg",
        imageAlt: "Basement sump pump system with sealed lid and PVC check valve",
        summary: "Installing or repairing sump pumps and check valves so groundwater is pumped safely away from your foundation.",
        points: ["Submersible pump installation", "Check valve & discharge repair", "Live water-fill testing"]
      }
    ],
    whyUpgradeHeading: "Stop Basement Leaks at the Source",
    whyUpgradeText: "Mopping up puddles only treats the symptom. Toko Rooter inspects your basement piping, floor drains, backwater valves, and sump pit together so your lower level stays dry through every season.",
    includedItems: [
      "Full visual and pressure check of basement water lines and shutoffs",
      "Floor drain, P-trap, and backwater valve inspection",
      "Drain clearing and video camera check when backups occur",
      "Sump pump operation, float, and check-valve verification",
      "Upfront honest pricing with senior discounts available",
      "Clean, dry workspace left tidy when finished"
    ],
    benefits: [
      { title: "Protects Finished Basements", text: "Prevents costly damage to carpets, baseboards, drywall, and basement suites." },
      { title: "24/7 Rapid Response", text: "Call 780-709-1080 day or night when water starts appearing in your basement." },
      { title: "Complete System Check", text: "We inspect pipes, drains, and sump pumps together so nothing is missed." },
      { title: "Senior Discounts Available", text: "Honest upfront quotes and fair pricing from a locally Canadian owned team." }
    ],
    processSteps: [
      { step: "STEP 1", title: "Call or Book Online", text: "Call 780-709-1080 or send photos online so we can dispatch quickly across Greater Edmonton." },
      { step: "STEP 2", title: "Pinpoint Leak Source", text: "We trace the exact pipe, drain, or sump issue causing basement moisture and confirm pricing upfront." },
      { step: "STEP 3", title: "Fix & Test Dry", text: "We complete the repair cleanly, test drainage and pressure under load, and verify your basement stays dry." }
    ],
    faqs: [
      {
        q: "What causes water around a basement floor drain in Edmonton?",
        a: "Water backing up around a floor drain usually indicates a main sewer obstruction, clogged weeping connection, or heavy spring melt exceeding sump capacity."
      },
      {
        q: "Can a leaking basement pipe be fixed without tearing out the whole ceiling?",
        a: "In most cases, yes. We isolate the exact leaking fitting or pipe section to keep repairs targeted and clean."
      },
      {
        q: "Do you inspect backwater valves and sump pumps during a basement leak call?",
        a: "Yes. Checking floor drains, backwater valves, and sump discharge lines together ensures all basement water-entry points are protected."
      },
      {
        q: "Do you offer 24/7 dispatch for sudden basement flooding?",
        a: "Yes. Call 780-709-1080 24 Hours / 7 Days a Week across Edmonton, St. Albert, Sherwood Park, Leduc, Spruce Grove, and Stony Plain."
      }
    ],
    relatedSlugs: ["sump-pumps", "drain-and-sewer", "plumbing-repair"]
  },
  {
    slug: "sewer-drain-unclogging-repair",
    name: "Sewer Drain Unclogging & Repair",
    shortName: "Sewer Unclogging & Repair",
    formValue: "Sewer Drain Unclogging & Repair",
    iconKey: "sewer",
    badgeShortLabel: "SEWER REPAIR",
    cardImage: "/images/pro2.jpg",
    cardAlt: "Commercial main sewer rooter machine for sewer drain unclogging and repair in Edmonton",
    heroImage: "/images/pipe-inside2.jpg",
    heroAlt: "Sewer drain unclogging and main sewer line repair equipment in Edmonton",
    detailImage: "/images/service2.jpg",
    detailAlt: "High-pressure sewer line clearing and main drain repair",
    cardSummary: "24/7 main sewer drain unclogging, root cutting, camera diagnostics, and damaged sewer pipe repair for homes and commercial properties.",
    seo: {
      title: "Sewer Drain Unclogging & Repair Edmonton | 24/7 Sewer Service | Toko Rooter",
      description: "Fast 24/7 sewer drain unclogging & repair in Edmonton, St. Albert, Sherwood Park, Leduc, Spruce Grove & Stony Plain. Main line rooter clearing, tree root removal & sewer repair.",
      keywords: "sewer drain unclogging Edmonton, sewer repair Edmonton, clogged main sewer Edmonton, root removal Edmonton, emergency sewer backup Edmonton"
    },
    heroH1: "Sewer Drain Unclogging & Repair in Edmonton",
    heroSubtitle: "Fast 24/7 main sewer unclogging, tree root cutting, video camera inspection, and sewer pipe repair across Edmonton, St. Albert, Sherwood Park, Leduc, Spruce Grove & Stony Plain.",
    topIssues: [
      {
        title: "Main Sewer Backups",
        text: "Wastewater backing up into basement floor drains, tubs, or lower-level toilets means your main sewer lateral needs immediate unclogging."
      },
      {
        title: "Tree Root Intrusions",
        text: "Mature tree roots enter older clay, cast-iron, or concrete joints, catching debris and causing recurring sewer clogs."
      },
      {
        title: "Cracked or Offset Pipes",
        text: "Ground shifting and freeze-thaw cycles can crack or misalign sewer lines—requiring accurate camera locating and targeted pipe repair."
      }
    ],
    introEyebrow: "MAIN SEWER SOLUTIONS",
    introHeading: "Complete Sewer Drain Unclogging & Pipe Repair",
    introText: "When a main sewer line blocks or breaks, you need a team equipped to both clear the obstruction right away and repair any underlying pipe damage. Toko Rooter handles emergency sewer unclogging, root cutting, waterproof camera diagnostics, and clean sewer drain repairs 24 Hours / 7 Days a Week.",
    solutionsHeading: "Sewer Unclogging & Repair Services",
    solutionsSubheading: "Reliable equipment and experienced technicians to restore full main-line sewer flow.",
    solutions: [
      {
        title: "Emergency Sewer Unclogging",
        image: "/images/pro2.jpg",
        imageAlt: "Heavy-duty main sewer rooter machine clearing blocked building drain",
        summary: "High-torque rooter cabling and blade cutting to break through tough grease, wipes, scale, and tree roots inside main sewer lines.",
        points: ["Clears 3-inch to 6-inch main lines", "Stops basement backups quickly", "24/7 emergency dispatch"]
      },
      {
        title: "Camera Inspection & Locating",
        image: "/images/pro1.jpg",
        imageAlt: "Waterproof sewer camera monitor inspecting underground pipe",
        summary: "HD sewer camera diagnostics to pinpoint bellies, root entry joints, cracked sections, and exact blockage depth before any repair.",
        points: ["Visual verification inside line", "Locates exact break or offset", "Prevents guesswork excavation"]
      },
      {
        title: "Sewer Pipe & Cleanout Repair",
        image: "/images/pipe-inside2.jpg",
        imageAlt: "Sewer drain piping and mechanical auger equipment",
        summary: "Replacing collapsed sections, repairing damaged building drains, installing proper sewer cleanouts, and servicing backwater valves.",
        points: ["Durable PVC/ABS pipe repairs", "Main cleanout installation", "Backwater valve service"]
      }
    ],
    whyUpgradeHeading: "Restore Flow Today & Prevent Repeat Backups",
    whyUpgradeText: "Poking a small hole through a sewer blockage only invites another backup weeks later. Toko Rooter clears the full pipe diameter, inspects the line when needed, and repairs damaged joints or cleanouts cleanly with upfront pricing.",
    includedItems: [
      "Immediate diagnostic check of main sewer cleanout and floor drains",
      "Full-diameter mechanical rooter unclogging and root cutting",
      "High-pressure flushing for heavy scale or grease accumulation",
      "Video camera inspection to confirm pipe condition and slope",
      "Targeted repair of damaged sewer drain sections, traps, or cleanouts",
      "Upfront honest quote with Senior Discounts Available"
    ],
    benefits: [
      { title: "24/7 Backup Dispatch", text: "Call 780-709-1080 any hour for rapid 30-60 minute target dispatch across Greater Edmonton." },
      { title: "Clear + Repair Under One Roof", text: "From stubborn clogs to broken drain fittings, we resolve both the backup and the cause." },
      { title: "Camera-Verified Accuracy", text: "See clearly inside your sewer lateral so repairs stay targeted and cost-effective." },
      { title: "Senior Discounts Available", text: "Locally Canadian owned team committed to fair, honest pricing." }
    ],
    processSteps: [
      { step: "STEP 1", title: "Call 780-709-1080 Immediately", text: "Pause laundry and dishwasher cycles and contact our 24/7 line so we can dispatch fast." },
      { step: "STEP 2", title: "Unclog & Camera Inspect", text: "We clear the main line obstruction and inspect inside the sewer pipe to spot roots or damage." },
      { step: "STEP 3", title: "Repair & Verify Flow", text: "We complete any needed pipe or cleanout repair and flush-test multiple fixtures smoothly." }
    ],
    faqs: [
      {
        q: "How quickly can you unclog a backed-up main sewer drain in Edmonton?",
        a: "We operate 24 Hours / 7 Days a Week with a 30-60 minute dispatch target across Edmonton, St. Albert, Sherwood Park, Leduc, Spruce Grove, and Stony Plain."
      },
      {
        q: "Can tree roots inside my sewer line be cleared without digging immediately?",
        a: "Yes. Mechanical rooter cutters shear through root intrusions to restore drainage right away, and a camera check tells us if pipe repair is needed."
      },
      {
        q: "What signs show my sewer pipe itself may need repair instead of just cleaning?",
        a: "Frequent repeat backups, sewage odours, sunken spots above the sewer run, or visible cracks/offsets seen on a sewer camera indicate pipe repair is needed."
      },
      {
        q: "Do you offer senior discounts on sewer unclogging and repair?",
        a: "Yes. Senior Discounts Available on our residential plumbing, sewer unclogging, and repair services."
      }
    ],
    relatedSlugs: ["drain-and-sewer", "emergency-plumbing", "leaky-basement-repair"]
  },
  {
    slug: "video-camera-inspection-locating",
    name: "Video Camera Inspection and Locating",
    shortName: "Video Camera Inspection",
    formValue: "Video Camera Inspection and Locating",
    iconKey: "camera",
    badgeShortLabel: "CAMERA & LOCATE",
    cardImage: "/images/pro1.jpg",
    cardAlt: "RIDGID SeeSnake waterproof video sewer camera and locator inspecting underground pipe in Edmonton",
    heroImage: "/images/pro1.jpg",
    heroAlt: "High-definition sewer video camera inspection and underground pipe locating in Edmonton",
    detailImage: "/images/service2.jpg",
    detailAlt: "Live pipe camera monitor displaying interior sewer drain condition",
    cardSummary: "HD waterproof sewer camera diagnostics and precision underground pipe locating to spot root intrusions, cracks, bellies, and exact repair depths.",
    seo: {
      title: "Video Camera Inspection & Sewer Locating Edmonton | Toko Rooter",
      description: "HD sewer video camera inspection & underground pipe locating in Edmonton, St. Albert, Sherwood Park, Leduc, Spruce Grove & Stony Plain. Pinpoint clogs, tree roots & pipe breaks.",
      keywords: "video camera inspection Edmonton, sewer camera inspection Edmonton, pipe locating Edmonton, sewer line locating Edmonton, home buyer sewer scope Edmonton"
    },
    heroH1: "Video Camera Inspection & Locating in Edmonton",
    heroSubtitle: "Pinpoint sewer line diagnostics and underground pipe locating across Edmonton, St. Albert, Sherwood Park, Leduc, Spruce Grove & Stony Plain—see inside your drains before you dig.",
    topIssues: [
      {
        title: "Repeat Drain Backups",
        text: "When a main drain clogs again soon after snaking, a video camera inspection reveals whether roots, grease scale, or a pipe belly is hiding inside."
      },
      {
        title: "Unknown Pipe Paths & Breaks",
        text: "Before trenching or concrete cutting, precision sonde locating marks the exact path and depth of broken joints—saving unnecessary digging."
      },
      {
        title: "Pre-Purchase Home Checks",
        text: "Buying an older Edmonton home? A main sewer camera scope uncovers clay tile cracks, root intrusion, or shifted joints before closing."
      }
    ],
    introEyebrow: "DIAGNOSTICS & LOCATING",
    introHeading: "See Inside Your Sewer Line Without Guesswork",
    introText: "Underground drain issues should never be a guessing game. Toko Rooter feeds a flexible, waterproof HD inspection camera with an integrated transmitter sonde through your building drain and sewer lateral—showing clear live footage and marking exact pipe locations and depths above ground.",
    solutionsHeading: "Camera Inspection & Locating Services",
    solutionsSubheading: "Accurate visual diagnostics and surface locating for homeowners, buyers, and commercial properties.",
    solutions: [
      {
        title: "HD Sewer & Drain Camera Scope",
        image: "/images/pro1.jpg",
        imageAlt: "RIDGID SeeSnake inspection camera reel and monitor",
        summary: "Full-length interior video inspection of 2-inch to 6-inch drains and main sewer lines to check pipe material, slope, and condition.",
        points: ["Bright LED waterproof optics", "Checks roots, cracks & scale", "Recorded footage available"]
      },
      {
        title: "Precision Pipe & Fault Locating",
        image: "/images/service2.jpg",
        imageAlt: "Drain camera screen and floor drain inspection probe",
        summary: "Sonde transmitter locating pinpoints exact horizontal alignment, depth in feet/inches, and buried cleanout or damage spots.",
        points: ["Marks exact dig or repair spot", "Measures depth to the inch", "Avoids wasted excavation"]
      },
      {
        title: "Real Estate & Renovation Scopes",
        image: "/images/pipe-inside2.jpg",
        imageAlt: "Underground residential sewer line inspection",
        summary: "Clear condition checks before buying a property, finishing a basement, or pouring new garage or patio concrete over lines.",
        points: ["Pre-purchase peace of mind", "Confirms cleanout & slope health", "Honest written findings"]
      }
    ],
    whyUpgradeHeading: "Targeted Repairs Start With Accurate Locating",
    whyUpgradeText: "Digging blind or replacing healthy pipe wastes thousands of dollars. With HD camera verification and surface locating, you see the exact issue inside the pipe and know precisely where and how deep any repair needs to be.",
    includedItems: [
      "Clean access setup at main floor cleanout, stack, or drain entry",
      "Full waterproof HD camera run from house to city sewer connection",
      "Identification of tree roots, cracks, offsets, bellies, or grease buildup",
      "Above-ground electronic locating of pipe path, bends, and defect depth",
      "Clear explanation of findings with honest options and upfront quotes",
      "Senior Discounts Available across Greater Edmonton"
    ],
    benefits: [
      { title: "Zero Guesswork", text: "See live inside your underground sewer pipes before approving any repair or excavation." },
      { title: "Minimizes Yard & Floor Disruption", text: "Pinpoint locating keeps any needed spot repair compact and controlled." },
      { title: "Protects Home Buyers", text: "Catch costly older sewer lateral issues in mature Edmonton neighbourhoods early." },
      { title: "Fast Same-Day Dispatch", text: "Call 780-709-1080 for prompt camera inspection and locating—24/7 support available." }
    ],
    processSteps: [
      { step: "STEP 1", title: "Book Inspection or Clear Access", text: "Call 780-709-1080 or book online; if the line is actively full, we clear flow first so the lens sees clearly." },
      { step: "STEP 2", title: "Run HD Camera & Locate Path", text: "We inspect the full sewer lateral and trace the underground path and depth using a sonde locator." },
      { step: "STEP 3", title: "Review Footage & Next Steps", text: "We walk you through what the camera shows and give clear, no-pressure recommendations." }
    ],
    faqs: [
      {
        q: "Can you locate the exact spot and depth of a broken sewer pipe underground?",
        a: "Yes. Our inspection camera head emits a locating signal we track from above ground to mark both the exact spot and pipe depth."
      },
      {
        q: "Should a blocked sewer line be cleared before a camera inspection?",
        a: "Yes. Standing sewage blocks camera visibility, so we unclog or flush active backups first to get a clear view of the pipe walls."
      },
      {
        q: "Is a video camera inspection worth it before buying an older Edmonton home?",
        a: "Absolutely. Many mature neighbourhoods have aging sewer laterals with tree root entry or joint offsets that are hidden during a standard home inspection."
      },
      {
        q: "Do you offer senior discounts on camera inspections?",
        a: "Yes. Senior Discounts Available on our inspection, locating, drain cleaning, and plumbing services."
      }
    ],
    relatedSlugs: ["sewer-drain-unclogging-repair", "drain-and-sewer", "leaky-basement-repair"]
  },
  {
    slug: "storm-drain-cleaning",
    name: "Storm Drain Cleaning",
    shortName: "Storm Drain Cleaning",
    ctaText: "More On Storm Drain Cleaning",
    formValue: "Storm Drain Cleaning",
    iconKey: "storm",
    badgeShortLabel: "STORM DRAINS",
    cardImage: "/assets/aistudio/Storm_Drain_Cleaning_desktop_view_f2000ab0.jpeg",
    cardAlt: "Plumber clearing an exterior downspout and storm drain line in Edmonton",
    heroImage: "/assets/aistudio/Storm_Drain_Cleaning_desktop_view_f2000ab0.jpeg",
    heroAlt: "Storm drain cleaning service clearing rainwater buildup and blockages in Edmonton, AB",
    detailImage: "/assets/aistudio/Storm_Drain_Cleaning_desktop_view_f2000ab0.jpeg",
    detailAlt: "Clearing exterior downspout and underground storm drain line",
    cardSummary: "Professional storm drain cleaning to remove debris, buildup, and blockages, helping restore proper drainage and prevent water accumulation.",
    seo: {
      title: "Storm Drain Cleaning Edmonton | Catch Basin & Exterior Drain Service | Toko Rooter",
      description: "Professional storm drain cleaning in Edmonton, St. Albert, Sherwood Park, Leduc, Spruce Grove & Stony Plain. Remove debris, buildup, and blockages to prevent water accumulation.",
      keywords: "storm drain cleaning Edmonton, catch basin cleaning Edmonton, exterior drain cleaning Edmonton, driveway trench drain Edmonton, Toko Rooter"
    },
    heroH1: "Storm Drain Cleaning in Edmonton",
    heroSubtitle: "Professional storm drain cleaning to remove debris, buildup, and blockages, helping restore proper drainage and prevent water accumulation across Edmonton & area.",
    topIssues: [
      {
        title: "Pooling Water & Flooding",
        text: "Blocked driveway, garage apron, or catch basin grates trap spring snowmelt and summer downpours right beside your foundation."
      },
      {
        title: "Leaves, Silt & Winter Sand",
        text: "Edmonton sanding grit, gravel, pine needles, and fallen leaves settle inside catch basins and storm lines until runoff stalls."
      },
      {
        title: "Ice Buildup & Backups",
        text: "Standing water inside sluggish exterior storm drains freezes quickly during Alberta temperature swings, creating hazardous ice."
      }
    ],
    introEyebrow: "STORM DRAINAGE",
    introHeading: "Restore Fast Runoff & Prevent Water Accumulation",
    introText: "Exterior trench drains, yard catch basins, and commercial storm lines work hard during spring melt and heavy Edmonton rainstorms. Toko Rooter clears packed winter grit, leaves, mud, and root obstructions with high-pressure jetting, mechanical clearing, and camera diagnostics.",
    solutionsHeading: "Storm Drain Cleaning Services",
    solutionsSubheading: "Thorough clearing for residential driveway drains, catch basins, and commercial storm lines.",
    solutions: [
      {
        title: "High-Pressure Storm Jetting",
        image: "/assets/aistudio/Storm_Drain_Cleaning_desktop_view_f2000ab0.jpeg",
        imageAlt: "Clearing debris and blockages inside an exterior storm drain standpipe",
        summary: "Scouring packed sand, mud, winter road grit, and organic sludge out of perimeter and driveway storm pipes.",
        points: ["Removes packed silt & debris", "Restores full pipe capacity", "Prevents standing water"]
      },
      {
        title: "Catch Basin & Trench Clearing",
        image: "/images/pro2.jpg",
        imageAlt: "Commercial drain equipment clearing exterior catch basin",
        summary: "Clearing leaves, gravel, and blockages from garage trench drains, stairwell drains, and yard catch basins.",
        points: ["Protects garages & basements", "Clears grates & basin sumps", "Residential & commercial service"]
      },
      {
        title: "Storm Line Camera Inspection",
        image: "/images/pro1.jpg",
        imageAlt: "Waterproof sewer inspection camera checking storm lateral",
        summary: "Inspecting buried storm lines for root intrusion, crushed sections, or settled bellies causing recurring water buildup.",
        points: ["Verifies clear drainage flow", "Pinpoints buried damage", "Locates underground pipe paths"]
      }
    ],
    whyUpgradeHeading: "Clear Storm Drains Before Snowmelt & Heavy Rain",
    whyUpgradeText: "Proactive storm drain cleaning stops meltwater and rainwater from backing up against garage slabs, basement stairwells, and walkways—saving properties from avoidable water damage.",
    includedItems: [
      "Inspection of surface grates, catch basins, and exterior storm cleanouts",
      "Removal of leaves, winter gravel, silt, and compacted sediment buildup",
      "High-pressure or mechanical auger clearing through storm drain laterals",
      "Camera check available to confirm pipe condition and spot root entry",
      "Live water flow test to verify fast surface drainage",
      "Upfront honest pricing with Senior Discounts Available"
    ],
    benefits: [
      { title: "Prevents Water Accumulation", text: "Keeps rainwater and spring meltwater draining cleanly away from buildings and lots." },
      { title: "Clears Winter Grit & Leaves", text: "Thoroughly removes Edmonton sanding gravel and debris instead of temporary poking." },
      { title: "Homes & Businesses Served", text: "Equipped for residential driveway drains, catch basins, and commercial sites." },
      { title: "24/7 Rapid Dispatch", text: "Call 780-709-1080 any hour when rising storm water threatens your property." }
    ],
    processSteps: [
      { step: "STEP 1", title: "Book Storm Drain Service", text: "Call 780-709-1080 or book online and tell us where surface water is pooling." },
      { step: "STEP 2", title: "Clear Debris & Flush Pipe", text: "We remove settled grit, leaves, and blockages from grates, catch basins, and storm lines." },
      { step: "STEP 3", title: "Flow-Test & Leave Clean", text: "We run water to confirm rapid drainage and leave your driveway or lot tidy." }
    ],
    faqs: [
      {
        q: "When is the best time for storm drain cleaning in Edmonton?",
        a: "Early spring ahead of rapid snowmelt and late fall after leaves drop are ideal—and we dispatch 24/7 whenever water begins pooling."
      },
      {
        q: "Do you clear residential driveway trench drains and stairwell drains?",
        a: "Yes. We clear sloped garage trench drains, walkout stairwell drains, yard catch basins, and commercial storm lines."
      },
      {
        q: "Why do exterior storm drains clog up so easily?",
        a: "Winter sanding grit, gravel, yard leaves, and tree roots collect in catch basin traps and slow down runoff over time."
      },
      {
        q: "Do you offer senior discounts on storm drain cleaning?",
        a: "Yes. Senior Discounts Available across Edmonton, St. Albert, Sherwood Park, Leduc, Spruce Grove, and Stony Plain."
      }
    ],
    relatedSlugs: ["drain-and-sewer", "sewer-drain-unclogging-repair", "sump-pumps"]
  },
  {
    slug: "main-water-valve-repair-replacement",
    name: "Main Water Valve Repair & Replacement",
    shortName: "Main Water Valve Services",
    ctaText: "More On Main Water Valve Services",
    formValue: "Main Water Valve Repair & Replacement",
    iconKey: "valve",
    badgeShortLabel: "WATER VALVES",
    cardImage: "/assets/aistudio/Main_Water_Valve_Repair___Replacement_e7c24f9d.jpeg",
    cardAlt: "Newly installed brass quarter-turn main water shut-off ball valve on copper supply riser in Edmonton",
    heroImage: "/assets/aistudio/Main_Water_Valve_Repair___Replacement_e7c24f9d.jpeg",
    heroAlt: "Main water shut-off valve repair and replacement on copper pipe in Edmonton, AB",
    detailImage: "/assets/aistudio/Main_Water_Valve_Repair___Replacement_e7c24f9d.jpeg",
    detailAlt: "Quarter-turn red-handle brass main water shut-off valve installed on residential copper line",
    cardSummary: "Professional main water shut-off valve repair, replacement, and installation to help maintain reliable water control and protect your plumbing system.",
    seo: {
      title: "Main Water Valve Repair & Replacement Edmonton | Shut-Off Valve Pros | Toko Rooter",
      description: "Professional main water shut-off valve repair, replacement, and ball valve installation in Edmonton, St. Albert, Sherwood Park, Leduc, Spruce Grove & Stony Plain.",
      keywords: "main water valve repair Edmonton, main water shut-off valve replacement Edmonton, ball valve installation Edmonton, leaking main water valve Edmonton, Toko Rooter"
    },
    heroH1: "Main Water Valve Repair & Replacement in Edmonton",
    heroSubtitle: "Professional main water shut-off valve repair, replacement, and installation to maintain reliable water control across Edmonton, St. Albert, Sherwood Park, Leduc, Spruce Grove & Stony Plain.",
    topIssues: [
      {
        title: "Seized or Stuck Valves",
        text: "Older multi-turn gate valves corrode inside and refuse to shut water off completely during a burst pipe or tank leak emergency."
      },
      {
        title: "Leaking Valve Stems",
        text: "Drips around the packing nut or corroded threads seep steadily onto basement floors, utility shelves, and mechanical rooms."
      },
      {
        title: "Low Flow From Broken Gates",
        text: "Internal gate stems can snap halfway down inside the valve body, restricting water pressure throughout your entire property."
      }
    ],
    introEyebrow: "MAIN WATER CONTROL",
    introHeading: "Reliable Main Water Shut-Off Valve Repair & Installation",
    introText: "Your main water shut-off valve is essential protection whenever a pipe leaks, a hot water tank fails, or you need plumbing work done safely. Toko Rooter repairs leaking valve stems and installs smooth quarter-turn brass ball valves cleanly on copper and PEX risers.",
    solutionsHeading: "Main Water Valve Services",
    solutionsSubheading: "Fast valve repairs, quarter-turn ball valve upgrades, and clean shut-off installations.",
    solutions: [
      {
        title: "Quarter-Turn Ball Valve Replacement",
        image: "/assets/aistudio/Main_Water_Valve_Repair___Replacement_e7c24f9d.jpeg",
        imageAlt: "Quarter-turn brass main water shut-off ball valve installed on copper supply line",
        summary: "Upgrading seized multi-turn gate valves to heavy-duty quarter-turn brass ball valves for reliable one-turn shutoff.",
        points: ["Instant 90-degree shutoff", "Full-port water flow", "Heavy-duty brass body"]
      },
      {
        title: "Leaking Stem & Packing Repair",
        image: "/images/home-tools1.jpg",
        imageAlt: "Brass shut-off valves, copper pipe fittings, and wrench",
        summary: "Fixing dripping valve packing nuts, corroded union joints, and leaking basement isolation shut-offs before water spreads.",
        points: ["Stops utility room drips", "Checks upstream & meter seals", "Honest repair vs. replace advice"]
      },
      {
        title: "Secondary & Zone Valve Installs",
        image: "/assets/aistudio/53608_7ddca9c8.jpg",
        imageAlt: "Technician adjusting isolation shut-off valves on copper plumbing manifold",
        summary: "Adding dedicated shut-off valves for basement suites, exterior hose bibs, water heaters, and commercial supply branches.",
        points: ["Clean copper or PEX tie-ins", "Pressure & leak tested", "Clearly labelled control"]
      }
    ],
    whyUpgradeHeading: "Ensure Instant Water Control Before an Emergency",
    whyUpgradeText: "Discovering that your main shut-off valve is stuck or spinning freely during a plumbing emergency costs precious minutes. Upgrading to a smooth quarter-turn ball valve gives your home reliable control in seconds.",
    includedItems: [
      "Inspection of main building shut-off valve, meter connections, and riser",
      "Safe water isolation prior to valve removal and replacement",
      "Clean installation of durable quarter-turn brass ball valves",
      "Repair or upgrade of isolation shut-offs for water heaters and hose bibs",
      "Full pressure restore and dry-joint leak inspection",
      "Upfront honest quotes with Senior Discounts Available"
    ],
    benefits: [
      { title: "Fast Emergency Shutoff", text: "Shut off water to the entire property smoothly in a single quarter-turn." },
      { title: "Stops Utility Room Leaks", text: "Eliminates persistent stem weeping around your water meter and main riser." },
      { title: "Clean Copper & PEX Work", text: "Neat, reliable workmanship built for Edmonton residential and commercial systems." },
      { title: "24/7 Emergency Support", text: "Call 780-709-1080 any hour if a main shut-off valve breaks or starts leaking." }
    ],
    processSteps: [
      { step: "STEP 1", title: "Call or Request a Quote", text: "Tell us if your main shut-off valve is dripping, stuck, spinning loosely, or due for replacement." },
      { step: "STEP 2", title: "Inspect & Quote Upfront", text: "We assess pipe sizing, meter clearances, and isolation needs and confirm clear pricing upfront." },
      { step: "STEP 3", title: "Install & Pressure Test", text: "We install your new valve neatly, restore water pressure, and verify leak-free operation." }
    ],
    faqs: [
      {
        q: "Why replace an older gate-style main water valve with a ball valve?",
        a: "Old multi-turn gate valves frequently seize or break internally. A quarter-turn brass ball valve shuts water off reliably with a quick 90-degree turn."
      },
      {
        q: "Can a dripping main water shut-off valve be repaired?",
        a: "Minor packing nut drips can sometimes be tightened or repacked, though corroded or aging valves are typically best replaced for dependable emergency control."
      },
      {
        q: "Do you also install shut-off valves for outdoor faucets and basement suites?",
        a: "Yes. In addition to main building shut-offs, we install and replace interior isolation valves for hose bibs, suites, and hot water tanks."
      },
      {
        q: "Are senior discounts available for main water valve repair or replacement?",
        a: "Yes. Senior Discounts Available across Edmonton, St. Albert, Sherwood Park, Leduc, Spruce Grove, and Stony Plain."
      }
    ],
    relatedSlugs: ["plumbing-repair", "hot-water-tanks", "emergency-plumbing"]
  }
];

export const emergencyPageData = {
  slug: "emergency-plumbing",
  seo: {
    title: "24/7 Emergency Plumber Edmonton | 30-60 Min Dispatch | Toko Rooter",
    description: "Burst pipe? Sewer backup? Water leak? Toko Rooter provides 24/7 emergency plumbing in Edmonton, St. Albert, and Sherwood Park with 30-60 minute dispatch.",
    keywords: "emergency plumber Edmonton, 24/7 plumber Edmonton, burst pipe Edmonton, sewer backup Edmonton, urgent plumbing Edmonton"
  },
  heroH1: "Rapid Response for Plumbing Emergencies",
  heroSubtitle: "Burst pipe? Sewer backup? Water leak? Our team responds quickly across Edmonton, St. Albert, Sherwood Park and surrounding communities—24 Hours / 7 Days a Week.",
  topCards: [
    {
      title: "Burst Pipes",
      text: "A burst water pipe can flood flooring and ceilings fast. Shut off your main water valve and call 780-709-1080 immediately."
    },
    {
      title: "Sewer Backups",
      text: "Foul odours, gurgling toilets, or water rising in a basement floor drain indicate a main line clog needing fast clearing."
    },
    {
      title: "Water Leaks & Tanks",
      text: "Leaking hot water tanks, overflowing toilets, and failed sump pumps are dispatched 24/7 to prevent water damage."
    }
  ],
  solutions: [
    {
      title: "Burst Pipe Repair",
      image: "/assets/aistudio/53608_7ddca9c8.jpg",
      imageAlt: "Emergency plumber repairing split copper water pipe",
      summary: "Rapid shutoff and permanent pipe repair for burst or frozen copper and PEX lines across Edmonton.",
      link: "/services/plumbing-repair/"
    },
    {
      title: "Drain & Sewer Clearing",
      image: "/images/pro2.jpg",
      imageAlt: "Main line rooter clearing backed-up basement sewer",
      summary: "Mechanical augering and high-pressure clearing for blocked basement floor drains and main sewer lines.",
      link: "/services/drain-and-sewer/"
    },
    {
      title: "Sewer Inspection",
      image: "/images/pro1.jpg",
      imageAlt: "Sewer camera monitor checking inside blocked pipe",
      summary: "Waterproof video camera inspection to locate blockages, roots, or pipe issues fast.",
      link: "/services/drain-and-sewer/"
    },
    {
      title: "Leaking Hot Water Tank",
      image: "/images/water-heater.jpg",
      imageAlt: "Residential hot water tank leak replacement",
      summary: "Emergency draining, shutoff, and fast replacement or repair when your water heater leaks or quits.",
      link: "/services/hot-water-tanks/"
    },
    {
      title: "Overflowing Toilets",
      image: "/images/bathroom-toilet.jpg",
      imageAlt: "Urgent toilet clog clearing and overflow repair",
      summary: "Immediate toilet clog clearing, overflow control, and faulty valve repair.",
      link: "/services/toilet-services/"
    },
    {
      title: "Sump Pump Failures",
      image: "/images/sump-pump-installation.jpg",
      imageAlt: "Urgent sump pump replacement protecting basement",
      summary: "Fast sump pump repair or swap during snowmelt or heavy Edmonton rain.",
      link: "/services/sump-pumps/"
    }
  ],
  whyItems: [
    {
      title: "30-60 Minutes Dispatch",
      text: "We respond quickly across Edmonton, St. Albert, and Sherwood Park with 24/7 mobile dispatch."
    },
    {
      title: "Honest Upfront Quotes",
      text: "We walk you through immediate shutoff steps by phone and provide clear pricing before starting."
    },
    {
      title: "Proper Repairs First",
      text: "We fix the plumbing issue properly so it does not come back, with clean finishing."
    },
    {
      title: "Locally Canadian Owned",
      text: "Reliable. Honest. Professionals serving Edmonton neighbours 24 Hours / 7 Days a Week."
    }
  ],
  faqs: [
    {
      q: "What should I do first during a burst pipe emergency?",
      a: "Turn off your main water shutoff valve right away, open a low tap to drain pressure, and call 780-709-1080."
    },
    {
      q: "Are you open 24/7 for plumbing emergencies?",
      a: "Yes. Toko Rooter operates 24 Hours / 7 Days a Week for urgent calls."
    },
    {
      q: "How fast is emergency dispatch in Edmonton?",
      a: "Our average response target is 30-60 minutes dispatch across Edmonton, St. Albert, and Sherwood Park."
    },
    {
      q: "What if I want to send details before calling for a non-urgent leak?",
      a: "Use our Contact & Quote page to submit details, or call 780-709-1080 any time."
    }
  ]
};

// Strictly verified Edmonton-region locations present in existing codebase
export const serviceAreas = [
  {
    slug: "edmonton",
    city: "Edmonton",
    province: "Alberta",
    fullLabel: "Edmonton, AB",
    cardImage: "/assets/aistudio/edmonton-2__1__4f2294f2.jpg",
    seo: {
      title: "Plumber Edmonton AB | 24/7 Plumbing, Hot Water Tanks & Drain Service | Toko Rooter",
      description: "Locally Canadian owned and operated. Toko Rooter provides 24/7 plumbing repair, hot water tanks, drain & sewer cleaning, and sump pumps across Edmonton, AB.",
      keywords: "plumber Edmonton, Edmonton plumbing services, drain cleaning Edmonton, hot water tank Edmonton, Toko Rooter Edmonton"
    },
    heroH1: "Trusted Plumber in Edmonton, AB",
    heroSubtitle: "Toko Rooter provides elite plumbing, heating and sewer drain services across Edmonton and surrounding areas. Reliable. Honest. Professionals.",
    introHeading: "24/7 Plumbing & Drain Services Across Edmonton",
    introParagraphs: [
      "Toko Rooter is locally Canadian owned and operated, committed to serving our neighbours in Edmonton and surrounding communities with honest quotes and careful workmanship.",
      "Whether your central Edmonton bungalow needs main sewer rooter clearing and camera inspection, or your South, West, North, or East Edmonton home needs a hot water tank replacement, kitchen faucet install, or sump pump check, our team is ready 24 Hours / 7 Days a Week."
    ],
    neighbourhoodHighlights: [
      "Downtown, Oliver & Glenora",
      "Garneau, Strathcona & Bonnie Doon",
      "Mill Woods, Summerside & Ellerslie",
      "Terwillegar, Riverbend & Windermere",
      "Westmount, Jasper Place & Callingwood",
      "Clareview, Castle Downs & Londonderry"
    ],
    localChallenges: [
      {
        title: "Freeze-Thaw Pipe Leaks",
        text: "Extreme Edmonton winter cold snaps stress exposed garage, basement, and exterior hose-bib lines."
      },
      {
        title: "Mature Neighbourhood Sewer Roots",
        text: "Established Edmonton districts often have tree roots entering older main sewer lines—requiring rooter clearing and camera checks."
      },
      {
        title: "Spring Thaw Sump Readiness",
        text: "Rapid spring snowmelt puts heavy load on basement sump pumps and floor drains."
      }
    ],
    faqs: [
      {
        q: "Which quadrants of Edmonton does Toko Rooter serve?",
        a: "We serve all Edmonton quadrants—North, South, East, West, and Central—along with St. Albert and Sherwood Park."
      },
      {
        q: "Do you handle both 24/7 emergencies and routine fixture installs in Edmonton?",
        a: "Yes. Call 780-709-1080 any hour for emergencies or book hot water tanks, toilets, sinks, and sump pump services online."
      },
      {
        q: "What is your typical emergency response time in Edmonton?",
        a: "We target 30-60 minutes dispatch for urgent calls in the Edmonton metro area."
      }
    ]
  },
  {
    slug: "st-albert",
    city: "St. Albert",
    province: "Alberta",
    fullLabel: "St. Albert, AB",
    cardImage: "/assets/aistudio/st-Albert-hero-downtown.-large__1__5b417e13.jpg",
    seo: {
      title: "Plumber St. Albert AB | 24/7 Plumbing & Drain Cleaning | Toko Rooter",
      description: "Reliable 24/7 plumbing repair, hot water tanks, drain & sewer cleaning, toilet repairs & sump pumps in St. Albert, AB from Toko Rooter.",
      keywords: "plumber St. Albert, St. Albert plumbing repair, drain cleaning St. Albert, hot water tank St. Albert, emergency plumber St. Albert"
    },
    heroH1: "Reliable Plumber Serving St. Albert, AB",
    heroSubtitle: "24/7 plumbing repair, hot water tanks, drain & sewer cleaning, and basement sump pump protection for St. Albert homeowners.",
    introHeading: "Dependable Plumbing Services in St. Albert",
    introParagraphs: [
      "Toko Rooter serves St. Albert homeowners across Grandin, Braeside, Akinsdale, Lacombe Park, Erin Ridge, and Sturgeon Heights with upfront quotes and careful, respectful workmanship.",
      "From leaking hot water tanks and kitchen vanity setups to stubborn main line sewer clogs and sump pump testing, call 780-709-1080 any time—24 Hours / 7 Days a Week."
    ],
    neighbourhoodHighlights: [
      "Grandin, Braeside & Mission",
      "Akinsdale, Forest Lawn & Pineview",
      "Lacombe Park & Deer Ridge",
      "Erin Ridge & Erin Ridge North",
      "Riverside, Ville Giroux & Oakmont",
      "Sturgeon Heights & Heritage Lakes"
    ],
    localChallenges: [
      {
        title: "Basement Sump Protection",
        text: "Ensuring sump pumps and check valves work properly protects finished St. Albert basements during thaw and storms."
      },
      {
        title: "Hot Water Tank Care",
        text: "Timely repairs and clean replacements keep busy family households supplied with steady hot water."
      },
      {
        title: "Main Line Drain Clearing",
        text: "Tree roots and household buildup inside established street sewer laterals cleared thoroughly with rooters and cameras."
      }
    ],
    faqs: [
      {
        q: "Does Toko Rooter serve all of St. Albert?",
        a: "Yes. St. Albert is one of our core metro Edmonton communities served 24/7."
      },
      {
        q: "Can you respond to St. Albert emergencies at night or weekends?",
        a: "Yes. Call 780-709-1080 any time for burst pipes, overflows, or sewer backups."
      },
      {
        q: "Do you run sewer camera inspections in St. Albert?",
        a: "Yes. We provide main line rooter clearing and waterproof camera inspections."
      }
    ]
  },
  {
    slug: "sherwood-park",
    city: "Sherwood Park",
    province: "Alberta",
    fullLabel: "Sherwood Park, AB",
    cardImage: "/assets/aistudio/Sherwood_Park__AB_95029fb1.jpg",
    seo: {
      title: "Plumber Sherwood Park AB | Hot Water Tanks, Drains & 24/7 Service | Toko Rooter",
      description: "Trusted plumber serving Sherwood Park, AB 24/7. Call Toko Rooter at 780-709-1080 for plumbing repairs, hot water tanks, drain cleaning & sump pumps.",
      keywords: "plumber Sherwood Park, Sherwood Park plumbing repair, hot water tank Sherwood Park, drain cleaning Sherwood Park, emergency plumber Sherwood Park"
    },
    heroH1: "Trusted Plumber Serving Sherwood Park, AB",
    heroSubtitle: "Fast response plumbing repairs, hot water tanks, drain & sewer cleaning, toilet and faucet installs for Sherwood Park homes and businesses.",
    introHeading: "Honest Plumbing & Drain Service in Sherwood Park",
    introParagraphs: [
      "Sherwood Park residents in Glen Allan, Brentwood, Mills Haven, Heritage Hills, Emerald Hills, and Summerwood count on Toko Rooter for straightforward plumbing advice and upfront pricing.",
      "We are locally Canadian owned and available 24 Hours / 7 Days a Week at 780-709-1080 for urgent leaks, tank swaps, drain clearing, and residential fixture installations."
    ],
    neighbourhoodHighlights: [
      "Glen Allan, Brentwood & Mills Haven",
      "Sherwood Heights & Maplegrove",
      "Heritage Hills, Foxboro & Clarkdale",
      "Summerwood, Emerald Hills & Lakeland Ridge",
      "Nottingham, Davidson Creek & Woodbridge",
      "Regency Park & Charlton Estates"
    ],
    localChallenges: [
      {
        title: "Aging Water Heaters",
        text: "Replacing aging hot water tanks before rust or seam leaks flood basement mechanical rooms."
      },
      {
        title: "Sump Pumps & Floor Drains",
        text: "Testing sump pits and clearing floor drains protects finished basements during heavy rain."
      },
      {
        title: "Kitchen & Toilet Upgrades",
        text: "Neat installation of faucets, bathroom vanities, and new toilets tested dry."
      }
    ],
    faqs: [
      {
        q: "Does Toko Rooter dispatch 24/7 to Sherwood Park?",
        a: "Yes. Call 780-709-1080 any hour for emergency or scheduled plumbing in Sherwood Park."
      },
      {
        q: "What plumbing services do you provide in Sherwood Park?",
        a: "Plumbing repair, hot water tanks, drain & sewer cleaning, toilet installs/repairs, kitchen sinks & faucets, and sump pumps."
      },
      {
        q: "How do I book a quote in Sherwood Park?",
        a: "Select Sherwood Park on our Contact & Quote page or call 780-709-1080 directly."
      }
    ]
  },
  {
    slug: "leduc",
    city: "Leduc",
    province: "Alberta",
    fullLabel: "Leduc, AB",
    cardImage: "/assets/aistudio/Leduc__AB_2e78d5f6.jpg",
    seo: {
      title: "Plumber Leduc AB | 24/7 Plumbing, Hot Water Tanks & Drain Cleaning | Toko Rooter",
      description: "Locally Canadian owned plumber serving Leduc, AB 24/7. Call Toko Rooter at 780-709-1080 for plumbing services, drain cleaning, hot water tanks & leaky basement repair.",
      keywords: "plumber Leduc, Leduc plumbing repair, drain cleaning Leduc, hot water tank Leduc, emergency plumber Leduc"
    },
    heroH1: "Trusted Plumber Serving Leduc, AB",
    heroSubtitle: "Fast, reliable 24/7 plumbing services, drain cleaning, hot water tank replacement, sump pumps, and leaky basement repair for Leduc homes and businesses.",
    introHeading: "24/7 Plumbing & Drain Services in Leduc",
    introParagraphs: [
      "Toko Rooter serves Leduc homeowners and commercial properties across Linsford Park, Meadowview, Southfork, Deer Valley, and Willow Park with honest quotes and dependable workmanship.",
      "Whether you need urgent burst pipe repair, hot water tank replacement, drain cleaning, or leaky basement repair, call 780-709-1080 24 Hours / 7 Days a Week—with Senior Discounts Available."
    ],
    neighbourhoodHighlights: [
      "Linsford Park, Alexandra Park & Corinthia Park",
      "Meadowview, Southfork & Deer Valley",
      "Willow Park, Caledonia & Tribute",
      "Blackstone, Robinson & Woodbend",
      "Bridgeport, Lakeside & Suntree",
      "Leduc Business Park & Commercial"
    ],
    localChallenges: [
      {
        title: "Hot Water Tank Replacements",
        text: "Fast, neat removal and installation of standard and tankless water heaters for busy Leduc households."
      },
      {
        title: "Leaky Basement & Sump Care",
        text: "Protecting Leduc basements during spring snowmelt and summer storms with sump pump installs and leak repair."
      },
      {
        title: "Main Line Drain Cleaning",
        text: "Thorough mechanical rooter clearing and camera inspections for slow or backed-up drains."
      }
    ],
    faqs: [
      {
        q: "Does Toko Rooter provide 24/7 plumbing service in Leduc?",
        a: "Yes. Call 780-709-1080 any hour for emergency or scheduled plumbing and sewer drain solutions in Leduc."
      },
      {
        q: "Do you offer senior discounts in Leduc?",
        a: "Yes. Senior Discounts Available on our residential plumbing, hot water tank, and drain services."
      },
      {
        q: "What services do you offer in Leduc?",
        a: "Plumbing services, drain cleaning, hot water tank replacement and repair, kitchen/vent/sink faucet installation, toilet installation and repair, sump pumps, and leaky basement repair."
      }
    ]
  },
  {
    slug: "spruce-grove",
    city: "Spruce Grove",
    province: "Alberta",
    fullLabel: "Spruce Grove, AB",
    cardImage: "/assets/aistudio/Spruce_Grove__AB_e61de29a.jpg",
    seo: {
      title: "Plumber Spruce Grove AB | 24/7 Plumbing, Drains & Hot Water Tanks | Toko Rooter",
      description: "Reliable 24/7 plumber in Spruce Grove, AB. Call Toko Rooter at 780-709-1080 for plumbing repairs, drain cleaning, hot water tanks, sump pumps & leaky basement repair.",
      keywords: "plumber Spruce Grove, Spruce Grove plumbing services, drain cleaning Spruce Grove, hot water tank Spruce Grove, emergency plumber Spruce Grove"
    },
    heroH1: "Reliable Plumber Serving Spruce Grove, AB",
    heroSubtitle: "24/7 residential and commercial plumbing services, drain cleaning, hot water tanks, fixture installs, and basement leak protection in Spruce Grove.",
    introHeading: "Dependable Plumbing & Drain Solutions in Spruce Grove",
    introParagraphs: [
      "Spruce Grove families in Woodhaven, Harvest Ridge, Prescott, Kenton, Deer Park, and Jespersen trust Toko Rooter for fast, professional service and upfront pricing.",
      "From sump pump installations and leaky basement repairs to kitchen faucet hookups and 24/7 sewer drain solutions, call 780-709-1080 any time."
    ],
    neighbourhoodHighlights: [
      "Woodhaven, Broxton Park & Brookwood",
      "Harvest Ridge, Prescott & Tonewood",
      "Deer Park, Kenton & Jespersen",
      "Stoneshire, Legacy Park & Links",
      "Aspen Glen, Grove Meadows & Hilldowns",
      "Spruce Grove Commercial Corridor"
    ],
    localChallenges: [
      {
        title: "Sump Pumps & Basement Leaks",
        text: "Keeping lower levels dry with reliable sump pump installs, check valve replacements, and leaky basement repairs."
      },
      {
        title: "Kitchen, Sink & Toilet Installs",
        text: "Clean installation and repair of kitchen faucets, sink vents, vanities, and toilets for all major brands."
      },
      {
        title: "24/7 Drain & Tank Service",
        text: "Rapid response when a hot water tank leaks or a main drain backs up after hours."
      }
    ],
    faqs: [
      {
        q: "Can Toko Rooter dispatch to Spruce Grove 24/7?",
        a: "Yes. We provide 24/7 plumbing and sewer drain solutions across Spruce Grove—call 780-709-1080."
      },
      {
        q: "Are senior discounts available for Spruce Grove homeowners?",
        a: "Yes. Senior Discounts Available—mention it when calling 780-709-1080 or submitting your quote request."
      },
      {
        q: "Do you handle both residential and commercial plumbing in Spruce Grove?",
        a: "Yes. We handle residential and commercial plumbing repairs, drain cleaning, hot water tanks, and fixtures."
      }
    ]
  },
  {
    slug: "stony-plain",
    city: "Stony Plain",
    province: "Alberta",
    fullLabel: "Stony Plain, AB",
    cardImage: "/assets/aistudio/Stony_Plain__AB_c6b3cb48.jpg",
    cardImagePos: "object-[center_72%]",
    seo: {
      title: "Plumber Stony Plain AB | 24/7 Plumbing & Drain Cleaning | Toko Rooter",
      description: "Trusted plumber serving Stony Plain, AB 24/7. Call Toko Rooter at 780-709-1080 for plumbing services, drain cleaning, hot water tanks, sump pumps & leaky basement repair.",
      keywords: "plumber Stony Plain, Stony Plain plumbing repair, drain cleaning Stony Plain, hot water tank Stony Plain, emergency plumber Stony Plain"
    },
    heroH1: "Trusted Plumber Serving Stony Plain, AB",
    heroSubtitle: "Locally Canadian owned 24/7 plumbing, drain cleaning, hot water tank repair, sump pump installation, and leaky basement repair in Stony Plain.",
    introHeading: "Honest Plumbing & Sewer Drain Service in Stony Plain",
    introParagraphs: [
      "Homeowners and businesses in Stony Plain—from Genesis on the Lakes and Silverstone to Meridian Heights, Woodlands, and High Park—count on Toko Rooter for prompt, honest plumbing care.",
      "Call 780-709-1080 24 Hours / 7 Days a Week for upfront quotes, careful workmanship, and Senior Discounts Available."
    ],
    neighbourhoodHighlights: [
      "Meridian Heights, High Park & Woodlands",
      "Silverstone, Genesis on the Lakes & Brickyard",
      "Forest Green, Lake Westerra & Southridge",
      "Fairways, St. Andrews & Willow Park",
      "Downtown Stony Plain & Jutland Ridge",
      "North Business Park"
    ],
    localChallenges: [
      {
        title: "Older Home Sewer Clearing",
        text: "Clearing tree roots and buildup from mature Stony Plain sewer laterals using rooters and inspection cameras."
      },
      {
        title: "Winter Pipe & Tank Protection",
        text: "Repairing cold-weather pipe leaks and replacing failing hot water tanks quickly."
      },
      {
        title: "Sump Pump & Basement Repair",
        text: "Preventing spring melt flooding with sump pump maintenance and leaky basement repairs."
      }
    ],
    faqs: [
      {
        q: "Does Toko Rooter serve Stony Plain 24/7?",
        a: "Yes. Call 780-709-1080 day or night for emergency or scheduled plumbing service in Stony Plain."
      },
      {
        q: "Do you offer senior discounts in Stony Plain?",
        a: "Yes. Senior Discounts Available on our plumbing, hot water tank, and drain services."
      },
      {
        q: "How do I book a plumber in Stony Plain?",
        a: "Call 780-709-1080 directly or select Stony Plain on our Contact & Quote page."
      }
    ]
  }
];

export const faqCategories = [
  {
    id: "hot-water-tanks",
    label: "Hot Water Tanks",
    heading: "Hot Water Tank Repair & Replacement Questions",
    items: [
      {
        q: "How do I know if my hot water tank needs to be replaced?",
        a: "Look for puddles or rust around the bottom of the tank, cold or fast-fading showers, loud rumbling noises from sediment, or discoloured hot water."
      },
      {
        q: "Should I repair my existing hot water tank or replace it?",
        a: "If water leaks from the steel tank shell itself, replacement is needed. External valve leaks, pilot failures, or thermostat issues can often be repaired."
      },
      {
        q: "Do you offer tankless options as well as standard tanks?",
        a: "Yes. Toko Rooter installs and repairs standard hot water tanks as well as energy-efficient and tankless water heater options."
      },
      {
        q: "Will you remove my old leaking hot water tank?",
        a: "Yes. We drain and remove your old unit carefully and leave your utility room clean."
      }
    ]
  },
  {
    id: "drain-and-sewer",
    label: "Drain & Sewer",
    heading: "Drain Cleaning & Sewer Inspection Questions",
    items: [
      {
        q: "What are the warning signs that my main sewer line is backing up?",
        a: "Multiple slow drains, gurgling toilets, sewer odours, or water rising in a basement floor drain point to a main sewer blockage."
      },
      {
        q: "Are chemical drain cleaners safe to use on a bad clog?",
        a: "We advise against liquid chemical drain openers—they rarely clear tough clogs and can trap caustic residue inside pipes."
      },
      {
        q: "What does a sewer camera inspection check?",
        a: "A waterproof camera lets us inspect inside your drain line to identify tree roots, grease buildup, or pipe damage."
      },
      {
        q: "Can tree roots really get into an Edmonton home's sewer line?",
        a: "Yes. Mature trees frequently seek moisture inside older sewer pipe joints and need mechanical clearing."
      }
    ]
  },
  {
    id: "general-plumbing",
    label: "Plumbing & Fixtures",
    heading: "General Plumbing, Toilets & Kitchen Questions",
    items: [
      {
        q: "What should I do during a burst pipe or sudden water leak?",
        a: "Turn off your main water shutoff valve right away, relieve tap pressure, and call Toko Rooter at 780-709-1080."
      },
      {
        q: "Why does my toilet keep running after flushing?",
        a: "Usually a worn flapper seal or faulty fill valve lets tank water trickle continuously into the bowl."
      },
      {
        q: "Do you install homeowner-supplied faucets, sinks, and toilets?",
        a: "Yes. We install and repair faucets, kitchen sinks, bathroom vanities, and toilets for all major brands."
      },
      {
        q: "Can grease or coffee grounds go down my kitchen sink?",
        a: "No. Cooking grease and coffee grounds solidify inside branch drain lines and cause stubborn clogs."
      }
    ]
  },
  {
    id: "sump-pumps",
    label: "Sump Pumps",
    heading: "Sump Pump & Basement Protection Questions",
    items: [
      {
        q: "How can I test my sump pump before spring snowmelt?",
        a: "Pour clean water into the pit until the float rises; the pump should switch on, push water outside, and shut off smoothly."
      },
      {
        q: "Why does my sump pump bang loudly when it turns off?",
        a: "A missing or failed check valve allows vertical pipe water to slam back down into the pit."
      },
      {
        q: "Do you repair existing sump pumps as well as install new ones?",
        a: "Yes. Toko Rooter handles new sump pump installs, rapid repairs, and testing & maintenance."
      }
    ]
  },
  {
    id: "booking-pricing",
    label: "Booking & Coverage",
    heading: "Booking, Dispatch Times & Service Areas",
    items: [
      {
        q: "What hours is Toko Rooter open?",
        a: "We operate 24 Hours / 7 Days a Week for emergency and scheduled plumbing service."
      },
      {
        q: "What areas around Edmonton do you service?",
        a: "We serve Edmonton, St. Albert, Sherwood Park, Leduc, Spruce Grove, and Stony Plain—locally Canadian owned and operated."
      },
      {
        q: "Do you offer senior discounts?",
        a: "Yes. Senior Discounts Available on our residential plumbing, hot water tank, and drain cleaning services."
      },
      {
        q: "How fast can you dispatch for urgent plumbing issues?",
        a: "Our average response time is 30-60 minutes dispatch across Edmonton and surrounding areas."
      },
      {
        q: "How do I request a quote or book a service call?",
        a: "Call 780-709-1080 any hour or submit your details on our Contact page."
      }
    ]
  }
];

export const getServiceBySlug = (slug) => services.find((s) => s.slug === slug);
export const getAreaBySlug = (slug) => serviceAreas.find((a) => a.slug === slug);
