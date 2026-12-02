/**
 * Publication switches. Everything that needs client approval is gated here.
 * Flip a switch only after the client has approved the matching content.
 */
export const site = {
  name: "MIA Robotics",
  /** Public address used for canonical, og:url, og:image, hreflang, robots.txt and sitemap.xml. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://mia-robotics.com").replace(/\/$/, ""),

  /** Full product film on YouTube (lazy-loaded, privacy-enhanced embed). */
  youtubeId: "5NRKtT-eUHc",

  /** Technical specifications stay completely out of the HTML until approved (see content/specs.ts). */
  specsApproved: false,

  /** Team grid stays hidden until names, roles AND approved photos exist (see content/team.ts). */
  teamApproved: false,

  /**
   * Official logo files. Leave null to use the temporary text wordmark.
   * Drop the SVGs into /public/brand and set e.g. "/brand/mia-robotics.svg".
   */
  logo: { light: "/brand/mia-robotics-white.png", width: 258, height: 28 } as null | { light: string; dark?: string; width: number; height: number },

  /**
   * The client's illustrated front view tilt animation (video). While null, the schematic is shown.
   * Example: { src: "/video/tilt-front.mp4", poster: "/images/tilt-front.webp" }
   */
  tiltIllustration: null as null | { src: string; poster?: string },

  /** Public contact email shown in the closing "See it in the field" section. Empty = not shown. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",

  /**
   * Home "The technology": Amit's studio film of the robot's components. While null, a studio still is shown.
   * Example: { src: "/video/technology-1280.mp4", poster: "/images/technology-poster.webp" }
   */
  technologyVideo: null as null | { src: string; poster?: string },

  /**
   * Privacy policy and visit/lead measurement. Ron approves both before they go live (email 29 Nov).
   * privacyApproved: shows the Privacy Policy links in the footer and the form, and lets the page be indexed.
   * analyticsApproved: loads Vercel Web Analytics (no cookies) and records form events.
   */
  privacyApproved: false,
  analyticsApproved: false,

  /** Parent company site (opened from the MIA Dynamics logo). */
  dynamicsUrl: "https://miadynamics.com/",

  /**
   * Platform page visibility. While false it is hidden from visitors: not in the menu or footer,
   * not linked from other pages, not in the sitemap, and noindex. The page itself still exists
   * at /en/platform for internal review.
   */
  platformPublic: false,

  /** Home "The technology" section. Hidden until the client's studio film arrives. */
  technologySectionPublic: false,

  investorsEmail: process.env.NEXT_PUBLIC_INVESTORS_EMAIL || "",
};
