/**
 * PORTFOLIO CONFIG
 * All content lives here. No text, links, or data should exist in portfolio.html.
 *
 * IMAGES: Place image files in an images/ folder and update the paths below.
 * Alternatively, replace any path string with a full base64 data URI.
 * To extract base64 images from the original portfolio.html, open it in a browser,
 * right-click each image → "Save image as".
 */

const CONFIG = {

  meta: {
    title: "Sanskar Bhargava",
    description: "Marketer. Creator. Storyteller.",
    fonts: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Bebas+Neue&family=Figtree:wght@300;400;500;600;700&display=swap"
  },

  // ─── 1. HERO ──────────────────────────────────────────────────────────────
  hero: {
    backgroundImage: "images/hero-bg.jpeg",
    tagline: "Turning Clicks Into Conversions",
    topRight: ["Brand Strategy", "Social Media", "Content Creation"],
    name: "SANSKAR"
  },

  // ─── 2. ABOUT ─────────────────────────────────────────────────────────────
  about: {
    label: "About",
    // Wrap words in {curly braces} to render them in accent color
    statement: "I tell stories that {inspire}, build brands that {connect}, and craft content that converts through strategy, instinct, and digital precision.",
    columns: [
      {
        heading: "Who I Am",
        body: "I am Sanskar Bhargava — a grad student at Pace University's Lubin School of Business, pursuing my MS in Social Media and Mobile Marketing. Before New York, I earned my bachelor's in Journalism and Mass Communication, which gave me a journalist's instinct for what actually matters in a story."
      },
      {
        heading: "What I Do",
        body: "I specialize in brand marketing, content creation, social media strategy and public relations. I have worked across B2B and B2C from building influencer campaigns at Bakingo to driving go-to-market content at Xebia USA. Every project starts with a sharp insight and ends with a measurable result."
      },
      {
        heading: "How I Think",
        body: "I grew up in journalism, which means I write lean, observe sharp and never bury the lead. Pair that with a marketing strategist's eye for data and a creator's obsession with aesthetics and you get someone who builds brands that actually say something worth hearing."
      }
    ],
    interlude: {
      light: "Where Ambition Meets Strategy,",
      bold: "That's Where I Work."
    }
  },

  // ─── 3. SERVICES ──────────────────────────────────────────────────────────
  services: {
    label: "Services",
    items: [
      {
        title: "Content Creation",
        description: "Cinematic Reels, text-overlay storytelling and visual identity built from scratch. Intentional, aesthetic and designed to stop the scroll before the first second is up.",
        image: "images/services-content.jpeg"
      },
      {
        title: "Brand Strategy",
        description: "Positioning, identity and messaging that gives a brand something worth saying. From defining a voice to building the framework that carries it across every channel consistently.",
        image: "images/services-brand.jpeg"
      },
      {
        title: "PR and Influencer",
        description: "Connecting brands with the right voices and the right rooms. Earned media, influencer partnerships and campaign coordination that builds credibility without spending it all on paid.",
        image: "images/services-pr.jpeg"
      },
      {
        title: "Digital Marketing",
        description: "Paid strategy, organic growth, analytics and everything in between. Data informs the creative and creative drives the numbers. Both matter. Neither gets ignored.",
        image: "images/services-digital.jpeg"
      }
    ]
  },

  // ─── 4. BAKINGO ───────────────────────────────────────────────────────────
  bakingo: {
    label: "Experience · Internship",
    company: "Bakingo",
    meta: [
      { label: "Role",      value: "Marketing Intern" },
      { label: "Sector",    value: "D2C · E-Commerce · Food Tech" },
      { label: "Location",  value: "India" },
      { label: "Followers", value: "203K on Instagram" }
    ],
    stats: [
      { num: "203K",  label: "Followers" },
      { num: "2,217", label: "Posts" },
      { num: "32+",   label: "Cities" },
      { num: "4.0+",  label: "Rating" }
    ],
    projects: [
      {
        tag:      "Influencer Marketing",
        title:    "Brand Collabs and Influencer Management",
        subtitle: "Social Media · Instagram",
        body:     "Handled this page independently during my internship. Identified, pitched and connected with influencers across tiers for paid and organic collaborations. Negotiated partnerships that drove reach across food and lifestyle audiences on Instagram.",
        image:    "images/bakingo-influencer.png"
      },
      {
        tag:      "Content Production",
        title:    "Cake Photoshoots and Content Direction",
        subtitle: "Product Photography · Food Styling",
        body:     "Assisted and coordinated during professional cake photoshoots. Helped direct visual output for product content used across social media, campaigns and e-commerce listings, ensuring every frame matched Bakingo's brand identity.",
        image:    "images/bakingo-content.png"
      },
      {
        tag:      "Mega Influencer",
        title:    "Big Creator Collaborations",
        subtitle: "Paid Partnerships · Viral Campaigns",
        body:     "Connected and collaborated with mega influencers including creators from top food and comedy channels. Managed end-to-end coordination of paid partnership campaigns that drove viral reach and brand awareness at scale.",
        image:    "images/bakingo-mega.png"
      },
      {
        tag:      "Blog and PR",
        title:    "Blog Posts That Drove News Coverage",
        subtitle: "Content Marketing · Media Relations",
        body:     "Wrote and published blog content that contributed to Bakingo getting picked up by major outlets including Economic Times, Business Standard, NDTV Food, Zee News, ANI and Republic. Blog strategy directly fed into earned media and brand credibility at scale.",
        image:    "images/bakingo-blog.png"
      }
    ],
    interlude: {
      light: "From Cakes to Conversations,",
      bold:  "Every Post Had a Purpose."
    }
  },

  // ─── 5. BMW ───────────────────────────────────────────────────────────────
  bmw: {
    label:     "Experience · Sales and Marketing",
    company:   "BMW India",
    heroImage: "images/bmw-hero.png",
    meta: [
      { label: "Role",    value: "Sales and Marketing Intern" },
      { label: "Sector",  value: "Automotive · Luxury" },
      { label: "Brand",   value: "BMW India" },
      { label: "Focus",   value: "Sales Support · Monthly Targets" }
    ],
    columns: [
      {
        tag:   "Sales Floor",
        title: "Supporting the Sales Team",
        body:  "Worked alongside the sales team at BMW India, supporting day-to-day operations on the showroom floor. Assisted with lead management, customer interactions and the full journey from first enquiry to closing."
      },
      {
        tag:   "Targets",
        title: "Hitting Monthly Goals",
        body:  "Actively contributed to the team's monthly sales targets. Supported follow-ups, tracked pipeline movement and helped ensure no lead fell through. The discipline of hitting numbers in a premium environment is something I carry into every role."
      },
      {
        tag:   "Marketing",
        title: "On-Ground Marketing Work",
        body:  "Assisted with local marketing initiatives, showroom events and promotional activities. Learned how a global luxury brand localizes its identity for the Indian market without diluting its premium positioning."
      }
    ],
    photoImage:   "images/bmw-showroom.png",
    photoCaption: "BMW India · Showroom Floor",
    interlude: {
      light: "Where Precision Meets Ambition,",
      bold:  "That's Where I Learned."
    }
  },

  // ─── 6. XEBIA ─────────────────────────────────────────────────────────────
  xebia: {
    label:   "Experience · B2B Marketing",
    company: "Xebia USA",
    meta: [
      { label: "Role",     value: "Marketing Associate" },
      { label: "Sector",   value: "B2B · Tech Consulting · AI" },
      { label: "Scope",    value: "Global MNC" },
      { label: "Platform", value: "WordPress · Web Content" }
    ],
    projects: [
      {
        tag:      "Web Content · WordPress",
        title:    "Built Entire Web Pages for a Global MNC",
        subtitle: "WordPress · Copywriting · B2B Messaging",
        body:     "Independently created and published full web pages on WordPress for Xebia USA, a global digital transformation consultancy. Translated complex technical services around AI, cloud and intelligent automation into clear, enterprise-ready messaging for C-suite decision makers.",
        image:    "images/xebia-web-content.png"
      },
      {
        tag:      "Content Strategy · AI",
        title:    "AI Era Transformation Content",
        subtitle: "B2B Copywriting · Thought Leadership",
        body:     "Developed thought leadership content positioning Xebia as the go-to partner for enterprise AI adoption. Wrote compelling narratives around AI-native software engineering and the future of the software development lifecycle.",
        image:    "images/xebia-ai-content.png"
      },
      {
        tag:      "Brand · Company Pages",
        title:    "Company and Brand Page Architecture",
        subtitle: "Brand Messaging · Web Architecture",
        body:     "Structured and wrote Xebia's About Us ecosystem across company story, ideas, work showcases, global locations, culture and ESG sections. Also supported white papers, on-demand webinars and article series.",
        image:    "images/xebia-company-pages.png"
      },
      {
        tag:      "Solo Project · SEO",
        title:    "The Glossary — Owned Start to Finish",
        subtitle: "SEO Content · B2B Terminology · Internal Linking",
        body:     "Built Xebia's entire technical glossary independently — defining every key term across AI, cloud, automation and consulting services. For each entry, wrote a precise definition, added relevant internal links back to Xebia's service pages and mapped how each concept applied to real client use cases.",
        images:   ["images/xebia-glossary-1.png", "images/xebia-glossary-2.png"]
      }
    ],
    interlude: {
      light: "B2B Is Not Boring.",
      bold:  "It Just Takes Better Writing."
    }
  },

  // ─── 7. CONTENT CREATION ──────────────────────────────────────────────────
  content: {
    label:  "Content Creation · Ongoing",
    title:  "Content Creator",
    bio:    "This is mine. Not an internship, not a brief, not a client deliverable. Pure self-expression through a lens. A mix of vintage fashion, fitness and the written word told through cinematic Reels with no filters, no filler and a skip rate under 5%.",
    handle: {
      label: "Instagram",
      value: "@sanskarbhargavv",
      url:   "https://instagram.com/sanskarbhargavv"
    },
    tags:  ["Vintage Fashion", "Fitness", "Reading", "Cinematic Reels", "Text Overlay", "NYC"],
    stats: [
      { num: "38,304", label: "Views in 30 Days" },
      { num: "6,349",  label: "Accounts Reached" },
      { num: "86.3%",  label: "Non-Follower Views" },
      { num: "1,965",  label: "Followers" },
      { num: "sub 5%", label: "Skip Rate" }
    ],
    reels: [
      { image: "images/reel-1.png", views: "Views", caption: "Reel One" },
      { image: "images/reel-2.png", views: "Views", caption: "Reel Two" },
      { image: "images/reel-3.png", views: "Views", caption: "Reel Three" }
    ],
    projects: [
      {
        tag:      "Instagram Profile",
        title:    "Public Figure. Documenting the Becoming.",
        subtitle: "@sanskarbhargavv · 36 Posts · 1,965 Followers",
        body:     "Built an audience from zero through intentional, slow content. Every Reel is shot, edited and captioned with purpose. No talking to camera. No trends chased. Just a distinct visual language and copy that lands in one line.",
        image:    "images/content-instagram.png"
      },
      {
        tag:      "Analytics · Last 30 Days",
        title:    "Numbers That Speak.",
        subtitle: "Instagram Insights · Reels Performance",
        body:     "93.6% of all views come from Reels. 86.3% from non-followers — meaning the content is reaching people who have never seen the account before. Accounts reached grew 27.2% in a single month. These are not vanity numbers. They are proof that the content works.",
        image:    "images/content-analytics.jpeg"
      }
    ],
    interlude: {
      light: "Not a Strategy. Not a Brief.",
      bold:  "Just Honest Creative Work."
    }
  },

  // ─── 8. EDUCATION ─────────────────────────────────────────────────────────
  education: {
    label:     "Education",
    heroImage: "images/pace-university.jpeg",
    schoolHero: {
      name:     "Pace University",
      location: "New York, NY",
      sub:      "Lubin School of Business"
    },
    // Wrap words in {curly braces} for accent color
    statement: "Built on {journalism}, sharpened by {business}, and applied through real work in the field.",
    degrees: [
      {
        school:   "Pace University",
        degree:   "MS — Social Media and Mobile Marketing",
        detail:   "Lubin School of Business",
        years:    "2024 — 2026",
        location: "New York, NY"
      },
      {
        school:   "Bachelor of Journalism",
        degree:   "Mass Communication — Digital Marketing Specialization",
        detail:   "Brand Marketing · Content Creation · Public Relations",
        years:    "2019 — 2023",
        location: "India"
      }
    ],
    coursework: [
      {
        name:   "Consumer Behavior and Advertising",
        detail: "Dual-process theory, psychology of persuasion, brand affiliation and fear-based marketing"
      },
      {
        name:   "Customer Intelligence",
        detail: "RFM segmentation, LTV modeling, multi-touch attribution and loyalty program design"
      },
      {
        name:   "Social Media Strategy",
        detail: "Platform algorithms, content systems, audience growth and paid social frameworks"
      }
    ],
    certifications: [
      { name: "HubSpot Inbound Marketing", issuer: "HubSpot Academy · In Progress" },
      { name: "Google Analytics 4",        issuer: "Google · In Progress" },
      { name: "Meta Ads Blueprint",         issuer: "Meta · In Progress" }
    ],
    interlude: {
      light: "Theory Without Practice Is Just Reading.",
      bold:  "I Did Both."
    }
  },

  // ─── 9. CONTACT ───────────────────────────────────────────────────────────
  contact: {
    label: "Contact",
    cta: {
      // First and third parts render in default color, second in dark accent
      title:    ["Let's build", "something", "worth remembering."],
      subtitle: "Open to internship opportunities, brand collaborations, content partnerships and conversations worth having. Based in New York. Available now."
    },
    links: [
      { label: "Email",     value: "sanskarbhargav@outlook.com",       href: "mailto:sanskarbhargav@outlook.com" },
      { label: "LinkedIn",  value: "linkedin.com/in/sanskarbhargav",   href: "https://linkedin.com/in/sanskarbhargav" },
      { label: "Instagram", value: "@sanskarbhargavv",                  href: "https://instagram.com/sanskarbhargavv" },
      { label: "Location",  value: "New York, NJ",                      href: null }
    ],
    photoImage: "images/contact-photo.jpeg",
    footer: {
      name: "Sanskar",
      columns: [
        {
          heading: "Navigate",
          links: [
            { label: "About",           href: "#about" },
            { label: "Services",        href: "#services" },
            { label: "Work (Bakingo)",  href: "#bakingo" },
            { label: "Education",       href: "#education" }
          ]
        },
        {
          heading: "Work",
          links: [
            { label: "Bakingo",          href: "#bakingo" },
            { label: "BMW India",        href: "#bmw" },
            { label: "Xebia USA",        href: "#xebia" },
            { label: "Content Creation", href: "#content" }
          ]
        },
        {
          heading: "Connect",
          links: [
            { label: "LinkedIn",  href: "https://linkedin.com/in/sanskarbhargav" },
            { label: "Instagram", href: "https://instagram.com/sanskarbhargavv" },
            { label: "Email",     href: "mailto:sanskarbhargav@outlook.com" }
          ]
        }
      ],
      tagline:   "Marketer. Creator. Storyteller. Building brands that say something worth hearing from New York to wherever the work takes me.",
      copyright: "2026 Sanskar Bhargava · New York, NJ"
    }
  }

};
