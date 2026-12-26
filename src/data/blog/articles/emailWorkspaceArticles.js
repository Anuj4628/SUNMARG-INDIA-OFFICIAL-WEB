import emailHero from '@/assets/images/services/email-hosting/email-hosting-hero.webp';
import workspaceHero from '@/assets/images/services/google-workspace/google-workspace-hero.webp';

export const emailWorkspaceArticles = [
  {
    id: 'art-13',
    slug: 'professional-business-email-setup',
    featured: false,
    category: 'Business Email & Google Workspace',
    title: 'How to Create a Professional Business Email Using Your Domain',
    seoTitle: 'How to Create a Professional Business Email With Your Domain | SUNMARG INDIA',
    seoDescription:
      'Step-by-step guide to creating custom-domain business email (name@yourcompany.com) in India—choosing a provider, configuring MX/SPF/DKIM records, and onboarding your team.',
    primaryKeyword: 'professional business email setup',
    secondaryKeywords: [
      'create email with custom domain India',
      'business email SPF DKIM DMARC setup',
    ],
    searchIntent: 'Informational / How-to',
    tags: ['Business Email', 'Email Hosting', 'DNS', 'Deliverability'],
    publishedDate: '2026-12-10',
    modifiedDate: '2026-12-18',
    author: {
      name: 'Sunmarg India Editorial Team',
      role: 'Cloud & Infrastructure Desk',
    },
    featuredImage: {
      src: emailHero,
      alt: 'Executive laptop showing clean custom-domain business email inbox',
    },
    excerpt:
      'Learn how to replace generic free email addresses with name@yourcompany.com—including domain verification, MX records, and SPF/DKIM authentication.',
    intro:
      'Sending quotations, GST invoices, and proposals from a generic @gmail.com address makes an established business look informal. Creating a custom-domain email like sales@yourcompany.com builds instant trust and keeps client conversations under your company’s control.',
    sections: [
      {
        heading: 'What You Need Before Setting Up Business Email',
        blocks: [
          {
            type: 'list',
            items: [
              'An active registered domain name (such as yourcompany.in or yourcompany.com)',
              'Access to your domain’s DNS management panel',
              'A chosen email platform (dedicated business Email Hosting or Google Workspace)',
            ],
          },
        ],
      },
      {
        heading: 'Step-by-Step Setup Process',
        blocks: [
          {
            type: 'orderedList',
            items: [
              'Choose your email platform and create user mailboxes (e.g., info@, sales@, accounts@).',
              'Verify domain ownership by adding the TXT verification record in your DNS settings.',
              'Update MX (Mail Exchange) records so incoming emails route to your email provider’s servers.',
              'Configure SPF, DKIM, and DMARC records so your outgoing quotations land in customer inboxes rather than Spam.',
              'Connect mailboxes to webmail, Outlook, or mobile mail apps.',
            ],
          },
        ],
      },
    ],
    conclusion:
      'Setting up custom-domain email takes less than an hour when DNS records are configured properly—and proper SPF/DKIM authentication protects your deliverability from day one.',
    faqs: [
      {
        question: 'Will I lose my website if I change MX records for email?',
        answer:
          'No. MX records only control email routing; your website’s A/CNAME records remain untouched.',
      },
      {
        question: 'Can I set up role-based aliases like sales@ or info@ without paying for extra users?',
        answer:
          'Yes. Most business email providers and Google Workspace allow email aliases or groups that forward to your main inbox.',
      },
    ],
    internalLinks: [
      { label: 'Email Hosting Services', path: '/services/email-hosting' },
      { label: 'Google Workspace Services', path: '/services/google-workspace' },
    ],
    references: [
      { label: 'Google — Email Sender Guidelines (SPF, DKIM, DMARC)', url: 'https://support.google.com/a/answer/81126' },
    ],
    relatedSlugs: [
      'google-workspace-india',
      'domain-vs-web-hosting',
      'online-presence-south-mumbai-vasai-virar',
    ],
  },
  {
    id: 'art-14',
    slug: 'google-workspace-india',
    featured: false,
    category: 'Business Email & Google Workspace',
    title: 'Google Workspace in India: Features, Plans and Pricing',
    seoTitle: 'Google Workspace in India: Features, Plans & Pricing Guide | SUNMARG INDIA',
    seoDescription:
      'Explore Google Workspace for Indian businesses—custom Gmail, Google Drive, Meet, Docs, admin security controls, and how Business Starter and Standard plans compare.',
    primaryKeyword: 'Google Workspace India',
    secondaryKeywords: [
      'Google Workspace pricing India',
      'Google Workspace Business Starter vs Standard',
    ],
    searchIntent: 'Commercial investigation',
    tags: ['Google Workspace', 'Cloud Productivity', 'Business Email', 'India'],
    publishedDate: '2026-12-11',
    modifiedDate: '2026-12-20',
    author: {
      name: 'Sunmarg India Editorial Team',
      role: 'Cloud & Infrastructure Desk',
    },
    featuredImage: {
      src: workspaceHero,
      alt: 'Team collaborating on cloud documents and business email in Google Workspace',
    },
    excerpt:
      'Everything Indian SMEs need to know about Google Workspace: custom-domain Gmail, shared Drive storage, Meet video calls, admin controls, and choosing the right plan.',
    intro:
      'Google Workspace brings the familiar Gmail interface together with custom company domains, shared Drive storage, Docs, Sheets, and Google Meet under central administrative control. For growing Indian teams, it eliminates scattered personal drives and improves collaboration.',
    sections: [
      {
        heading: 'Core Tools Included in Google Workspace',
        blocks: [
          {
            type: 'list',
            items: [
              'Custom business Gmail (name@yourcompany.com) with strong spam and phishing filtering',
              'Google Drive cloud storage with shared team folders and permission controls',
              'Google Meet video conferencing and shared Team Calendars',
              'Google Docs, Sheets, and Slides for real-time document collaboration',
              'Admin Console to add/remove employee accounts and enforce 2-Step Verification',
            ],
          },
        ],
      },
      {
        heading: 'Comparing Common Business Tiers',
        blocks: [
          {
            type: 'callout',
            variant: 'note',
            title: 'Verify Current Official INR Rates Before Ordering',
            text: 'Google periodically updates Workspace plan pricing and storage allocations in India. Always confirm current per-user monthly/annual rates on workspace.google.com or through your billing quote at the time of purchase.',
          },
          {
            type: 'table',
            headers: ['Plan Tier', 'Best For', 'Key Highlights'],
            rows: [
              ['Business Starter', 'Small teams & startups', 'Custom business email, 30 GB pooled storage per user, standard Meet'],
              ['Business Standard', 'Growing SMEs & agencies', '2 TB pooled storage per user, larger Meet calls, meeting recordings, Shared Drives'],
              ['Business Plus', 'Compliance-focused firms', '5 TB pooled storage per user, Google Vault archiving, enhanced device security'],
            ],
          },
        ],
      },
    ],
    conclusion:
      'Google Workspace is one of the cleanest productivity upgrades an Indian business can make—giving your team reliable email deliverability, central data ownership, and seamless collaboration.',
    faqs: [
      {
        question: 'Can I migrate old emails when moving to Google Workspace?',
        answer:
          'Yes. Existing IMAP/cPanel or Microsoft mailboxes can be migrated into Google Workspace without losing historical client threads.',
      },
      {
        question: 'What happens to company files if an employee leaves?',
        answer:
          'With Google Workspace Admin Console and Shared Drives, the business retains ownership of emails and documents and can transfer or suspend the account cleanly.',
      },
    ],
    internalLinks: [
      { label: 'Google Workspace Solutions', path: '/services/google-workspace' },
      { label: 'Professional Business Email Setup', path: '/blog/professional-business-email-setup' },
    ],
    references: [
      { label: 'Google Workspace Official Plans (India)', url: 'https://workspace.google.com/intl/en_in/pricing.html' },
    ],
    relatedSlugs: [
      'professional-business-email-setup',
      'website-security-checklist',
      'online-presence-south-mumbai-vasai-virar',
    ],
  },
];
