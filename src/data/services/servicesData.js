import domainHeroImg from '@/assets/images/services/domain-registration/domain-registration-hero.webp';
import hostingHeroImg from '@/assets/images/services/web-hosting/web-hosting-hero.webp';
import emailHeroImg from '@/assets/images/services/email-hosting/email-hosting-hero.webp';
import isoHeroImg from '@/assets/images/services/iso-certification/iso-certification-hero.webp';
import webDevHeroImg from '@/assets/images/services/website-development/website-development-hero.webp';
import seoHeroImg from '@/assets/images/services/seo-services/seo-services-hero.webp';
import socialHeroImg from '@/assets/images/services/social-media-marketing/social-media-hero.webp';
import workspaceHeroImg from '@/assets/images/services/google-workspace/google-workspace-hero.webp';
import adsHeroImg from '@/assets/images/services/google-ads/google-ads-hero.webp';

export const SERVICE_SLUGS = [
  'domain-registration',
  'web-hosting',
  'email-hosting',
  'iso-certification',
  'website-development',
  'seo-services',
  'social-media-marketing',
  'google-workspace',
  'google-ads',
];

export const servicesData = [
  {
    index: '01',
    slug: 'domain-registration',
    name: 'Domain Registration',
    iconKey: 'globe',
    themeVariant: 'white',
    layoutVariant: 'identity-split',
    shortDescription:
      'Choose a memorable domain name, register the right extensions, and keep DNS & renewals organized.',
    hero: {
      eyebrow: '01 — DOMAIN REGISTRATION',
      heading: 'Your Business Deserves the Right Domain.',
      description:
        'Your domain name is the online address customers type to find you. Whether you are launching a new venture or protecting an established brand in Mumbai, we make domain selection, registration, and DNS setup straightforward.',
      image: domainHeroImg,
      alt: 'Minimalist laptop on an oak desk displaying a clean domain name search interface',
    },
    whatIsIt:
      'Domain registration reserves a unique web address—such as yourcompany.com or yourcompany.in—exclusively for your business. It connects your brand identity to your website and professional email accounts.',
    whyNeeded:
      'Without a dedicated domain, businesses rely on generic links or free email addresses that weaken customer confidence. Registering the right name early protects your brand identity online.',
    howWeHelp:
      'Sunmarg India checks domain availability, recommends suitable extensions (.com, .in, .co.in, .org, .net), registers the domain in your verified business ownership, and configures all DNS records cleanly.',
    realWorldExample:
      'For example, a South Mumbai manufacturing supplier launching a product catalogue can pair a .in domain for Indian buyers with a .com domain for international enquiries—both pointed cleanly to one website and branded email.',
    features: [
      'Domain availability research & shortlisting',
      '.com, .in, .co.in, .org, and .net extensions',
      'Full DNS record management (A, CNAME, MX, TXT)',
      'Seamless connection to web hosting & business email',
      'Structured renewal tracking & ownership protection',
    ],
    benefits: [
      'Build a professional, memorable online identity',
      'Choose extensions tailored to local or global markets',
      'Avoid technical confusion with managed DNS setup',
      'Strengthen brand recognition across web and email',
      'Connect your domain smoothly with hosting services',
    ],
    howItWorks: [
      { step: '01', title: 'Name Discovery', detail: 'Shortlist clear, easy-to-spell domain names and extensions.' },
      { step: '02', title: 'Registration', detail: 'Register the domain under your verified business details.' },
      { step: '03', title: 'DNS Configuration', detail: 'Point records accurately to your website and email servers.' },
      { step: '04', title: 'Renewal Care', detail: 'Track upcoming renewal dates so your domain stays active.' },
    ],
    whySunmarg: [
      'Ownership always remains in your company’s name',
      'Clean DNS setup without email or website disruption',
      'Single point of support for domains, hosting, and email',
    ],
    faqs: [
      {
        question: 'Should I choose a .com or .in domain for my business?',
        answer:
          'If your customers are primarily in India, .in is concise and trusted locally. If you serve international clients, .com is widely recognized—and many businesses register both.',
      },
      {
        question: 'Can you connect my existing domain to a new website or email host?',
        answer:
          'Yes. We update nameservers and DNS records carefully so your website and email transition smoothly.',
      },
      {
        question: 'Who owns the domain after registration?',
        answer:
          'Your business retains full legal ownership and administrative control of the domain.',
      },
    ],
    relatedSlugs: ['web-hosting', 'email-hosting', 'website-development'],
    seo: {
      title: 'Domain Registration Services in Mumbai | Sunmarg India',
      description:
        'Register .com, .in, .org, and .net business domains with clean DNS configuration and renewal support in South Mumbai by Sunmarg India.',
    },
  },
  {
    index: '02',
    slug: 'web-hosting',
    name: 'Web Hosting',
    iconKey: 'server',
    themeVariant: 'green',
    layoutVariant: 'infrastructure-asymmetric',
    shortDescription:
      'Dependable server resources, SSL security, structured backups, and responsive hosting support.',
    hero: {
      eyebrow: '02 — WEB HOSTING',
      heading: 'Give Your Website a Reliable Home.',
      description:
        'Your website needs a stable, secure environment to load quickly for every visitor. We configure and manage web hosting tailored to your site’s storage, traffic, and security needs.',
      image: hostingHeroImg,
      alt: 'Modern enterprise data center corridor with brushed steel server racks and emerald status lighting',
    },
    whatIsIt:
      'Web hosting provides the server space, storage, and bandwidth that keep your website files accessible on the internet 24 hours a day.',
    whyNeeded:
      'Slow or poorly configured hosting frustrates visitors, hurts search visibility, and leaves websites vulnerable to security issues. Reliable hosting keeps your digital presence steady as your business grows.',
    howWeHelp:
      'We match hosting resources to your website architecture, configure HTTPS/SSL certificates, set up routine backups, and handle website deployment and technical maintenance.',
    realWorldExample:
      'For instance, an engineering firm with downloadable technical PDFs and high-resolution project galleries needs properly sized bandwidth and caching so pages open crisply on mobile networks.',
    features: [
      'Right-sized storage and bandwidth allocation',
      'HTTPS / SSL certificate installation',
      'Structured website backup routines',
      'Clean staging and production deployment',
      'Scalable resource upgrades as traffic grows',
    ],
    benefits: [
      'Consistent, dependable website availability',
      'Encrypted visitor connections with SSL',
      'Faster page loading across desktop and mobile',
      'Room to scale storage and server capacity',
      'Direct technical assistance from our Mumbai team',
    ],
    howItWorks: [
      { step: '01', title: 'Capacity Review', detail: 'Assess your website size, media, and expected traffic.' },
      { step: '02', title: 'Server & SSL Setup', detail: 'Provision hosting and configure HTTPS security.' },
      { step: '03', title: 'Site Deployment', detail: 'Deploy or migrate your website cleanly onto the server.' },
      { step: '04', title: 'Backups & Care', detail: 'Maintain regular backups and assist with technical updates.' },
    ],
    whySunmarg: [
      'Honest resource sizing without bloated upsells',
      'SSL and security hygiene configured from day one',
      'Responsive local support when you need technical help',
    ],
    faqs: [
      {
        question: 'Can you migrate my current website from another host?',
        answer:
          'Yes. We back up your files, databases, and DNS records and migrate them carefully to minimize disruption.',
      },
      {
        question: 'Is SSL security included in the hosting setup?',
        answer:
          'Yes. We configure SSL certificates so your website loads securely over HTTPS.',
      },
      {
        question: 'Can we upgrade storage or bandwidth later?',
        answer:
          'Yes, hosting resources can be scaled up smoothly as your website and business grow.',
      },
    ],
    relatedSlugs: ['domain-registration', 'email-hosting', 'website-development'],
    seo: {
      title: 'Web Hosting Services in South Mumbai | Sunmarg India',
      description:
        'Reliable, secure web hosting with SSL setup, backups, and technical support for businesses in Mumbai by Sunmarg India.',
    },
  },
  {
    index: '03',
    slug: 'email-hosting',
    name: 'Email Hosting',
    iconKey: 'mail',
    themeVariant: 'white',
    layoutVariant: 'workspace-editorial',
    shortDescription:
      'Branded custom-domain business email with spam filtering and clean team inbox management.',
    hero: {
      eyebrow: '03 — EMAIL HOSTING',
      heading: 'Make Every Business Email Look Professional.',
      description:
        'Replace generic free email addresses with custom-domain business email that reinforces trust in every quotation, invoice, and client conversation.',
      image: emailHeroImg,
      alt: 'Sunlit walnut executive desk with an aluminum laptop displaying a clean business email workspace',
    },
    whatIsIt:
      'Email hosting lets your team send and receive messages using your own company domain—such as sales@yourcompany.in—through dedicated, secure mail servers.',
    whyNeeded:
      'Clients take proposals and enquiries more seriously when they arrive from a verified company domain rather than a personal free mailbox. Proper email hosting also reduces spam and keeps company communications centralized.',
    howWeHelp:
      'Sunmarg India sets up custom-domain mailboxes, configures SPF, DKIM, and DMARC authentication records for better inbox delivery, and connects your email across webmail, desktop, and mobile devices.',
    realWorldExample:
      'A growing trading or consultancy firm can create dedicated role addresses like info@, accounts@, and support@—making internal handoffs smooth even as team members change.',
    features: [
      'Custom-domain business email addresses',
      'SPF, DKIM, and DMARC authentication setup',
      'Spam and malware filtering',
      'Webmail, Outlook, and mobile app sync',
      'Centralized mailbox creation and migration support',
    ],
    benefits: [
      'Build instant credibility in client communication',
      'Keep company correspondence under your domain',
      'Manage team accounts from one place',
      'Improve deliverability with authenticated DNS',
      'Access business mail securely on any device',
    ],
    howItWorks: [
      { step: '01', title: 'Mailbox Plan', detail: 'List required team addresses, aliases, and storage.' },
      { step: '02', title: 'DNS Authentication', detail: 'Configure MX, SPF, DKIM, and DMARC records.' },
      { step: '03', title: 'Client Setup', detail: 'Connect mailboxes on laptops and smartphones.' },
      { step: '04', title: 'Team Support', detail: 'Add or update accounts anytime your team expands.' },
    ],
    whySunmarg: [
      'Clean authentication setup to help avoid spam folders',
      'Support for both standard email hosting and Google Workspace',
      'Hands-on assistance for mailbox migration and device setup',
    ],
    faqs: [
      {
        question: 'Can I use my existing domain for business email?',
        answer:
          'Yes. We connect your existing domain DNS records to power your custom email addresses.',
      },
      {
        question: 'Can we migrate old emails when switching providers?',
        answer:
          'Yes, where supported by your existing mail server, we assist with structured mailbox migration.',
      },
      {
        question: 'Will our emails work on Android, iPhone, and Outlook?',
        answer:
          'Yes, business mailboxes support standard IMAP/SMTP and webmail access across devices.',
      },
    ],
    relatedSlugs: ['google-workspace', 'domain-registration', 'web-hosting'],
    seo: {
      title: 'Business Email Hosting in Mumbai | Sunmarg India',
      description:
        'Professional custom-domain business email hosting with spam protection and DNS authentication in South Mumbai by Sunmarg India.',
    },
  },
  {
    index: '04',
    slug: 'iso-certification',
    name: 'ISO Certification',
    iconKey: 'award',
    themeVariant: 'green',
    layoutVariant: 'corporate-framed',
    shortDescription:
      'Structured ISO certification support, process documentation guidance, and audit coordination.',
    hero: {
      eyebrow: '04 — ISO CERTIFICATION SUPPORT',
      heading: 'Build Stronger Business Processes with ISO Support.',
      description:
        'Sunmarg India provides structured ISO certification assistance and coordination—helping your organization understand standards, organize documentation, and prepare confidently for external audits.',
      image: isoHeroImg,
      alt: 'Corporate team reviewing quality management binders and ISO process checklists in a modern boardroom',
    },
    whatIsIt:
      'ISO certification support helps businesses align their operational workflows, quality manuals, and internal records with internationally recognized ISO management standards.',
    whyNeeded:
      'Many enterprise buyers, export clients, and tenders expect suppliers to follow structured quality management practices. Preparing properly improves internal consistency as well as external credibility.',
    howWeHelp:
      'We assist with understanding relevant ISO standards, reviewing process gaps, organizing required documentation, and coordinating with independent accredited certification bodies for the official audit. Sunmarg India is a support and coordination partner—not an accredited certification body.',
    realWorldExample:
      'For example, an industrial fasteners or metal alloys supplier preparing for ISO 9001 can work with our team to structure inspection checklists, supplier records, and SOPs before scheduling the third-party audit.',
    features: [
      'Guidance on applicable ISO standards',
      'Workflow and process gap review',
      'Quality manual and SOP documentation assistance',
      'Internal audit readiness preparation',
      'Coordination with accredited certification bodies',
    ],
    benefits: [
      'Understand relevant ISO requirements clearly',
      'Improve internal process documentation',
      'Prepare teams smoothly for certification audits',
      'Strengthen quality management consistency',
      'Demonstrate organized operations to business clients',
    ],
    howItWorks: [
      { step: '01', title: 'Standard Selection', detail: 'Identify the ISO standard suited to your operations.' },
      { step: '02', title: 'Process Review', detail: 'Compare current workflows against standard guidelines.' },
      { step: '03', title: 'Documentation', detail: 'Organize SOPs, quality manuals, and compliance records.' },
      { step: '04', title: 'Audit Coordination', detail: 'Coordinate assessment with an accredited certification body.' },
    ],
    whySunmarg: [
      'Honest, transparent support without false accreditation claims',
      'Practical experience with manufacturing, engineering, and service firms',
      'Clear step-by-step documentation guidance',
    ],
    faqs: [
      {
        question: 'Is Sunmarg India an accredited ISO certification body?',
        answer:
          'No. Sunmarg India provides ISO preparation assistance, documentation support, and coordination. Official audits and certificates are issued only by independent accredited certification bodies.',
      },
      {
        question: 'Who should consider ISO certification support?',
        answer:
          'Manufacturing units, engineering companies, exporters, and service organizations looking to formalize quality management and meet client tender criteria.',
      },
      {
        question: 'How long does preparation usually take?',
        answer:
          'Timelines depend on organization size and existing records, typically ranging from a few weeks to a couple of months.',
      },
    ],
    relatedSlugs: ['website-development', 'seo-services', 'google-workspace'],
    seo: {
      title: 'ISO Certification Support & Documentation in Mumbai | Sunmarg India',
      description:
        'ISO certification assistance, quality management documentation guidance, and audit coordination in South Mumbai by Sunmarg India.',
    },
  },
  {
    index: '05',
    slug: 'website-development',
    name: 'Website Development',
    iconKey: 'code',
    themeVariant: 'white',
    layoutVariant: 'portfolio-showcase',
    shortDescription:
      'Custom corporate websites, product catalogues, and responsive UI/UX built for business enquiries.',
    hero: {
      eyebrow: '05 — WEBSITE DEVELOPMENT',
      heading: 'Your Website Is Your Digital First Impression.',
      description:
        'We design and develop custom, mobile-responsive websites that present your products and services clearly, load fast, and turn visitors into genuine business enquiries.',
      image: webDevHeroImg,
      alt: 'Modern UI/UX web design workstation showing responsive desktop and tablet website layouts',
    },
    whatIsIt:
      'Website development combines UI/UX design, frontend engineering, backend functionality, and SEO-friendly structure into a custom digital platform tailored to your business.',
    whyNeeded:
      'An outdated or hard-to-navigate website makes even an established company look behind the times. A clear, modern website gives prospective buyers immediate confidence to reach out.',
    howWeHelp:
      'From corporate websites and industrial product catalogues to custom e-commerce storefronts, Sunmarg India handles strategy, responsive UI/UX design, development, speed optimization, and post-launch maintenance.',
    realWorldExample:
      'An industrial steel or engineering supplier can replace a static PDF brochure with a searchable, mobile-friendly product catalogue where buyers can inspect grades and submit instant RFQs.',
    features: [
      'Custom UI/UX design aligned with your brand',
      'Mobile-responsive frontend & backend development',
      'Business websites & structured product catalogues',
      'Core Web Vitals & page speed optimization',
      'SEO-friendly headings, semantic HTML & schema',
    ],
    benefits: [
      'Stand out with custom, non-template design',
      'Deliver smooth experiences on phones and desktops',
      'Make products and services easy to navigate',
      'Support search visibility with clean code structure',
      'Capture enquiries cleanly via forms and WhatsApp',
    ],
    howItWorks: [
      { step: '01', title: 'Discovery & Plan', detail: 'Map your pages, product structure, and enquiry goals.' },
      { step: '02', title: 'UI/UX Design', detail: 'Design clean, brand-consistent layouts for every screen.' },
      { step: '03', title: 'Development', detail: 'Build responsive, fast-loading code with clean SEO.' },
      { step: '04', title: 'Launch & Care', detail: 'Test thoroughly across devices and provide ongoing support.' },
    ],
    whySunmarg: [
      'Custom-crafted architecture—never generic cookie-cutter templates',
      'Technical SEO and mobile performance built in from the start',
      'Proven portfolio across finance, steel, engineering, and services',
    ],
    faqs: [
      {
        question: 'Do you build custom websites or use pre-made templates?',
        answer:
          'We design and develop custom websites tailored to your brand identity, product catalogue, and customer journey.',
      },
      {
        question: 'Will my website work properly on mobile phones?',
        answer:
          'Yes. Every website is built responsive and tested across mobile, tablet, and desktop viewports.',
      },
      {
        question: 'Do you provide website maintenance after launch?',
        answer:
          'Yes, we offer ongoing technical support and content update assistance after launch.',
      },
    ],
    relatedSlugs: ['seo-services', 'domain-registration', 'web-hosting'],
    seo: {
      title: 'Website Development Company in Mumbai | Sunmarg India',
      description:
        'Custom responsive website development, corporate websites, and product catalogues in South Mumbai by Sunmarg India.',
    },
  },
  {
    index: '06',
    slug: 'seo-services',
    name: 'SEO Services',
    iconKey: 'trending',
    themeVariant: 'green',
    layoutVariant: 'analytics-dashboard',
    shortDescription:
      'Technical SEO, keyword research, on-page optimization, and local SEO for Mumbai & beyond.',
    hero: {
      eyebrow: '06 — SEO SERVICES',
      heading: 'Be More Visible Where Your Customers Search.',
      description:
        'Having a great website is only the first step. We help businesses in South Mumbai, Mumbai, and across India improve organic search visibility through technical SEO, keyword strategy, and structured content.',
      image: seoHeroImg,
      alt: 'Digital marketing strategist reviewing organic search analytics and SEO performance',
    },
    whatIsIt:
      'Search Engine Optimization (SEO) improves your website’s technical structure, page content, and local relevance so search engines like Google can understand and index your pages effectively.',
    whyNeeded:
      'When potential customers search for your products or services on Google, poorly structured sites get buried. Ethical SEO helps connect your business with high-intent organic search traffic.',
    howWeHelp:
      'We conduct website audits, research commercial and local Mumbai keywords, optimize titles, headings, internal links, and structured data (JSON-LD), and monitor Search Console performance.',
    realWorldExample:
      'A South Mumbai B2B service provider targeting regional buyers can use structured service pages, LocalBusiness schema, and clean internal linking to appear for relevant Mumbai-specific queries.',
    features: [
      'Comprehensive technical SEO & crawlability audits',
      'Commercial & local Mumbai keyword research',
      'On-page title, meta, heading & alt-text optimization',
      'Internal linking & JSON-LD structured data',
      'Search Console & Analytics performance monitoring',
    ],
    benefits: [
      'Strengthen organic search visibility over time',
      'Attract relevant visitors actively searching for your services',
      'Fix technical crawl, speed, and indexing bottlenecks',
      'Improve local presence in Mumbai and South Mumbai',
      'Make data-informed decisions with transparent tracking',
    ],
    howItWorks: [
      { step: '01', title: 'Site Audit', detail: 'Evaluate technical health, speed, and current indexing.' },
      { step: '02', title: 'Keyword Mapping', detail: 'Identify high-intent service and location search terms.' },
      { step: '03', title: 'Optimization', detail: 'Refine on-page copy, internal links, and schema markup.' },
      { step: '04', title: 'Monitoring', detail: 'Review Search Console data and iterate steadily.' },
    ],
    whySunmarg: [
      'Transparent, guideline-compliant SEO without fake guarantees',
      'Deep focus on Mumbai & South Mumbai business search intent',
      'Combined expertise in both web development and technical SEO',
    ],
    faqs: [
      {
        question: 'Can you guarantee first-page Google rankings?',
        answer:
          'No ethical SEO provider can guarantee specific rankings because search algorithms change continuously. We apply proven technical, content, and local SEO practices to build sustainable visibility.',
      },
      {
        question: 'How soon can we see SEO progress?',
        answer:
          'Technical fixes show up as pages are re-crawled, while meaningful organic visibility typically builds steadily over 3 to 6 months.',
      },
      {
        question: 'Do you handle local SEO for Mumbai businesses?',
        answer:
          'Yes, we optimize local landing pages, NAP consistency, and LocalBusiness schema for Mumbai and South Mumbai.',
      },
    ],
    relatedSlugs: ['website-development', 'google-ads', 'social-media-marketing'],
    seo: {
      title: 'SEO Services in South Mumbai & Mumbai | Sunmarg India',
      description:
        'Technical SEO, keyword research, on-page optimization, and local SEO services in South Mumbai and Mumbai by Sunmarg India.',
    },
  },
  {
    index: '07',
    slug: 'social-media-marketing',
    name: 'Social Media Marketing',
    iconKey: 'share',
    themeVariant: 'white',
    layoutVariant: 'creative-collage',
    shortDescription:
      'Consistent social strategy, creative post design, brand communication, and campaign analysis.',
    hero: {
      eyebrow: '07 — SOCIAL MEDIA MARKETING',
      heading: 'Create a Stronger Connection With Your Audience.',
      description:
        'Stay top-of-mind with your customers through consistent brand storytelling, thoughtful content planning, creative visuals, and targeted social media campaigns.',
      image: socialHeroImg,
      alt: 'Creative digital marketing team planning social media content and campaigns in a sunlit studio',
    },
    whatIsIt:
      'Social media marketing combines planned visual content, brand messaging, community engagement, and targeted social campaigns across platforms like LinkedIn, Instagram, and Facebook.',
    whyNeeded:
      'Customers frequently check a company’s social channels before making an enquiry. An active, well-presented social presence reinforces brand credibility and keeps your audience engaged.',
    howWeHelp:
      'Sunmarg India plans monthly content calendars, designs clean brand-consistent creatives, writes clear captions, manages targeted social campaigns, and reviews engagement performance.',
    realWorldExample:
      'An emerging consumer brand or B2B engineering firm can showcase new product launches, project milestones, and educational tips consistently every week without straining internal staff.',
    features: [
      'Platform-specific social media strategy',
      'Monthly content planning and calendars',
      'Custom creative post design & copywriting',
      'Brand voice consistency across channels',
      'Campaign management & performance reporting',
    ],
    benefits: [
      'Maintain a consistent, professional brand presence',
      'Communicate clearly with your target audience',
      'Highlight products, services, and company updates',
      'Support website traffic and enquiry campaigns',
      'Track what content resonates most with your market',
    ],
    howItWorks: [
      { step: '01', title: 'Channel Strategy', detail: 'Select the right platforms and tone for your audience.' },
      { step: '02', title: 'Content Planning', detail: 'Build a structured monthly calendar of topics and formats.' },
      { step: '03', title: 'Design & Publish', detail: 'Create branded visuals, write copy, and schedule posts.' },
      { step: '04', title: 'Review & Refine', detail: 'Analyze reach and engagement to guide next month’s plan.' },
    ],
    whySunmarg: [
      'Visuals designed to match your website and brand guidelines',
      'Thoughtful B2B and B2C messaging tailored to Indian audiences',
      'Coordinated approach alongside SEO and Google Ads',
    ],
    faqs: [
      {
        question: 'Which social media platforms do you support?',
        answer:
          'We manage LinkedIn, Instagram, Facebook, and YouTube based on where your ideal customers spend time.',
      },
      {
        question: 'Do you design the posts and write captions?',
        answer:
          'Yes, our team handles creative graphic design, carousel layouts, and brand-aligned copywriting.',
      },
      {
        question: 'How do you measure social media progress?',
        answer:
          'We review reach, engagement, profile clicks, and campaign insights to refine content performance.',
      },
    ],
    relatedSlugs: ['google-ads', 'seo-services', 'website-development'],
    seo: {
      title: 'Social Media Marketing Agency in Mumbai | Sunmarg India',
      description:
        'Strategic social media marketing, creative post design, and campaign management in Mumbai by Sunmarg India.',
    },
  },
  {
    index: '08',
    slug: 'google-workspace',
    name: 'Google Workspace',
    iconKey: 'cloud',
    themeVariant: 'green',
    layoutVariant: 'productivity-grid',
    shortDescription:
      'Business Gmail, Google Drive, Docs, Sheets, Meet, and Calendar configured for team productivity.',
    hero: {
      eyebrow: '08 — GOOGLE WORKSPACE',
      heading: 'Everything Your Team Needs to Work Better Together.',
      description:
        'Bring business email, cloud file storage, real-time document editing, video meetings, and shared calendars together in one organized workspace for your company.',
      image: workspaceHeroImg,
      alt: 'Modern corporate workspace environment supporting team collaboration and cloud productivity',
    },
    whatIsIt:
      'Google Workspace is Google’s suite of cloud productivity tools for businesses, uniting custom-domain Gmail, Google Drive, Docs, Sheets, Slides, Google Meet, and Google Calendar.',
    whyNeeded:
      'Scattered personal drives and disconnected email accounts slow teams down and risk losing company files. A centralized workspace keeps documents, meetings, and business mail under company control.',
    howWeHelp:
      'Sunmarg India helps businesses select an appropriate Google Workspace plan, verify domain ownership, configure MX/SPF/DKIM DNS records, create user accounts, and organize shared team drives.',
    realWorldExample:
      'A multi-department Mumbai office can collaborate live on quotation sheets, host client calls on Google Meet, and keep all project files stored in company-owned Drive folders.',
    features: [
      'Custom-domain business Gmail',
      'Shared Google Drive cloud storage',
      'Real-time collaboration in Docs, Sheets & Slides',
      'Video conferencing with Google Meet',
      'Shared team Google Calendar scheduling',
    ],
    benefits: [
      'Unite communication and files in one platform',
      'Collaborate on documents in real time from anywhere',
      'Retain company control over team accounts and data',
      'Run reliable client and internal video meetings',
      'Onboard new employees quickly with guided setup',
    ],
    howItWorks: [
      { step: '01', title: 'Plan Selection', detail: 'Match user count and storage needs to official Google plans.' },
      { step: '02', title: 'Domain & DNS', detail: 'Verify your domain and configure Google MX, SPF, and DKIM.' },
      { step: '03', title: 'Team Setup', detail: 'Provision user mailboxes, aliases, and shared drives.' },
      { step: '04', title: 'Ongoing Admin', detail: 'Support account additions, permissions, and transitions.' },
    ],
    whySunmarg: [
      'Careful DNS and MX setup without interrupting active email',
      'Honest guidance aligned with official Google Workspace features',
      'Dependable local support for team onboarding',
    ],
    faqs: [
      {
        question: 'Which tools are part of Google Workspace?',
        answer:
          'Google Workspace includes business Gmail, Google Drive, Docs, Sheets, Slides, Calendar, and Google Meet as offered in your chosen Google plan.',
      },
      {
        question: 'Can we use our existing company domain?',
        answer:
          'Yes, Google Workspace connects directly to your existing domain name.',
      },
      {
        question: 'Can we add or remove users as our team changes?',
        answer:
          'Yes, user accounts can be added or managed flexibly through the admin console.',
      },
    ],
    relatedSlugs: ['email-hosting', 'domain-registration', 'web-hosting'],
    seo: {
      title: 'Google Workspace Setup & Services in Mumbai | Sunmarg India',
      description:
        'Google Workspace setup for business Gmail, Drive, Docs, Sheets, Meet, and Calendar in Mumbai by Sunmarg India.',
    },
  },
  {
    index: '09',
    slug: 'google-ads',
    name: 'Google Ads',
    iconKey: 'megaphone',
    themeVariant: 'white',
    layoutVariant: 'performance-split',
    shortDescription:
      'Strategic Google Ads (Google AdWords) search campaigns, keyword targeting, and conversion tracking.',
    hero: {
      eyebrow: '09 — GOOGLE ADS (GOOGLE ADWORDS)',
      heading: 'Reach the Right Audience at the Right Time.',
      description:
        'Connect with customers actively searching for your products and services through structured Google Ads (Google AdWords) campaigns built around clear targeting, ad copy, and budget discipline.',
      image: adsHeroImg,
      alt: 'Modern digital advertising workspace displaying search campaign performance and conversion analytics',
    },
    whatIsIt:
      'Google Ads (widely recognized as Google AdWords) lets your business display targeted search and display advertisements to people actively searching for relevant keywords on Google.',
    whyNeeded:
      'While organic SEO builds visibility over months, businesses launching new services or targeting specific regions often need immediate search presence in front of ready-to-enquire buyers.',
    howWeHelp:
      'We plan campaign structure, research high-intent keywords and negative keywords, write clear ad copy, configure conversion tracking, and monitor budgets carefully—without making unrealistic lead guarantees.',
    realWorldExample:
      'A Mumbai B2B equipment supplier can run tightly targeted search campaigns across Maharashtra so their website appears when procurement managers search specific product terms.',
    features: [
      'Search & display campaign architecture',
      'High-intent keyword & negative keyword targeting',
      'Clear, relevant ad copy & extensions',
      'Transparent daily & monthly budget controls',
      'Enquiry form & call conversion tracking',
    ],
    benefits: [
      'Reach buyers actively searching for your solutions',
      'Focus ad spend on relevant locations and keywords',
      'Keep full visibility over campaign budgets',
      'Measure enquiries accurately with conversion tracking',
      'Continuously refine targeting based on real data',
    ],
    howItWorks: [
      { step: '01', title: 'Campaign Strategy', detail: 'Define target services, locations, and monthly budget.' },
      { step: '02', title: 'Keywords & Ads', detail: 'Build focused ad groups, negative keywords, and clear copy.' },
      { step: '03', title: 'Tracking Setup', detail: 'Connect conversion tracking to your website enquiry goals.' },
      { step: '04', title: 'Optimization', detail: 'Monitor search terms and adjust bids for efficiency.' },
    ],
    whySunmarg: [
      'Disciplined budget management with zero exaggerated promises',
      'Coordinated landing page and conversion-tracking setup',
      'Clear reporting on clicks, search terms, and enquiries',
    ],
    faqs: [
      {
        question: 'Is Google Ads the same as Google AdWords?',
        answer:
          'Yes. Google AdWords was rebranded to Google Ads; both refer to Google’s online advertising platform.',
      },
      {
        question: 'Do you guarantee a specific number of leads or sales?',
        answer:
          'No. Advertising outcomes depend on industry competition, budget, and offer relevance. We focus on disciplined targeting, tracking, and continuous optimization.',
      },
      {
        question: 'Can we set a strict monthly ad budget?',
        answer:
          'Yes. Campaigns run strictly within the daily and monthly budget limits you approve.',
      },
    ],
    relatedSlugs: ['seo-services', 'social-media-marketing', 'website-development'],
    seo: {
      title: 'Google Ads (AdWords) Management in Mumbai | Sunmarg India',
      description:
        'Strategic Google Ads (Google AdWords) campaign management, keyword targeting, and conversion tracking in Mumbai by Sunmarg India.',
    },
  },
];

export function getServiceBySlug(slug) {
  const normalizedSlug = slug === 'google-adwords' ? 'google-ads' : slug;
  return servicesData.find((service) => service.slug === normalizedSlug);
}
