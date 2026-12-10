/**
 * English copy. Source: the MIA Robotics website brief and the client's revision notes (11 Nov 2026).
 * House rules from the client: the model is always "MIA R"; no dashes, hyphens or slashes in copy.
 */
const en = {
  meta: {
    home: {
      title: "MIA R | Compact electric UGV by MIA Robotics",
      description:
        "MIA R is a compact electric unmanned ground vehicle with adaptive tilt and front and rear steering, built for defense, security and field operations.",
    },
    platform: {
      title: "MIA R platform | Adaptive tilt and front and rear steering",
      description:
        "A standardized, modular ground mobility platform ready for mission payloads. Adaptive tilt, front and rear steering and core capabilities.",
    },
    company: {
      title: "Company | MIA Robotics, a MIA Dynamics company",
      description:
        "MIA Robotics builds compact electric ground mobility platforms for defense, security and civilian field operations. Part of the MIA Dynamics group.",
    },
    privacy: {
      title: "Privacy Policy | MIA Robotics",
      description: "How MIA Robotics collects, uses and protects the personal information you share through this website.",
    },
    contact: {
      title: "Contact | Request a MIA R demo",
      description: "Tell us about your mission. Request a live demonstration of MIA R or the full datasheet.",
    },
  },

  nav: {
    home: "Home",
    platform: "Platform",
    company: "Company",
    contact: "Contact",
    demo: "Request a demo",
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
    langLabel: "Language",
  },

  common: {
    requestDemo: "Request a demo",
    watchVideo: "Watch the video",
    explorePlatform: "Explore the platform",
    seeHowItMoves: "See how it moves",
    requestDatasheet: "Request the datasheet",
  },

  hero: {
    lines: ["Level payload.", "Any terrain."],
    accentLine: 1,
    body: "Compact electric UGV with adaptive tilt and front and rear steering.",
    videoLabel: "MIA R driving across rough terrain",
  },

  challenge: {
    title: ["Heavy loads.", "Hard ground.", "No extra hands."],
    accentFrom: 2,
    body: "Ground missions need a robot that can carry real payloads across terrain where wheels usually fail, without putting a team at risk.",
    imageAlt: "The black MIA R robot, studio view",
  },

  film: {
    title: ["See the platform", "in the field."],
    accentFrom: 1,
    side: "No static renders. No theory. MIA R on real ground.",
    play: "Play the MIA R product film",
    watch: "Watch the full film",
    posterAlt: "MIA R carrying a payload over rocky ground",
    liveLine: "Seen it on film. See it live.",
  },

  tilt: {
    kicker: "A different kind of stability",
    title: ["Level on", "any slope."],
    accentFrom: 1,
    body: "Our adaptive tilt system keeps the top platform level while the chassis climbs, crosses and turns, so sensors, masts and cargo stay stable where it matters.",
    steps: [
      { n: "01", t: "Approach", d: "One side of the robot meets a step." },
      { n: "02", t: "Wheel climbs", d: "That wheel rises on its suspension arms and stays upright." },
      { n: "03", t: "Body stays level", d: "The body and the mission deck hold the horizontal." },
    ],
    levelRef: "Level",
    platform: "Level payload",
    chassis: "Wheels follow the terrain. The body stays level.",
    svgTitle:
      "Front view diagram: MIA R drives forward and the wheel on one side climbs a step. That wheel rises on its suspension arms and both wheels stay upright, while the body and its top deck stay level with the horizontal reference line.",
    fieldAlt: "MIA R crossing uneven ground",
    videoAlt: "Video: MIA R keeps its body level while its wheels follow uneven ground",
  },

  steering: {
    kicker: "Confined spaces. Full control.",
    title: ["Steers from", "both ends."],
    accentFrom: 1,
    body: "Front and rear wheel steering lets MIA R take tighter turns and thread narrow paths between rows, through alleys, along fence lines and inside facilities, with fewer back and forth maneuvers.",
    highlight: "Turning radius of 820 mm, shorter than the robot itself.",
    standard: { t: "Front steering only", r: "1,600 mm" },
    mia: { t: "Front and rear steering", r: "820 mm" },
    radius: "Turning radius",
    robot: "MIA R 740 × 1,460 mm",
    scale: "Drawn to scale",
    replay: "Replay",
    svgTitle:
      "Turning circles drawn to scale next to the robot (740 by 1,460 mm). Front steering only: turning radius 1,600 mm. Front and rear steering: turning radius 820 mm, about half, and shorter than the robot's length.",
  },

  payload: {
    kicker: "Payload system",
    title: ["Built to carry", "the mission."],
    accentFrom: 1,
    body: "The top deck is the mounting interface for mission payloads. Cargo, sensor masts, stretchers or custom equipment ride on the part of the robot that stays level.",
    points: ["Flat mounting deck", "Held level by adaptive tilt", "Cargo, sensors, stretcher or custom payloads"],
    deckAlt: "Close up of the MIA R top mounting deck and front body",
    loadedAlt: "MIA R carrying a stacked payload",
  },

  /** Home page cards: same structure, images and statuses as the Platform configurations. */
  missions: {
    title: ["One platform.", "Any mission."],
    accentFrom: 1,
    civilian: "Agriculture, construction, campus logistics, search and rescue.",
    civilianLead: "Also for civilian work:",
  },

  backed: {
    title: ["Backed by", "MIA Dynamics."],
    accentFrom: 1,
    body: "MIA Robotics is a wholly owned subsidiary of MIA Dynamics Motors (TASE: MIA). MIA R runs on the group\u2019s patented tilting suspension. First built for the road, now built for the field.",
    points: [
      { n: "01", t: "4 granted patents.", d: "US and Israel." },
      { n: "02", t: "Publicly traded.", d: "Tel Aviv Stock Exchange." },
      { n: "03", t: "Built at scale.", d: "Thousands of MIA FOUR vehicles manufactured." },
    ],
  },

  finalCta: {
    title: ["See it in", "the field."],
    accentFrom: 1,
    body: "Book a live demonstration with our team.",
    emailLabel: "Or write to us",
    imageAlt: "The black MIA R parked on a concrete curb",
  },

  platform: {
    hero: {
      body: "A standardized, modular ground mobility platform, ready for mission payloads.",
      imageAlt: "The black MIA R, studio view",
    },
    tilt: {
      title: ["Built around", "adaptive tilt."],
      accentFrom: 1,
      body: [
        "Each wheel is carried on its own suspension arms. When a wheel on one side climbs a step or a slope, it rises on its arms and stays upright, so all four wheels keep their grip on the ground.",
        "The body and the top deck stay level. Sensors, masts and cargo mounted on top see a stable horizontal, so the mission equipment keeps working while the robot moves.",
      ],
      parts: [
        { k: "A", t: "Top deck", d: "Mission mounting surface. Held level." },
        { k: "B", t: "Suspension arms", d: "Let each wheel rise and drop on its own." },
        { k: "C", t: "Wheels", d: "Stay upright and follow the terrain." },
      ],
    },
    steering: {
      title: ["Built to", "maneuver."],
      accentFrom: 1,
      body: [
        "With conventional steering only the front wheels turn, so a tight corner needs a wide arc or a series of back and forth corrections.",
        "MIA R steers both axles. Its turning radius is 820 mm compared with 1,600 mm on front steering only, about half, and shorter than the robot's own 1,460 mm length.",
      ],
    },
    capabilities: {
      title: ["Core", "capabilities."],
      accentFrom: 1,
      videoAlt: "Video: MIA R driving over rocks, dirt and slopes",
      items: [
        { n: "01", t: "Front and rear steering", d: "Both axles steer for tighter turns and narrow paths." },
        { n: "02", t: "Adaptive tilt system", d: "Keeps the top platform level on uneven terrain." },
        { n: "03", t: "Anti roll stability", d: "Designed for stability on steep slopes." },
        { n: "04", t: "Swappable batteries", d: "Removable batteries for continuous operation." },
        { n: "05", t: "Lightweight architecture", d: "Optimized design for performance and easy transport." },
        { n: "06", t: "Terrain maneuverability", d: "Built for demanding ground where wheels usually struggle." },
      ],
    },
    configs: {
      title: ["One platform.", "Many missions."],
      accentFrom: 1,
      items: [
        { t: "Cargo and logistics", s: "Available today", k: "available" },
        { t: "Patrol and security, customizable for any site", s: "In development", k: "dev" },
        { t: "Casualty evacuation", s: "In development", k: "dev" },
        { t: "Custom mission payload", s: "On request", k: "request" },
      ],
      note: "Configuration status and imagery are subject to confirmation against the final datasheet.",
    },
    specs: { title: "Specifications" },
    datasheet: {
      title: ["Request the", "full datasheet."],
      accentFrom: 1,
      body: "Each request is reviewed by the MIA team and the datasheet is sent personally.",
    },
  },

  company: {
    hero: {
      kicker: "A MIA Dynamics company",
      title: ["Engineering", "what's next."],
      accentFrom: 1,
      lead: "Our mission is to take the heaviest loads off the people in the field, on the ground where wheels usually fail.",
      groupLine: "Part of the MIA Dynamics group",
      facts: [
        { k: "What we build", v: "Compact electric ground robots that carry real payloads." },
        { k: "Who it's for", v: "Defense, security and civilian field teams." },
        { k: "How we build", v: "On the manufacturing and mobility engineering of MIA Dynamics." },
      ],
    },
    about: {
      title: ["MIA", "Robotics."],
      accentFrom: 1,
      body: [
        "MIA Robotics is a subsidiary of MIA Dynamics.",
        "We build compact electric ground mobility platforms for defense, security and civilian field operations: robots that carry real payloads across real terrain, so teams don't have to.",
      ],
      imageAlt: "MIA R on rough ground with antennas mounted",
    },
    group: {
      title: ["Backed by", "MIA Dynamics."],
      accentFrom: 1,
      parentRole: "Parent company",
      childRole: "Field robotics",
      body: "MIA Robotics draws on the group's mobility engineering for compact vehicles, its industrial production experience and its tilt system technology and related intellectual property.",
    },
    investors: {
      label: "Investors",
      title: ["Investor", "relations."],
      accentFrom: 1,
      body: "For investor enquiries, get in touch with our team.",
      cta: "Contact investor relations",
    },
  },

  contact: {
    title: ["Let's talk about", "your mission."],
    accentFrom: 1,
    body: "Tell us about your mission and we'll get back to you.",
    aside: [
      { t: "Live demonstrations", d: "See MIA R in the field with our team." },
      { t: "Datasheet requests", d: "Reviewed by the MIA team and sent personally." },
    ],
    form: {
      name: "Full name",
      org: "Organization",
      email: "Email address",
      area: "Area of use",
      areaPlaceholder: "Select an area",
      phone: "Phone number",
      message: "Message",
      optional: "Optional",
      datasheet: "Send me the datasheet",
      updates: "Keep me updated on MIA Robotics news",
      submit: "Request a demo",
      submitNeutral: "Send request",
      investorsTopic: "Investor relations enquiry",
      sending: "Sending…",
      success: "Thanks, our team will get back to you shortly.",
      areas: [
        "Defense",
        "Homeland security and policing",
        "Critical infrastructure and energy",
        "Agriculture",
        "Construction",
        "Logistics",
        "Search and rescue",
        "Other",
      ],
      errors: {
        required: "This field is required.",
        email: "Enter a valid email address.",
        phone: "Enter a valid phone number.",
        tooLong: "This is too long.",
        summary: "Please check the highlighted fields.",
        server: "We couldn't send your request. Please try again in a moment.",
        notConfigured: "The form isn't connected yet. Your request was not sent.",
        rate: "Too many requests. Please wait a few minutes and try again.",
      },
      privacy:
        "We use your details to respond to your request. If you ticked the box, we will also send you occasional MIA Robotics updates. You can unsubscribe at any time.",
      privacyLink: "Privacy Policy",
    },
  },

  /**
   * DRAFT for Ron's approval (email 29 Nov 2026). Bracketed items need the client's details.
   * Written against what the site actually does: the request form, optional news consent, lead storage,
   * email delivery, cookieless visit statistics and the click to play YouTube film.
   */
  privacy: {
    title: ["Privacy", "policy."],
    accentFrom: 1,
    updated: "Last updated: [date of approval]",
    intro:
      "This policy explains what personal information MIA Robotics collects through this website, why we collect it, how we use and protect it, and the choices you have.",
    sections: [
      {
        h: "Who we are",
        p: [
          "This website is operated by MIA Robotics, a MIA Dynamics company ([company legal name, registration number and address]). MIA Robotics is responsible for the personal information described in this policy.",
        ],
      },
      {
        h: "What we collect",
        p: [
          "When you send a request through our form: your full name, organization, email address, area of use, and, if you choose to give them, your phone number and message. We also record whether you asked for the datasheet and the time of your request.",
          "If you tick \u201cKeep me updated on MIA Robotics news\u201d, we record your consent and the date and time you gave it. The box is never ticked in advance.",
          "When you browse the site, we measure visits with Vercel Web Analytics. It does not use cookies and does not identify you personally. It counts page views and general information such as country, device type and the page you came from.",
        ],
      },
      {
        h: "How we use it",
        p: [
          "We use your details to respond to your request, arrange a demonstration, send you the datasheet when you ask for it, and handle investor enquiries.",
          "If you agreed to receive updates, we may send you occasional news about MIA Robotics. Every update includes a way to unsubscribe.",
          "We use anonymous visit statistics to understand how the site is used and to improve it. We do not sell your personal information or use it for third party advertising.",
        ],
      },
      {
        h: "Who we share it with",
        p: [
          "Your request is delivered by email to the relevant MIA Robotics team. We use trusted service providers to run the site: Vercel (hosting and visit statistics), Google Workspace (email delivery) and Upstash (secure storage of requests). They process information only on our behalf.",
          "The product film is embedded from YouTube in privacy enhanced mode. It loads only when you press play; from that point YouTube\u2019s own privacy policy applies.",
          "Some of these providers store data outside Israel, including in the United States. We rely on their contractual and security commitments to protect it.",
        ],
      },
      {
        h: "How long we keep it",
        p: [
          "We keep requests for as long as we need them to handle the request and any business relationship that follows, and no longer than [24 months] after our last contact, unless the law requires otherwise. If you unsubscribe from updates, we stop sending them right away.",
        ],
      },
      {
        h: "Your rights",
        p: [
          "You can ask to see the personal information we hold about you, ask us to correct or delete it, and withdraw your consent to updates at any time. Write to [privacy contact email] and we will respond within a reasonable time.",
          "If you believe your information was handled improperly, you may also contact the Israeli Privacy Protection Authority.",
        ],
      },
      {
        h: "Security",
        p: [
          "The site is served over an encrypted connection, the form is protected against automated abuse, and access to stored requests is restricted to authorized MIA Robotics staff.",
        ],
      },
      {
        h: "Changes to this policy",
        p: ["We may update this policy from time to time. The date at the top shows when it last changed."],
      },
    ],
  },

  footer: {
    tagline: "A MIA Dynamics company. Extreme mobility for demanding missions.",
    navigate: "Navigate",
    connect: "Connect",
    datasheet: "Datasheet",
    privacy: "Privacy Policy",
    rights: "MIA Robotics. All rights reserved.",
  },

  draftNotice: "",

  notFound: {
    title: ["Page not", "found."],
    body: "The page you're looking for doesn't exist or has moved.",
    home: "Back to the home page",
  },
};

export default en;
export type Dict = typeof en;
