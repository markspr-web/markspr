// -----------------------------------------------------------------------------
// Marks Media Communication — site content
// Source of facts: markspr.com (Home, About, Services, Public Relations, Events,
// Clients, Contact). Copy has been lightly rewritten for grammar and clarity
// while preserving the original meaning and facts. No new claims were added.
// -----------------------------------------------------------------------------

export const company = {
  name: 'Marks Media Communication',
  legalName: 'Marks Media Communication',
  shortName: 'Marks Media',
  tagline: 'Get the attention you deserve',
  taglineDisplay: ['Get the', 'attention', 'you deserve'],
  positioning:
    'A Public Relations and Advertising agency in Hyderabad, serving clients across South India and India, with more than 40 years of experience.',
  intro:
    'Marks Media Communication is a trademark Public Relations and Advertising agency in Hyderabad — one of the oldest in South India — serving clients across India, with a history spanning more than 40 years. We build reputation, identity and image for private and public institutions through research, precise planning and strategic communication.',
  social: [
    'https://www.youtube.com/c/MarksMediaCommunications',
    'https://www.instagram.com/marksmediacommunications',
    'https://www.linkedin.com/company/marks-media-communications/',
    'https://x.com/markspr456',
  ],
}

// Social profiles, in display order. `platform` maps to a Lucide icon in the UI.
export const socialLinks = [
  {
    platform: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/c/MarksMediaCommunications',
  },
  {
    platform: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/marksmediacommunications',
  },
  {
    platform: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/marks-media-communications/',
  },
  {
    platform: 'x',
    label: 'X',
    href: 'https://x.com/markspr456',
  },
]

export const contact = {
  person: 'S. Mirza',
  mobile: '9052618482',
  office: '040-66466778',
  fax: '040-66466779',
  email: 'sultan.pr@gmail.com',
  addressLines: [
    '1-C, Atlas, Opposite Rainbow Children’s Hospital',
    'Road No. 10, Banjara Hills',
    'Hyderabad, Telangana, India — 500034',
  ],
  addressShort: 'Road No. 10, Banjara Hills, Hyderabad',
}

export const about = {
  heading: ['We are', 'Marks Media', 'Communication'],
  stats: [
    { value: '40+', label: 'Years of experience' },
    { value: '1000+', label: 'Brands served in India' },
    { value: '1,00,000+', label: 'Influencers' },
    { value: '10,000+', label: 'Celebrities' },
    { value: '1000+', label: 'Media House Associated' },

  ],
  lead:
    'Marks Media Communication is a media house that specialises in Public Relations and Advertising, based at Banjara Hills, Road No. 10, Hyderabad.',
  paragraphs: [
    'The agency is one of the oldest PR practices in South India, with experience cumulating over 40 years. Our work spans corporate reputation, public relations, celebrity management, image management, concept promotions, advertising, branding and crisis management.',
    'We work through an extensive network that reaches beyond regional boundaries, serving a wide list of clients in India and internationally across the modern era of marketing and communication. Over 1000 brands in India have been served, alongside international clients.',
    'Our approach is built on effective PR — creating and planning promotional ideas across communication channels to improve how a client is perceived and to strengthen its relationship with its target audience.',
    'Our strategies and campaigns are designed to build, enhance and magnify branding, corporate identity, celebrity management and image building — for both private and public institutions — through comprehensive research, precise planning and expert scrutiny of market demands.',
  ],
  culture:
    'Our culture is built to bring out the best in every client brief — with integrity, passion and creativity, and a clear read of a competitive market. We are known for an original and inventive approach to strategy, and for a team that excels at changing the way people think and delivering breakthrough results.',
  objective:
    'Our objective is to emphasise excellence through the intrinsic transformation of client demand and market environment — to create a remarkable future by uncovering potential, critical insight and storytelling, through communication that is compelling, effective and engaging.',
}

// Detail services — these have their own SEO routes.
export const services = [
  {
    slug: 'media-relations',
    title: 'Media Relations',
    summary: 'The bridge between your message and the audience it is meant for.',
    seoDescription: 'Build stronger relationships between your message and its audience through media relations from Marks Media Communication in Hyderabad.',
    body: [
      'Information is power. In today’s world of technology and information, media plays a crucial role in defining opinions and perspectives.',
      'Marks Media Communication treats media relations as a pivotal part of reaching out and building relationships with the public. The firm’s long-standing rapport with the media has repeatedly proven valuable — it is the bridge that delivers a concise message to the right audience.',
    ],
  },
  {
    slug: 'press-release',
    title: 'Press Release',
    summary: 'Source copy that shapes the story before it is written.',
    seoDescription: 'Create clear press releases that shape stories and give media reliable source copy with Marks Media Communication in Hyderabad.',
    body: [
      'The press release is the most important document for establishing and shaping news stories and angles, and it serves as primary source copy for news outlets.',
      'Our professional team of writers studies the history, objectives and expectations of each client, uses the appropriate terminology, and sends a precise message after a detailed analysis of the target audience and the medium of communication.',
    ],
  },
  {
    slug: 'brand-management',
    title: 'Brand Management',
    summary: 'Turning a product into a brand the market recognises.',
    seoDescription: 'Build a recognisable brand through research-led positioning and campaigns from Marks Media Communication in Hyderabad.',
    body: [
      'A product becomes a brand only after it earns the essence of success.',
      'Marks Media Communication is known for tracing out and formulating effective, powerful strategies and campaigns that add up to efficient branding — delivering on the promise made to customers through the company name, its unique selling proposition, its logo and the qualities that reflect its standing in the market.',
    ],
  },
  {
    slug: 'corporate-pr',
    title: 'Corporate P.R',
    summary: 'Communication across every internal and external channel.',
    seoDescription: 'Strengthen corporate reputation through internal and external communication with Marks Media Communication in Hyderabad.',
    body: [
      'Corporate PR carries many platforms for communication, across two primary channels — internal and external — that disseminate information to different publics.',
      'At Marks Media Communication it is designed to enhance corporate image by exploring different scenarios and providing pragmatic solutions: corporate strategy, corporate planning, employee-driven performance and creative sales campaigns.',
      'A company with a powerful corporate image attracts investors, motivates employees and translates into revenue. Publishing and updating a company’s objectives, ethics and achievements provides transparency and lays the foundation for growth.',
    ],
  },
  {
    slug: 'product-launch',
    title: 'Product Launch',
    summary: 'Research-led launches built on the merits of the product.',
    seoDescription: 'Plan product launches around market research, product strengths and the right audience with Marks Media Communication in Hyderabad.',
    body: [
      'Companies launch products every day. Marks Media Communication is regarded as the brainwave behind a launch.',
      'Our teams gather information at scale, tracing out the merits and USP that showcase the superior nature of the product and its relationship to competitor products — market scenario, target audience, the favourable season, and the appropriate theme and idea for the launch.',
    ],
  },
  {
    slug: 'advertising',
    title: 'Advertising',
    summary: 'Print, electronic and outdoor — complete advertising solutions.',
    seoDescription: 'Reach audiences through print, electronic and outdoor advertising with Marks Media Communication in Hyderabad.',
    body: [
      'Advertising serves a critical purpose in business. It introduces products, creates awareness, carries corporate social responsibility initiatives and builds brand and product recall.',
      'Marks Media works across print media, electronic media and outdoor media, with experienced designers, copywriters and marketing professionals delivering complete advertising solutions.',
    ],
  },
  {
    slug: 'event-management',
    title: 'Event Management',
    summary: 'Planned, coordinated, monitored and evaluated to the last detail.',
    seoDescription: 'Plan and coordinate events, from venue to talent, with Marks Media Communication’s event team in Hyderabad.',
    body: [
      'Event management is a booming industry, and Marks Media Communication knows the tricks of the trade — an open-minded approach that makes each experience memorable.',
      'Through long-standing ties across many industries, we plan, coordinate, monitor and evaluate events, including risk management and adherence to ethical and legal guidelines. Attention to detail is what makes your drive for success our passion — from arranging the location to inviting the celebrity.',
    ],
  },
  {
    slug: 'celebrity-management',
    title: 'Celebrity Management',
    summary: 'A large roster of celebrities for launches, shows and brand roles.',
    seoDescription: 'Connect brands with celebrities for launches, events and ambassador roles through Marks Media Communication in Hyderabad.',
    body: [
      'Marks Media Communication works with a large roster of celebrities.',
      'Whether you need a celebrity for a product launch or a brand ambassador for your brand, we arrange talent for product launches, shows, inaugurations, events, collection launches and brand ambassador roles.',
    ],
  },
  {
    slug: 'influencer-marketing',
    title: 'Influencer Marketing',
    summary: 'Matching brands with the right voices to reach audiences where they already are.',
    seoDescription: 'Plan creator partnerships, content and campaign measurement with Marks Media Communication’s influencer marketing team in Hyderabad.',
    body: [
      'Audiences increasingly place their trust in people rather than in advertisements. Influencer marketing puts a brand in front of an engaged following through a voice that community already listens to.',
      'Marks Media Communication identifies creators whose audience, tone and values align with the brand, then plans and manages the collaboration from end to end — briefing, content direction, scheduling, disclosure and review — and tracks the response so each campaign informs the next.',
    ],
  },
]

// Shown on the Services page as a closing statement (no detail route on the
// original site).
export const anyEvent = {
  title: 'Any Event, Any Industry',
  summary:
    'Long-standing ties across many industries mean there are few briefs and few sectors Marks Media Communication has not planned and delivered.',
}

// Additional practice areas covered on the Public Relations page.
export const publicRelations = {
  heading: ['Public', 'Relations'],
  definition:
    'Public Relations is the practice of shaping and maintaining the image of a company, an organisation or an individual in the eyes of its publics — communicating with different sectors of the public to influence attitudes and opinions in the interest of a person, a product or an idea.',
  role:
    'PR is a major tool in the present market for building the right image of a client. Marks Media Communication creates the strategies, concepts and ideas that build that image.',
  method: {
    title: 'How we do it',
    steps: [
      'Create a plan with clear goals and objectives.',
      'Define the target audiences and the target messages.',
      'Align the media relations programme with your other marketing communications.',
      'Establish in advance how the success of the programme will be measured.',
    ],
  },
  practices: [
    {
      title: 'Media Relations',
      text: 'As the most experienced firm in the region, we treat media relations as one of the most important aspects of PR — maintaining positive relations with the media so that a client receives a positive response from its target group.',
    },
    {
      title: 'Media Monitoring Services',
      text: 'A clipping service scans thousands of newspapers, magazines and websites and monitors television talk shows and news programmes for mentions of your company or product. Supplying key words keeps you up to date on your industry and your competition, and the clippings let you judge whether your news is reaching its target audience and whether the PR plan is working.',
    },
    {
      title: 'Press Release',
      text: 'The most valuable releases help establish a client as a source — they are about developing trends in an industry and carry information the media would otherwise find hard to obtain. Our writers interact with the client first to understand how it wants to present itself, then build the release after thorough analysis.',
    },
    {
      title: 'Brand Management',
      text: 'Brand management begins with understanding what “brand” really means — defined by the leaders of a company and reaching all the way to the people who create the product and interface with customers. We manage the whole company through the brand, with concepts and strategies that make the brand read as “branded”.',
    },
    {
      title: 'Event Management',
      text: 'A specialised team handles every aspect of an event — from arranging the location to inviting the celebrity — with planning, coordination, monitoring and evaluation throughout.',
    },
    {
      title: 'Product Launch',
      text: 'Extensive research into the product, its competitors and the target audience produces a considered plan for a successful launch.',
    },
    {
      title: 'Corporate P.R',
      text: 'The basic aim of any organisation is to enhance its corporate image. We take an extensive view of the client and its overall corporate strategy, planning, management and performance — a strong corporate image is the base on which a company’s standing is built.',
    },
    {
      title: 'Celebrity Management',
      text: 'Marks Media Communication has a large number of celebrities associated with it — for product launches, shows, inaugurations, events, collection launches and brand ambassador roles.',
    },
    {
      title: 'Advertising',
      text: 'As an experienced advertising and PR firm we work across print, electronic and outdoor media, with designers, copywriters and marketing researchers providing complete advertising solutions.',
    },
    {
      title: 'Concept Promotions',
      text: 'We provide powerful, compelling solutions and a variety of concepts to help clients promote with ease. Once the strategy is in motion we activate the client’s publicity and generate sales.',
    },
    {
      title: 'Crisis Management',
      text: 'A crisis is not always bad — a difficult moment can be an opportunity to reach a large audience with your perspective. We analyse scenarios that could damage a business, its corporate image or product credibility, and devise a researched plan to prevent miscommunication and disinformation. When something does go wrong, we help clients counteract the situation with quick, effective, tested measures — from the media to their publics.',
    },
  ],
}

// Earlier events came from markspr.com/events (spellings of public figures
// corrected); newer entries are supplied by the client. Newest first. Dates are
// included when supplied. `tag` is the category shown on the card and drives the
// filter chips on /events. `related` links to a service slug.
export const events = [
  {
    slug: 'hilife-exhibition-wedding-festive-edit-curtain-raiser',
    title: 'HILIFE EXHIBITION THE WEDDING & FESTIVE EDIT Curtain Raiser',
    seoTitle: 'Hi Life Wedding & Festive Edit',
    seoDescription: 'Photography from the Hi Life Exhibition The Wedding & Festive Edit curtain raiser, featured in Marks Media Communication’s event archive.',
    seoKeywords: 'Hi Life Exhibition Wedding & Festive Edit, curtain raiser, event management, Marks Media Communication',
    tag: 'Event Management',
    related: 'event-management',
  },
  {
    slug: 'hi-life-jewels',
    title: 'Hi Life Jewels',
    seoTitle: 'Hi Life Jewels',
    seoDescription:
      'Hi Life Jewels exhibition in Hyderabad, featured in Marks Media Communication’s event archive. Explore event photography and the agency’s event management work.',
    seoKeywords:
      'Hi Life Jewels, Hi Life Jewels Hyderabad, jewellery exhibition Hyderabad, event management Hyderabad, Marks Media Communication',
    eventLocation: {
      name: 'Hyderabad',
      address: { addressLocality: 'Hyderabad', addressRegion: 'Telangana', addressCountry: 'IN' },
    },
    tag: 'Event Management',
    related: 'event-management',
  },
  {
    slug: 'navtha-silks',
    title: 'Navtha Silks',
    seoTitle: 'Navtha Silks Store Launch',
    seoDescription:
      'Navtha Silks store launch event featured in Marks Media Communication’s event portfolio. View event photography and learn about the agency’s store launch work.',
    seoKeywords:
      'Navtha Silks event, Navtha Silks store launch, store launch Hyderabad, textile store launch, event management, Marks Media Communication',
    tag: 'Store Launch',
    related: 'event-management',
  },
  {
    slug: 'asia-jewels-show-hyderabad-2026',
    title: 'Asia Jewels Show Hyderabad 2026',
    seoTitle: 'Asia Jewels Show Hyderabad 2026',
    seoDescription:
      'Asia Jewels Show Hyderabad 2026, featured in Marks Media Communication’s event portfolio. View event photography and learn about the agency’s event management work.',
    seoKeywords:
      'Asia Jewels Show Hyderabad 2026, Asia Jewels event Hyderabad, jewellery exhibition Hyderabad, event management Hyderabad, Marks Media Communication',
    tag: 'Event Management',
    related: 'event-management',
  },


  {
    slug: 'femina-miss-india-telangana-2027-launch',
    title: 'Femina Miss India Telangana 2027 launched at The Westin, Hyderabad',
    seoTitle: 'Femina Miss India Telangana 2027',
    seoDescription: 'Femina Miss India Telangana 2027 launch at The Westin, Hyderabad, featured in Marks Media Communication’s event archive.',
    tag: 'Event Management',
    related: 'event-management',
  },
  {
    slug: 'mg-hector-tomahawk-unveiling',
    title: 'MG Hector Tomahawk unveiled at Vibrant MG, Secunderabad',
    seoTitle: 'MG Hector Tomahawk unveiling',
    seoDescription: 'MG Hector Tomahawk unveiling at Vibrant MG, Secunderabad, featured in Marks Media Communication’s event archive.',
    tag: 'Product Launch',
    related: 'product-launch',
  },
  {
    slug: 'keychron-vishal-peripherals-launch',
    title: 'Keychron launched in Hyderabad at Vishal Peripherals',
    seoTitle: 'Keychron launch, Hyderabad',
    seoDescription: 'Keychron launch at Vishal Peripherals, Hyderabad, featured in Marks Media Communication’s event archive.',
    tag: 'Product Launch',
    related: 'product-launch',
  },
  {
    slug: 'actress-taapsee-launch',
    title: 'Actress Taapsee at a Launch',
    seoDescription: 'Actress Taapsee at a launch, featured in Marks Media Communication’s event archive. View event photography and coverage.',
    tag: 'Celebrity Launch',
    related: 'celebrity-management',
  },
  {
    slug: 'rana-daggubati-unveiling',
    title: 'Actor Rana Daggubati at an Unveiling',
    seoDescription: 'Actor Rana Daggubati at an unveiling, featured in Marks Media Communication’s event archive.',
    tag: 'Celebrity Event',
    related: 'celebrity-management',
  },
  {
    slug: 'pv-sindhu-vizag-steel-brand-ambassador',
    title: 'P.V. Sindhu announced as Brand Ambassador of RINL – Vizag Steel Plant',
    seoTitle: 'P.V. Sindhu for Vizag Steel',
    seoDescription: 'P.V. Sindhu’s Vizag Steel brand ambassador announcement, featured in Marks Media Communication’s event archive.',
    tag: 'Brand Ambassador',
    related: 'celebrity-management',
  },
  {
    slug: 'tcei-best-pr-award',
    title: 'Best PR Award to Marks Media Communication by TCEI',
    seoTitle: 'TCEI Best PR Award',
    seoDescription: 'Marks Media Communication’s PR award from TCEI, recorded in the agency’s event archive.',
    tag: 'Recognition',
    related: 'public-relations',
  },
]

// Client list supplied by Marks Media Communication. Order preserved as given.
// `slug` is the filename stem for an optional official logo dropped into
// src/assets/clients/ (e.g. bajaj.png). When no logo file exists the name is
// shown as text — see src/components/ClientGrid.jsx and
// src/assets/clients/README.md.
export const clients = [
  { name: 'HILIFE JEWELS', slug: 'hi-life-jewels' },
  { name: 'Hi Life Exhibition', slug: 'hi-life-exhibition' },
  { name: 'Hyderabad Institute of Excellence', slug: 'hyderabad-institute-of-excellence' },
  { name: 'Cocoatini', slug: 'cocoatini' },
  { name: 'Vega Jewellers', slug: 'vega-jewellers' },
  { name: 'Navtha Silks', slug: 'navtha-silks' },
  { name: 'Mebaz', slug: 'mebaz' },
  { name: 'Ratna Sagar Publications', slug: 'ratna-sagar-publications' },
  { name: 'Gulzar Textiles', slug: 'gulzar-textiles' },
  { name: 'Hi Life Brides', slug: 'hi-life-brides' },
  { name: 'DRS International School', slug: 'drs-international' },
  { name: 'Bajaj', slug: 'bajaj' },
  { name: 'Manepally', slug: 'manepally' },
  { name: 'Neeru’s', slug: 'neerus' },
  { name: 'MG', slug: 'mg' },
  { name: 'Nissan', slug: 'nissan' },
  { name: 'Vibrant', slug: 'vibrant' },
  { name: 'Nexus Mall', slug: 'nexus-mall' },
  { name: 'Cream Stone', slug: 'cream-stone' },
  { name: 'Karachi Bakery', slug: 'karachi-bakery' },
  { name: 'Guru Nanak', slug: 'guru-nanak' },
  { name: 'Asia Jewel Show', slug: 'asia-jewel-show' },
  { name: 'Narsingh', slug: 'narsingh' },
  { name: 'Vishal Peripherals', slug: 'vishal-peripherals' },
  { name: 'Femina Miss India', slug: 'femina-miss-india' },
  { name: 'Miss World', slug: 'm' },
  { name: 'Mandira', slug: 'mandira' },
  { name: 'Petfolk', slug: 'petfolk' },
  { name: 'gym', slug: 'gym' },
  { name: 'hijs', slug: 'hijs' },
]

// Media outlets that have covered / featured Marks Media Communication's work.
// `slug` is the filename stem for an optional official logo dropped into
// src/assets/media/ (e.g. times-of-india.svg). When no logo file exists the
// name is shown as text — see src/data/mediaLogos.js.
export const media = [
  { name: 'Deccan Chronicle', slug: 'deccan-chronicle' },
  { name: 'The Times of India', slug: 'times-of-india' },
  { name: 'The Hindu', slug: 'the-hindu' },
  { name: 'The Indian Express', slug: 'indian-express' },
  { name: 'Business Standard', slug: 'business-standard' },
  { name: 'The Hans India', slug: 'hans-india' },
  { name: 'Telangana Today', slug: 'telangana-today' },
  { name: 'Hindu BusinessLine', slug: 'hindu-businessline' },
  { name: 'Mid-Day', slug: 'mid-day' },
  { name: 'Dainik Bhaskar', slug: 'dainik-bhaskar' },
  { name: 'Rajasthan Patrika', slug: 'rajasthan-patrika' },
  { name: 'Sakshi', slug: 'sakshi' },
  { name: 'TV5 News', slug: 'tv5-news' },
  {name:'Velugu',slug:'velugu'},
  { name: 'Munsif Daily', slug: 'munsif-daily' },
  {name:'Siasat',slug:'siasat'},
  {name:'Eenadu',slug:'eenadu'},
  {name:'Andhra Prabha',slug:'andhraprabha'},
  {name:'Andhra Jyothi',slug:'andhrajythohi'},
  {name:'Hindi Milap',slug:'hindimilap'},
  {name:'Namaste Telanagana',slug:'namaste'},
  { name: 'Gujarat Today', slug: 'gujarat-today' },
  { name: 'Lokshahi', slug: 'lokshahi' },
]

export const network = {
  heading: ['A network that', 'reaches beyond', 'the region'],
  intro:
    'Marks Media Communication works from the Deccan region of India through a network that reaches beyond regional boundaries — media, industry and celebrity relationships built over four decades.',
  points: [
    {
      value: '40+',
      title: 'Years in practice',
      text: 'One of the oldest PR practices in South India, with experience cumulating over 40 years.',
    },
    {
      value: '1000+',
      title: 'Brands served in India',
      text: 'Over 1000 brands served in India, alongside international clients across the modern marketing era.',
    },
    {
      value: '100000++++',
      title: 'Advertising media',
      text: 'Working relationships across print media, electronic media and outdoor media (hoardings).',
    },
    {
      value: 'PR + Ads',
      title: 'A single media house',
      text: 'Public Relations and Advertising under one roof — corporate reputation, branding, events, celebrity and crisis management.',
    },
  ],
}

export const nav = [
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Public Relations', to: '/public-relations' },
  { label: 'Events', to: '/events' },
  { label: 'Network', to: '/network' },
  { label: 'Clients', to: '/clients' },
  { label: 'Contact', to: '/contact' },
]

export const siteUrl = 'https://markspr.com'

// -----------------------------------------------------------------------------
// SEO metadata — one unique entry per static route.
// -----------------------------------------------------------------------------
export const seo = {
  home: {
    title: 'PR Agency in Hyderabad | Marks Media Communication',
    description:
      'Marks Media Communication is a Hyderabad PR and advertising agency with 40+ years of experience, serving more than 1,000 brands across India.',
    keywords:
      'PR agency in Hyderabad, PR agency in South India, PR agency in India, public relations agency Hyderabad, best PR agency Hyderabad, PR firm Hyderabad, PR company Telangana, advertising agency Hyderabad, media relations, corporate PR, celebrity management',
  },
  about: {
    title: 'About Marks Media Communication | Hyderabad PR Agency',
    description:
      'Learn about Marks Media Communication, a Hyderabad PR agency with more than 40 years of experience in public relations, advertising and brand management.',
    keywords:
      'about Marks Media Communication, PR agency in Hyderabad, oldest PR agency in South India, PR agency in India, advertising agency Hyderabad, corporate reputation, image management',
  },
  services: {
    title: 'PR & Advertising Services in Hyderabad | Marks Media',
    description:
      'Explore PR and advertising services from Marks Media Communication in Hyderabad, from media relations and brand management to launches, events and influencer marketing.',
    keywords:
      'PR services Hyderabad, PR services India, advertising services Hyderabad, media relations, press release, brand management, corporate PR, product launch, event management, celebrity management, influencer marketing',
  },
  publicRelations: {
    title: 'Public Relations in Hyderabad | Marks Media Communication',
    description:
      'Public relations in Hyderabad from Marks Media Communication: media relations, press releases, corporate PR and crisis management for brands across India.',
    keywords:
      'public relations agency Hyderabad, PR agency in Hyderabad, PR agency South India, media relations, media monitoring, press release, crisis management, corporate PR Hyderabad',
  },
  events: {
    title: 'Events & Launches in Hyderabad | Marks Media Communication',
    description:
      'Browse event coverage from Marks Media Communication in Hyderabad, including Asia Jewels Show, Hi Life Jewels and the Navtha Silks store launch.',
    keywords:
      'Asia Jewels Show Hyderabad 2026, Hi Life Jewels Hyderabad December 2026, Navtha Silks store launch, store launch Hyderabad, event management agency Hyderabad, product launch, celebrity appearances, award ceremonies',
  },
  network: {
    title: 'Our Network | Media, Industry & Celebrity Relationships',
    description:
      'Explore Marks Media Communication’s media, industry and celebrity network, built across South India and India over more than 40 years.',
    keywords:
      'PR network India, media relationships, celebrity management, advertising media, PR agency South India',
  },
  clients: {
    title: 'Our Clients | PR Agency in Hyderabad — Marks Media Communication',
    description:
      'A selection of the brands and institutions Marks Media Communication has worked with across India in public relations, advertising and events.',
    keywords: 'PR agency clients, advertising agency clients, Marks Media Communication clients',
  },
  contact: {
    title: 'Contact | PR Agency in Banjara Hills, Hyderabad — Marks Media',
    description:
      'Talk to Marks Media Communication — 1-C, Atlas, Road No. 10, Banjara Hills, Hyderabad. Public relations and advertising with more than 40 years of experience.',
    keywords:
      'contact PR agency Hyderabad, PR agency Banjara Hills, advertising agency Banjara Hills, Marks Media Communication contact',
  },
  notFound: {
    title: 'Page Not Found | Marks Media Communication',
    description: 'The page you were looking for could not be found.',
  },
}

// Absolute URL helpers -------------------------------------------------------
export const absUrl = (path = '/') => {
  const normalized = path === '/' || path === '' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`
  return `${siteUrl}${normalized}`
}
export const ogImage = `${siteUrl}/og-image.png`

// Organization / LocalBusiness structured data (shared) ---------------------
export const organizationSchema = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': `${siteUrl}/#organization`,
  name: company.name,
  legalName: company.legalName,
  alternateName: 'Marks PR',
  description: company.positioning,
  url: `${siteUrl}/`,
  logo: `${siteUrl}/logo.png`,
  image: ogImage,
  email: contact.email,
  telephone: '+91-40-66466778',
  faxNumber: '+91-40-66466779',
  slogan: company.tagline,
  foundingLocation: 'Hyderabad, Telangana, India',
  areaServed: [
    { '@type': 'City', name: 'Hyderabad' },
    { '@type': 'State', name: 'Telangana' },
    { '@type': 'State', name: 'Andhra Pradesh' },
    { '@type': 'Place', name: 'South India' },
    { '@type': 'Country', name: 'India' },
  ],
  knowsAbout: [
    'Public relations',
    'Media relations',
    'Corporate PR',
    'Crisis management',
    'Brand management',
    'Advertising',
    'Event management',
    'Celebrity management',
    'Influencer marketing',
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: "1-C, Atlas, Opposite Rainbow Children's Hospital, Road No. 10, Banjara Hills",
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    postalCode: '500034',
    addressCountry: 'IN',
  },
  ...(company.social.length ? { sameAs: company.social } : {}),
}

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  name: company.name,
  url: `${siteUrl}/`,
  publisher: { '@id': `${siteUrl}/#organization` },
  inLanguage: 'en-IN',
}
