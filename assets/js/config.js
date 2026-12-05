/* ==========================================================================
   SITE CONFIGURATION — THE ONLY FILE MOST CREATORS NEED TO EDIT
   ==========================================================================

   HOW TO EDIT THIS FILE (no programming knowledge required):
   ----------------------------------------------------------
   • Change only the text BETWEEN the quotes:  name: "Your Name Here",
   • Keep every comma at the end of a line. A missing comma breaks the site.
   • Use  true  or  false  (no quotes) to switch features on/off.
   • Image paths are RELATIVE (no leading slash), e.g.
         "assets/images/gallery/my-photo.jpg"    ✅ correct
         "/assets/images/gallery/my-photo.jpg"   ❌ breaks on GitHub project sites
         "C:\\Users\\me\\Desktop\\photo.jpg"     ❌ never use computer paths
   • File names are CASE-SENSITIVE on GitHub Pages: "Photo.JPG" ≠ "photo.jpg".
   • After saving, refresh your browser (Ctrl/Cmd + Shift + R) to see changes.
   • If the page goes blank, you most likely removed a comma, quote or bracket.
     Open the browser console (F12 → Console) – it will show the line number.

   See README.md → "Customization Guide" for full, step-by-step instructions.
   ========================================================================== */

window.SITE_CONFIG = {

  /* ------------------------------------------------------------------------
     1. GENERAL SITE SETTINGS
     ------------------------------------------------------------------------ */
  site: {
    // Shown in the browser tab and in search results.
    title: "Scarlette Brohansen — Official Site",
    // Short description for search engines & link previews (max ~160 chars).
    description:
      "The official home of Scarlette Brohansen. Free previews, verified links to every official platform, socials and business contact. 18+ only.",
    // Your final public address WITH a trailing slash. Used for canonical URL
    // & social sharing. Examples:
    //   "https://yourname.github.io/"
    //   "https://yourname.github.io/repository-name/"
    //   "https://www.yourdomain.com/"
    url: "https://mrjohndowe.com/question/_site/",
    language: "en",
    // Image used when your link is shared on social media (1200×630 recommended).
    shareImage: "assets/images/social/og-image.jpg",
  },

  /* ------------------------------------------------------------------------
     2. CREATOR PROFILE
     ------------------------------------------------------------------------ */
  creator: {
    // Your public display name (never use your legal name unless you want to).
    displayName: "Scarlette Brohansen",
    // Optional @handle shown under your name. Leave "" to hide.
    handle: "@scarlettebrohansen",
    // One-line tagline displayed in the hero.
    tagline: "Old-world glamour, modern confidence.",
    // Small badge above your name. Leave "" to hide.
    badge: "Verified official site",
    // Short intro shown in the hero (1–2 sentences).
    shortBio:
      "Editorial model and independent creator with a love for cinematic light, red velvet and doing things my own way. This is the only official home for every one of my verified pages.",
    // Square avatar used in the hero (at least 400×400 px).
    avatar: "assets/images/profile/avatar.png",
    avatarAlt: "Portrait of Scarlette Brohansen in a black satin dress against a deep red backdrop",
    // Tall portrait used in the About section (around 720×1080 px).
    portrait: "assets/images/promotional/avatar.png",
    portraitAlt: "Scarlette Brohansen smiling in a black satin high-neck dress, warm rim lighting",
    // Hero background image. Set to "" for a plain gradient background.
    heroBackground: "assets/images/backgrounds/hero.jpg",
    // OPTIONAL hero background video (muted, looping). Example:
    //   "assets/videos/previews/hero-loop.mp4"
    // Leave "" to use the image above. Keep videos small (under ~5 MB).
    heroVideo: "",
    // General region only — never publish an exact address.
    location: "Somewhere in Europe",
    // Small status line shown in the hero. Leave "" to hide.
    status: "New content every week",

    // Quick facts shown as a stats strip in the hero. Remove lines to hide.
    highlights: [
      { value: "5+", label: "Years creating" },
      { value: "1.2k", label: "Photos & sets" },
      { value: "Weekly", label: "New releases" },
    ],
  },

  /* ------------------------------------------------------------------------
     3. ABOUT SECTION
     ------------------------------------------------------------------------ */
  about: {
    eyebrow: "About me",
    heading: "A little more about the woman behind the lens",
    // Each item is one paragraph.
    paragraphs: [
      "Hi, I'm Scarlette. I started in editorial and lingerie modelling, then fell for the freedom of creating my own concepts — my styling, my lighting, my rules.",
      "My work lives between old-Hollywood glamour and modern confidence: cinematic photo sets, playful behind-the-scenes moments and plenty of personality.",
      "I read every message I can and love hearing what you'd like to see next. Thank you for supporting independent creators.",
    ],
    // Short words that describe your brand/personality.
    personality: ["Glamorous", "Playful", "Confident", "Cinematic", "Warm"],
    // Interests & content themes (shown as tags).
    interests: ["Editorial fashion", "Lingerie & styling", "Vintage cinema", "Travel", "Fitness", "Red-carpet beauty", "Coffee"],
    // Optional personal note shown as a quote. Leave "" to hide.
    quote: "Glamour is a mood you carry, not a dress you wear.",
  },

  /* ------------------------------------------------------------------------
     4. CONTENT CATEGORIES
     Available icons: sparkles, camera, film, image, crown, star, heart, gem,
     flame, gift, clapperboard, calendar, users, zap, lock, eye-off, clock,
     message-circle, badge-check.
     ------------------------------------------------------------------------ */
  categories: {
    eyebrow: "What I create",
    heading: "Content categories",
    intro: "A first look at the worlds I build across my official platforms.",
    items: [
      { icon: "sparkles",     title: "Exclusive Content",  description: "Member-only sets, stories and concepts built from first sketch to final frame.", tag: "Members" },
      { icon: "clapperboard", title: "Behind the Scenes",  description: "Hair, make-up, bloopers and the quiet chaos behind every shoot.",            tag: "Free & Members" },
      { icon: "camera",       title: "Photo Collections",  description: "High-resolution editorial sets with cinematic colour and old-world glamour.",  tag: "Members" },
      { icon: "film",         title: "Video Collections",  description: "Short films, slow reveals and mood pieces shot in 4K.",                      tag: "Members" },
      { icon: "heart",        title: "Lifestyle",          description: "Travel diaries, workouts, outfits and the occasional coffee detour.",        tag: "Free" },
      { icon: "crown",        title: "Premium Membership", description: "Priority messages, monthly bundles and first access to new releases.", tag: "Premium" },
      { icon: "gift",         title: "Special Releases",   description: "Seasonal concepts, holiday specials and limited anniversary drops.",       tag: "Limited" },
    ],
  },

  /* ------------------------------------------------------------------------
     5. PREVIEW GALLERY
     ONLY add free, promotional, publicly-shareable media here. Everything in
     the assets folder is PUBLIC on the internet. Never upload paid or
     subscriber-only files to this website.

     Each item:
       type:     "image" or "video"
       src:      full-size file (opens in the lightbox)
       thumb:    smaller thumbnail (optional, falls back to src) ~520px wide
       poster:   (videos only) image shown before the video plays
       alt:      description of the image for screen readers & SEO (required)
       caption:  text shown in the lightbox
       category: used by the filter buttons (any word you like)
       width/height: original pixel size (prevents layout jumping)
     ------------------------------------------------------------------------ */
  gallery: {
    eyebrow: "Free previews",
    heading: "Preview gallery",
    intro: "A handful of free, promotional shots. The full collections live on my official platforms.",
    // Banner that clearly separates free previews from paid content.
    notice:
      "Everything on this page is a free promotional preview and is safe to share. Full-length and members-only content is available exclusively on the platforms below.",
    showFilters: true,
    allFilterLabel: "All",
    // Label shown on each tile to mark it as free promotional media.
    previewBadge: "Free preview",
    items: [
      { type: "image", src: "assets/images/gallery/studio-blazer.jpg",     thumb: "assets/images/gallery/thumbs/studio-blazer.jpg",     width: 608,  height: 1080, category: "Photoshoots",  alt: "Woman in an oversized cream blazer and gold jewellery seated on a velvet chair", caption: "Cream & gold — editorial studio set" },
      { type: "image", src: "assets/images/gallery/behind-the-scenes.jpg", thumb: "assets/images/gallery/thumbs/behind-the-scenes.jpg", width: 1080, height: 720,  category: "Behind the Scenes", alt: "Photo studio with camera, softbox lights and a make-up table with mirror lights", caption: "Getting ready — a peek behind the camera" },
      { type: "image", src: "assets/images/gallery/city-golden-hour.jpg",  thumb: "assets/images/gallery/thumbs/city-golden-hour.jpg",  width: 608,  height: 1080, category: "Lifestyle",   alt: "Woman in a black turtleneck and sunglasses holding coffee on a city street at golden hour", caption: "Golden hour coffee run" },
      { type: "image", src: "assets/images/gallery/neon-silhouette.jpg",   thumb: "assets/images/gallery/thumbs/neon-silhouette.jpg",   width: 720,  height: 1080, category: "Photoshoots",  alt: "Silhouette of a woman in a long evening gown in front of a window with neon city lights", caption: "Neon nights — silhouette series" },
      { type: "image", src: "assets/images/gallery/beach-sunset.jpg",      thumb: "assets/images/gallery/thumbs/beach-sunset.jpg",      width: 608,  height: 1080, category: "Lifestyle",   alt: "Woman in a white linen sundress and straw hat walking along a beach at sunset", caption: "Travel diary — sunset walk" },
      { type: "image", src: "assets/images/gallery/velvet-glamour.jpg",    thumb: "assets/images/gallery/thumbs/velvet-glamour.jpg",    width: 608,  height: 1080, category: "Photoshoots",  alt: "Woman in a sparkling burgundy sequin dress posing against a dark velvet curtain", caption: "Velvet glamour — vintage Hollywood set" },

      // VIDEO EXAMPLE — copy your .mp4 into assets/videos/previews/ then
      // remove the two slashes at the start of the next line:
      // { type: "video", src: "assets/videos/previews/teaser.mp4", poster: "assets/images/gallery/thumbs/velvet-glamour.jpg", width: 1080, height: 1920, category: "Videos", alt: "Short teaser clip from the velvet glamour shoot", caption: "Teaser — velvet glamour" },
    ],
    // A non-media card at the end of the grid pointing to paid platforms.
    membersCard: {
      enabled: true,
      title: "Full sets are members-only",
      text: "Hundreds more photos and videos are waiting on my official subscription pages.",
      buttonLabel: "See official platforms",
      buttonLink: "#platforms",
    },
  },

  /* ------------------------------------------------------------------------
     6. SUBSCRIPTION & MEMBERSHIP PLATFORMS
     • enabled: false  → hides the card (keep it for later)
     • featured: true  → highlights the card & uses it for the hero button
     • icon: one of onlyfans, patreon, fansly, manyvids, loyalfans, kofi,
       buymeacoffee, linktree, twitch, discord, telegram, link — or any other
       word (a monogram badge will be shown automatically).
     ------------------------------------------------------------------------ */
  platforms: {
    eyebrow: "Official platforms",
    heading: "Subscribe & support",
    intro: "These are my only official pages. Each link opens the platform's own website in a new tab — subscriptions, payments and age checks are handled there.",
    items: [
      {
        enabled: true, featured: true,
        name: "OnlyFans", icon: "onlyfans",
        url: "https://onlyfans.com/scarlettebrohansen",
        description: "My main page — full photo sets, new videos and direct messages.",
        price: "$9.99", period: "/ month",
        priceNote: "Bundle discounts available",
        perks: ["Full-length sets & videos", "Direct messages", "Weekly releases"],
        buttonLabel: "Subscribe on OnlyFans",
      },
      {
        enabled: true, featured: false,
        name: "Fansly", icon: "fansly",
        url: "https://fansly.com/scarlettebrohansen",
        description: "Tiered memberships with a free follow tier for updates.",
        price: "Free", period: "follow",
        priceNote: "Paid tiers from $7.99",
        perks: ["Free tier available", "Tiered perks", "Early access"],
        buttonLabel: "Follow on Fansly",
      },
      {
        enabled: true, featured: false,
        name: "Patreon", icon: "patreon",
        url: "https://www.patreon.com/scarlettebrohansen",
        description: "Safe-for-work behind-the-scenes, styling notes and polls.",
        price: "$5", period: "/ month",
        priceNote: "SFW content only",
        perks: ["BTS photo diaries", "Monthly polls", "Styling notes"],
        buttonLabel: "Join on Patreon",
      },
      {
        enabled: true, featured: false,
        name: "ManyVids", icon: "manyvids",
        url: "https://www.manyvids.com/Profile/your-id/scarlettebrohansen/",
        description: "Individual clips to purchase — no subscription needed.",
        price: "Pay", period: "per clip",
        priceNote: "",
        perks: ["Buy once, keep forever", "Custom requests"],
        buttonLabel: "Browse ManyVids",
      },
      {
        enabled: false, featured: false,
        name: "LoyalFans", icon: "loyalfans",
        url: "https://www.loyalfans.com/scarlettebrohansen",
        description: "Alternative subscription page. (Disabled — set enabled: true to show.)",
        price: "$8.99", period: "/ month",
        priceNote: "",
        perks: ["Photo sets", "Videos"],
        buttonLabel: "Subscribe on LoyalFans",
      },
      {
        enabled: false, featured: false,
        name: "Other platform", icon: "link",
        url: "https://example.com/",
        description: "Use this template for any other platform you use.",
        price: "", period: "",
        priceNote: "",
        perks: [],
        buttonLabel: "Visit",
      },
    ],
  },

  /* ------------------------------------------------------------------------
     7. SOCIAL MEDIA
     network: instagram, x, reddit, tiktok, youtube, telegram, threads,
              bluesky, discord, snapchat, twitch, linktree — or "link".
     Set enabled: false to hide a network you don't use.
     ------------------------------------------------------------------------ */
  socials: {
    eyebrow: "Follow along",
    heading: "Social media",
    intro: "Daily updates, polls and safe-for-work moments.",
    items: [
      { enabled: true,  network: "instagram", label: "Instagram", handle: "@scarlettebrohansen",  url: "https://www.instagram.com/scarlettebrohansen/" },
      { enabled: true,  network: "x",         label: "X",         handle: "@scarlettebrohansen",  url: "https://x.com/scarlettebrohansen" },
      { enabled: true,  network: "reddit",    label: "Reddit",    handle: "u/scarlettebrohansen", url: "https://www.reddit.com/user/scarlettebrohansen/" },
      { enabled: true,  network: "tiktok",    label: "TikTok",    handle: "@scarlettebrohansen",  url: "https://www.tiktok.com/@scarlettebrohansen" },
      { enabled: true,  network: "youtube",   label: "YouTube",   handle: "Scarlette Brohansen",  url: "https://www.youtube.com/@scarlettebrohansen" },
      { enabled: true,  network: "telegram",  label: "Telegram",  handle: "Announcements",  url: "https://t.me/scarlettebrohansen" },
      { enabled: false, network: "bluesky",   label: "Bluesky",   handle: "@scarlettebrohansen",  url: "https://bsky.app/profile/scarlettebrohansen" },
      { enabled: false, network: "link",      label: "Other",     handle: "",               url: "https://example.com/" },
    ],
  },

  /* ------------------------------------------------------------------------
     8. CONTACT
     GitHub Pages cannot process forms, so contact works via email links.
     Optionally paste a third-party form link (Google Forms, Tally, Formspree
     hosted page, etc.) into formUrl.
     ------------------------------------------------------------------------ */
  contact: {
    eyebrow: "Business",
    heading: "Contact & collaborations",
    intro: "For brand deals, collaborations, shoots and press. Fan messages are best sent on my platforms.",
    email: "business@example.com",
    collabEmail: "collabs@example.com",
    collabNote: "Photographers, brands and fellow creators — please include dates, concept and rates.",
    management: {
      name: "Jordan Hale",
      company: "Velvet Talent Management",
      email: "management@example.com",
    },
    // Optional external form page. Leave "" to hide the button.
    formUrl: "",
    formLabel: "Open booking form",
    responseTime: "I usually reply within 2–3 business days.",
  },

  /* ------------------------------------------------------------------------
     9. THEME & COLOURS
     Use any CSS colour (hex like "#e3a587" is easiest).
     ------------------------------------------------------------------------ */
  theme: {
    // "dark" (default) or "light". Visitors can switch if allowToggle is true.
    defaultMode: "dark",
    allowToggle: true,
    // Main accent (buttons, highlights). Rose-gold by default.
    accent: "#e3a587",
    // Secondary accent used in gradients. Wine-rose by default.
    accent2: "#c2456b",
  },

  /* ------------------------------------------------------------------------
     10. AGE GATE
     IMPORTANT: this is a simple self-declaration notice, NOT legally compliant
     age verification. Some countries/states require formal age verification
     for adult content — the platforms you link to handle that themselves.
     ------------------------------------------------------------------------ */
  ageGate: {
    enabled: true,
    minimumAge: 18,
    title: "Adults only (18+)",
    message:
      "This website is intended for adults aged 18 and over. It contains references and links to adult content platforms. By entering you confirm that you are at least 18 years old (or the age of majority where you live) and that viewing such material is legal in your location.",
    enterLabel: "I am 18 or older — Enter",
    exitLabel: "Exit",
    // Where the Exit button sends visitors.
    exitUrl: "https://www.google.com/",
    // "local" = remember for `rememberDays` days; "session" = until tab closes.
    storage: "local",
    rememberDays: 30,
    disclaimer: "This is a self-declaration notice, not a legal age-verification system.",
  },

  /* ------------------------------------------------------------------------
     11. FOOTER
     ------------------------------------------------------------------------ */
  footer: {
    // "auto" uses the current year; or write a fixed one like "2024–2026".
    copyrightYear: "auto",
    copyrightName: "Scarlette Brohansen",
    tagline: "Official website. All models depicted are 18+.",
    disclaimer:
      "This website contains links to adult content intended for adults only. All persons depicted were 18 years of age or older at the time of creation. No explicit material is hosted on this website; all paid content is delivered by third-party platforms under their own terms.",
    ageNotice: "18+ only. If you are under 18, or adult content is illegal where you live, please leave now.",
  },

  /* ------------------------------------------------------------------------
     12. LEGAL TEXT (shown in pop-up windows from the footer)
     Placeholder text — review and adapt to your situation. Not legal advice.
     ------------------------------------------------------------------------ */
  legal: {
    privacy: {
      title: "Privacy notice",
      updated: "Last updated: January 2026",
      sections: [
        { heading: "What this website stores", text: "This website does not use accounts, analytics, advertising trackers or cookies. It stores two small preferences in your own browser using localStorage / sessionStorage: (1) that you confirmed you are 18 or older (key: \"acl-age-verified\"), and (2) your light/dark theme choice (key: \"acl-theme\"). This information never leaves your device." },
        { heading: "How to remove it", text: "Use the \"Reset age notice\" link in the footer, or clear this site's data in your browser settings. Both preferences will be deleted." },
        { heading: "Hosting", text: "This site is hosted on GitHub Pages. GitHub may process technical data such as your IP address in server logs for security purposes. See the GitHub Privacy Statement for details." },
        { heading: "External links", text: "Links to subscription platforms and social networks take you to third-party websites with their own privacy policies, cookies and age-verification processes. We are not responsible for their practices." },
        { heading: "Contact", text: "Questions about privacy? Email the business address listed in the Contact section." },
      ],
    },
    terms: {
      title: "Terms & conditions",
      updated: "Last updated: January 2026",
      sections: [
        { heading: "Adults only", text: "This website is intended solely for adults aged 18 or over (or the age of majority in your jurisdiction). Do not use this website if you are under that age or if viewing adult-oriented material is illegal where you are." },
        { heading: "Content", text: "Images on this website are free promotional previews. All persons depicted were 18 or older at the time of creation. Paid content is sold and delivered exclusively by third-party platforms under their own terms of service." },
        { heading: "Copyright", text: "All images, videos and text are the property of the creator. Do not copy, redistribute, re-upload or sell any material without written permission. Leaked or redistributed content will be reported under the DMCA and similar laws." },
        { heading: "Impersonation", text: "Only the links on this page are official. Any other account claiming to be the creator is not affiliated." },
        { heading: "No warranty", text: "The website is provided \"as is\". Platform prices and availability may change at any time — the platform's own page is always authoritative." },
      ],
    },
  },
};
