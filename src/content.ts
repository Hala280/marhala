/**
 * All site copy lives here.
 *
 * Anything wrapped in TODO comments is a placeholder that needs your real
 * details before launch. Everything else is written and ready.
 */

export const site = {
  language: 'en',
  siteTitle: 'Marhala — Built for what’s next',
  siteDescription:
    'Marhala is a two-developer software studio building full-stack websites and web apps that carry brands into their next stage of growth.',
};

export const nav = {
  brandName: 'MARHALA',
  links: [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Studio', href: '#studio' },
    { label: 'Contact', href: '#contact' },
  ],
};

export const hero = {
  titleLines: ['Built for', 'what’s next'],
  subtitle: 'Full-stack development studio',
  ctaLabel: 'Start a project',
  ctaHref: '#contact',
};

/** The name's meaning — shown small, under the studio section. */
export const brandNote = {
  script: 'مرحلة',
  transliteration: 'Marhala',
  meaning:
    'Arabic for stage — a phase, a milestone, the next leg of a journey. Every brand is at one. We build the thing that gets you to the next.',
};

export const manifesto = {
  headingText: 'Anyone can ship a website. Fewer can ship the right one.',
  bodyText:
    'Most projects fail long before the first line of code — in a brief nobody questioned, a feature list nobody pruned, a design signed off because it looked good rather than because it worked. So we start by asking what this thing is actually for, and we keep asking until the answer is specific enough to build against. What survives that conversation gets built properly: typed end to end, fast on a mid-range phone on a bad connection, accessible by default, and documented well enough that you are never held hostage by the people who wrote it. You are talking to the two developers who will do the work. Nothing gets lost on the way from the brief to the build, because there is no one in between.',
  videoPath: '/videos/manifesto.mp4',
  // TODO: replace manifesto.mp4 with your own footage, or set videoPath to ''
  // to hide the video and run the section as text only.
};

export type WorkSection = { heading: string; body: string };

export type WorkItem = {
  slug: string;
  title: string;
  /**
   * Preview screenshot shown in the hover card. Generate these from `url`
   * with `npm run shots` rather than capturing them by hand — it keeps every
   * preview the same size and keeps them current when a site changes.
   */
  image: string;
  year: string;
  /** Short stack or client line shown on the row, e.g. 'Angular · Node'. */
  tag: string;
  /**
   * The live site. Shown in the hover card's address bar, used as the
   * screenshot source, and used as the 'View live' link on the case study.
   */
  url: string;
  /**
   * One sentence, shown under the preview on hover. Keep it to ~110
   * characters — it is a hook that makes someone click, not a summary.
   */
  blurb: string;
  eyebrow: string;
  intro: string;
  repoHref?: string;
  sections: WorkSection[];
};

/** Strips protocol and trailing slash so the address bar reads cleanly. */
export function displayUrl(url: string) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export const work = {
  sectionLabel: 'Selected Work',
  countLabel: '4 Projects',
  detailBackText: 'Back to Work',
  items: [
    {
      slug: 'newhome',
      title: 'newhome',
      image: '/images/newhome.jpg',
      year: '2026',
      // TODO: confirm the stack — this is inferred, not verified.
      tag: 'React · Node',
      url: 'http://newhome.eg/',
      blurb:
        'Egypt’s property partner from first search to final cushion — real estate, finishing and furniture in one place.',
      eyebrow: 'Integrated Property Services — 2026',
      intro:
        'newhome sells three businesses as one promise: find the property, finish it, furnish it. The site had to make that single promise legible before a visitor decided which of the three they came for.',
      repoHref: '',
      sections: [
        {
          heading: 'The Problem',
          body:
            'Most property sites end at the handover, and most visitors arrive mid-journey — some still searching, some holding keys to a bare shell, some furnishing a finished flat. Three audiences, three vocabularies, one site. Split them into three separate services and the integrated offer disappears; merge them carelessly and every visitor has to wade through two thirds of a site that is not for them.',
        },
        {
          heading: 'What We Built',
          body:
            'We led with the sequence rather than the service list — Buy, Finish, Furnish — so the offer explains itself in three words and each visitor can enter at their own stage. Underneath that sit property search, a portfolio of completed finishing work across Modern, Classic and New Classic, and the bespoke furniture line, each able to stand alone for someone who only wants that one thing. The site runs in English and Arabic, and hands off to WhatsApp and phone where the real conversations happen.',
        },
        {
          heading: 'The Result',
          // TODO: replace with a real outcome — enquiry volume, WhatsApp
          // conversions, time on site, anything you actually measured. Do not
          // invent a number here; a plain qualitative result is fine.
          body:
            'What changed after launch. Enquiries, WhatsApp conversations started, properties matched — whatever you can honestly report.',
        },
      ],
    },
    {
      slug: 'balanced',
      title: 'Balanced',
      image: '/images/balanced.jpg',
      year: '2026',
      // TODO: confirm the stack.
      tag: 'Next.js · Vercel',
      url: 'https://balanced-five.vercel.app',
      blurb:
        'An Egyptian basics label cut on one block in Cairo, so every piece a customer owns layers with every other.',
      eyebrow: 'Fashion E-Commerce — 2026',
      intro:
        'Balanced makes minimalist basics in Maadi and sells them on a single argument: cut everything on one block and it all works together. The storefront had to carry that argument, because it is the only reason to buy a fourth plain tank.',
      repoHref: '',
      sections: [
        {
          heading: 'The Problem',
          body:
            'Basics are the hardest thing to sell online. The product photographs almost identically to everyone else’s, the price sits against fast fashion, and the quality that justifies the difference is invisible in a grid of thumbnails. A conventional storefront would have shown four hundred near-identical rectangles and left the visitor to guess why these ones cost more.',
        },
        {
          heading: 'What We Built',
          body:
            'We made the manufacturing the merchandising. "Basics that hold their line" runs at the top, the one-block story sits where a generic About page would, and the production detail — Maadi, twenty-two people, forty pieces properly rather than four hundred badly — is treated as product information rather than brand fluff. The catalogue is small on purpose and structured so pieces read as a system: women’s tops, jeans and dresses, men’s tops, each shown as something that layers with the rest. Delivery thresholds, the 14-day exchange window and sizing all sit close to the buy decision instead of buried in a footer.',
        },
        {
          heading: 'The Result',
          // TODO: real numbers if you have them — conversion, AOV, returns rate.
          body:
            'What changed after launch. Conversion, average order value, exchange rate — whatever you can honestly report.',
        },
      ],
    },
    {
      slug: 'omar-hassan',
      title: 'Omar Hassan',
      image: '/images/omar-hassan.jpg',
      year: '2026',
      // TODO: confirm the stack.
      tag: 'Next.js · Vercel',
      url: 'https://omar-hassan-omega.vercel.app',
      blurb:
        'A test-prep coach’s whole practice online — SAT, ACT and EST English, with booking built into the page.',
      eyebrow: 'Personal Brand & Booking — 2026',
      intro:
        'Fifteen years of coaching, three exams, two Cairo locations and an online option — all of it previously living in WhatsApp threads and word of mouth. The site had to turn a reputation into something a parent could evaluate in ninety seconds.',
      repoHref: '',
      sections: [
        {
          heading: 'The Problem',
          body:
            'Tutoring is bought on trust, usually by a parent who has never met the tutor and is comparing three names from a friend. Experience alone does not travel — fifteen years reads as a number until someone shows what it buys you. And the three exams look to an outsider like three separate services, which makes the offer seem scattered rather than deep.',
        },
        {
          heading: 'What We Built',
          body:
            'The headline does the selling: "The English score that gets you in." Underneath it, we made the case that SAT, ACT and EST are one skill in three formats — which turns an apparently scattered offer into a single specialism and lets a student move between exams without starting over. Testimonials sit close to the claims they support rather than being quarantined in a reviews page, delivery options make the Maadi, Fifth Settlement and online paths obvious, and every section ends within reach of the contact form or a WhatsApp handoff, because that is how bookings actually happen here.',
        },
        {
          heading: 'The Result',
          // TODO: real outcome — enquiries per month, booked sessions, anything measured.
          body:
            'What changed after launch. Enquiries, booked sessions, students who found him through the site — whatever you can honestly report.',
        },
      ],
    },
    {
      slug: 'github-profile-explorer',
      title: 'GitHub Explorer',
      image: '/images/github-profile-explorer.jpg',
      year: '2026',
      tag: 'Next.js · GitHub API',
      url: 'https://github-profile-explorer-seven.vercel.app/',
      blurb:
        'Search any GitHub profile, put two side by side, and ask questions about what they have actually shipped.',
      eyebrow: 'Developer Tool — 2026',
      intro:
        'A tool for reading a GitHub account faster than scrolling it: search a profile, compare two accounts directly, and ask questions about the repositories in plain language.',
      repoHref: '',
      sections: [
        {
          heading: 'The Problem',
          body:
            'A GitHub profile is a wall of repositories sorted by whatever the API felt like. Working out what someone actually builds, how consistently, and how two candidates or collaborators differ means opening a dozen tabs and holding the comparison in your head. The data is all public and all there — it is the reading of it that is slow.',
        },
        {
          heading: 'What We Built',
          body:
            'Search is the entire entry point, with comparison one click away rather than hidden behind navigation. Two profiles render side by side against the same measures so differences are structural rather than something you squint for. A chat layer sits over the fetched repository data so a question like "what does this person mostly write" gets answered from the actual repositories instead of from a guess. The interesting engineering is underneath: GitHub rate-limits aggressively, so responses are cached and requests batched to keep the app usable rather than intermittently broken.',
        },
        {
          heading: 'The Result',
          // TODO: this one is a tool rather than client work — the honest
          // framing is what it demonstrates technically, not business outcomes.
          body:
            'What this one demonstrates: third-party API integration under real rate limits, comparison UI, and an LLM layer grounded in fetched data rather than freeform generation.',
        },
      ],
    },
  ] as WorkItem[],
};

export const services = {
  sectionLabel: 'Services',
  heading: 'What we take on',
  items: [
    {
      number: '01',
      title: 'Brand Websites',
      body:
        'Marketing sites for brands that need to look credible and load fast. Built from your identity rather than a template, tuned for search, and handed over with a CMS you can actually edit without calling us.',
    },
    {
      number: '02',
      title: 'Full-Stack Web Apps',
      body:
        'Dashboards, portals, booking systems, internal tools. Typed end to end, tested where it counts, with an architecture chosen for the size you are rather than the size a blog post assumed you were.',
    },
    {
      number: '03',
      title: 'E-Commerce',
      body:
        'Storefronts built around checkout completion, not feature count. Payments, inventory and fulfilment wired to the tools you already run your business on.',
    },
    {
      number: '04',
      title: 'Rescue & Maintenance',
      body:
        'Inherited a codebase nobody will touch, or a site that has quietly stopped working? We audit it, tell you plainly what is worth keeping, and either fix it or replace it — whichever we would choose if it were ours.',
    },
  ],
  stackLabel: 'Working in',
  // TODO: trim this to what you two actually use day to day. A short honest
  // list reads far better than an exhaustive one.
  stack: [
    'TypeScript',
    'React',
    'Next.js',
    'Angular',
    'Node',
    'Express',
    'PostgreSQL',
    'MongoDB',
    'Tailwind',
    'Docker',
    'AWS',
  ],
};

export const studio = {
  sectionLabel: 'The Studio',
  heading: 'Two developers. No layers in between.',
  body:
    'Marhala is deliberately small. There is no account manager translating your brief into a ticket, no junior quietly assigned to your project, and no capacity problem disguised as a process. You brief the people who build, and you keep them for the life of the project. Between us we cover the whole thing — the interface a customer touches, and the systems and security underneath it.',
  people: [
    {
      name: 'Hala Ayman Tawfik',
      role: 'Full-Stack Developer',
      // Written from her public work: TypeScript, C#/.NET, Python, SQL,
      // containerised APIs. TODO: adjust if it undersells anything.
      bio:
        'Builds the application layer end to end — TypeScript on the front, .NET and Node behind it, SQL underneath. Comfortable in the unglamorous parts: containerised deployments, report pipelines, and the data modelling that decides whether a product still works at ten times the size.',
      links: [
        { label: 'GitHub', href: 'https://github.com/Hala280' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hala-ayman-965436299/' },
      ],
    },
    {
      name: 'Omar Tamer Ayoub',
      role: 'Systems & Security',
      // Written from his public work: embedded systems, networking,
      // cryptography, signal processing, plus web. TODO: adjust if he'd
      // rather be presented as a generalist full-stack developer.
      bio:
        'Works a layer below the browser — networking, embedded systems, cryptography and security. The reason a Marhala build is not just a site that looks right: someone here reads the infrastructure, the auth and the traffic with the same attention the interface gets.',
      links: [
        { label: 'GitHub', href: 'https://github.com/EngOayoubFo22' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/omar-ayoub-a38720283/' },
      ],
    },
  ],
};

export const contact = {
  sectionLabel: 'Contact',
  heading: 'Tell us what stage you’re at.',
  body:
    'A short description of the project is enough to start. We reply to every enquiry within two working days, and the first conversation costs nothing.',

  email: 'marhala2026@gmail.com',

  /**
   * ── Making the form actually send ────────────────────────────────────────
   * This site is static, so it has no server of its own to email from. The
   * form posts to Web3Forms, which relays the submission to `email` above.
   *
   *   1. Go to https://web3forms.com
   *   2. Enter marhala2026@gmail.com — they email you an access key, free,
   *      no account needed. 250 submissions a month on the free tier.
   *   3. Paste the key below and redeploy.
   *
   * Until a key is set the form still works: it falls back to opening the
   * visitor's mail client with everything they typed already filled in. That
   * costs you conversions, so treat the key as a launch blocker, not a nice
   * to have — half of people will not complete a mailto handoff.
   */
  accessKey: '',
  formEndpoint: 'https://api.web3forms.com/submit',

  form: {
    nameLabel: 'Your name',
    namePlaceholder: 'Hala Ayman',
    emailLabel: 'Email',
    emailPlaceholder: 'you@company.com',
    messageLabel: 'What are you building?',
    messagePlaceholder:
      'A sentence or two about the project, roughly when you need it, and anything already decided.',
    submitLabel: 'Send enquiry',
    sendingLabel: 'Sending…',
    successHeading: 'Message sent.',
    successBody: 'We’ll come back to you within two working days.',
    errorBody:
      'That didn’t send. Email us directly and it will reach the same inbox:',
    // Subject line on the email that lands in your inbox
    subject: 'New enquiry from marhala.com',
  },

  whatsapp: {
    label: 'WhatsApp',
    /**
     * International format, digits only — no +, no spaces, no leading zero.
     * Local 01001188448 becomes 20 (Egypt) + 1001188448. wa.me links fail
     * silently with the local form, so do not "fix" this back.
     */
    number: '201001188448',
    displayNumber: '0100 118 8448',
    prefill: 'Hi Marhala — I’d like to talk about a project.',
    /** Persistent button in the corner of every page. */
    floating: true,
  },
};

export const footer = {
  visitLabel: 'Based in',
  // TODO: confirm how you want to describe your location to clients.
  visitLines: ['Marhala Studio', 'Cairo, Egypt', 'Working with clients worldwide'],

  connectLabel: 'Connect',
  // Labelled by person because the studio has no shared accounts yet. When
  // you create a Marhala GitHub org or LinkedIn page, collapse these four
  // into two and move the personal links to the studio section only.
  connectLinks: [
    { label: 'Hala — GitHub', href: 'https://github.com/Hala280' },
    { label: 'Hala — LinkedIn', href: 'https://www.linkedin.com/in/hala-ayman-965436299/' },
    { label: 'Omar — GitHub', href: 'https://github.com/EngOayoubFo22' },
    { label: 'Omar — LinkedIn', href: 'https://www.linkedin.com/in/omar-ayoub-a38720283/' },
  ],

  brandName: 'MARHALA',
  rightsText: '2026 Marhala. All rights reserved.',
  coordinatesText: 'مرحلة — stage',
};
