/**
 * Mid-Atlantic Auto Works — canonical site config.
 *
 * Every page reads from here. NAP (Name / Address / Phone) MUST match exactly
 * across every page — Google ties local SEO to NAP consistency.
 *
 * Brand v2.0 LOCKED (May 2026). See /Users/davidcaceres/Downloads/MAAW_Brand_Standard_v2.pdf.
 */

export const site = {
  // Identity
  name: "Mid-Atlantic Auto Works",
  shortName: "MAAW",
  tagline: "Your Trusted Mechanics Since 1995",
  voice: "Premium Service. Honest Work. Built On Trust.",
  established: 1995,

  // NAP — must match exactly everywhere
  address: {
    street: "422-A North Stonestreet Ave",
    city: "Rockville",
    region: "MD",
    postalCode: "20850",
    country: "US",
    // TODO: populate geo coordinates for LocalBusiness schema (lat/lng of 422-A N Stonestreet)
    latitude: 39.0838,
    longitude: -77.1528,
  },
  phone: "(240) 601-6983",
  phoneTel: "+12406016983", // tel: link format
  email: "midatlanticautoworks@gmail.com",

  // Hours — confirmed by David 2026-05-12.
  hours: {
    monday: { open: "08:00", close: "18:00" },
    tuesday: { open: "08:00", close: "18:00" },
    wednesday: { open: "08:00", close: "18:00" },
    thursday: { open: "08:00", close: "18:00" },
    friday: { open: "08:00", close: "18:00" },
    saturday: { open: "08:00", close: "14:00" },
    sunday: null, // closed
    _confirmed: true,
  },

  // Trust
  certifications: ["ASE Certified"],
  warranty: "12,000-mile / 1-year warranty",
  equipment: ["Autel IA900AST ADAS calibration system"],
  reviewCount: 90,
  reviewAverage: 5.0,

  // Specialties
  serviceCategories: [
    "Mechanical Repair",
    "Diagnostics",
    "Brakes",
    "Alignment",
    "Transmission",
    "Preventive Maintenance",
    "MD State Inspections",
    "Fleet & Corporate Accounts",
  ],

  // Social — TODO: confirm exact URLs
  social: {
    facebook: "https://www.facebook.com/p/Mid-Atlantic-Auto-Works-100066380660418/",
    yelp: "https://www.yelp.com/biz/mid-atlantic-auto-works-rockville",
    googleMaps: "", // TODO: get the canonical Google Maps / GBP URL
  },

  // Booking — see <BookingCTA /> component. Until KUKUI provides an embed snippet,
  // we route to phone + a simple form. Slot for future KUKUI iframe URL:
  booking: {
    kukuiEmbedUrl: "", // TODO: get from KUKUI / Susanna Bouse
    fallback: "form-and-phone",
  },

  // Loyalty (mention only — backend stays on KUKUI)
  loyalty: {
    name: "MAAW Rewards",
    rate: "2 points per $1 spent",
    redemption: "100 points = $1; $5 redemption increments; max $100/visit; fleet excluded",
  },

  // SEO / verification
  gscVerificationToken: "vWMg6gmSUnYtbeLLa_5AEnChvCs0TF9dVPZ06egqmJY",
} as const;

export type SiteConfig = typeof site;
