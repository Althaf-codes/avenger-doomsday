export const site = {
  name: "Road to Doomsday",
  short: "RTD",
  // Absolute links (share images, sitemap). Falls back to Vercel's production domain.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  description:
    "Every MCU film, series and special in story order, from 1943 to Avengers: Doomsday. Track what you've watched, take the fast track, and work out if you can finish before release day.",
  /** Where sponsor and contact enquiries go. Replace before launch. */
  contactEmail: "clickybee@gmail.com",
  social: {
    x: "",
  },
};
