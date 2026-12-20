// All legal copy for the Ágora policy page lives here, so it can be edited
// without touching layout code. Replace bracketed placeholders such as
// [Company legal name] with the operator's real details before launch.

export const APP_NAME = 'Ágora'
export const COMPANY = '[Company legal name]'
export const CONTACT_EMAIL = 'legal@agora.app'
export const PRIVACY_EMAIL = 'privacy@agora.app'
export const LAST_UPDATED = '20 December 2026'
export const VERSION = '1.0'
export const MIN_AGE = 16

export type Block =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'h'; text: string }
  | { type: 'note'; text: string }

export type PolicySection = {
  id: string
  title: string
  kicker: string
  summary: string
  blocks: Block[]
}

export const pillars = [
  { name: 'Culture', text: 'Art, music, film, literature and events.' },
  { name: 'Social', text: 'Profiles, posts, comments and messages.' },
  { name: 'Journalism', text: 'News, reporting, opinion and live coverage.' },
  { name: 'Commerce', text: 'A marketplace for products, tickets and services.' },
]

export const sections: PolicySection[] = [
  {
    id: 'age',
    kicker: 'Age rating',
    title: 'Age requirement: 16+',
    summary: `You must be at least ${MIN_AGE} years old to create an account or use ${APP_NAME}.`,
    blocks: [
      {
        type: 'p',
        text: `${APP_NAME} is rated 16+. The app combines open social interaction, unfiltered news coverage of real-world events (which may include violence, conflict, crime or disasters), cultural works with mature themes, and commercial transactions. For these reasons the service is not designed for, and may not be used by, anyone under ${MIN_AGE}.`,
      },
      {
        type: 'list',
        items: [
          `By creating an account you confirm that you are ${MIN_AGE} or older.`,
          'Where local law sets a higher age of digital consent or contractual capacity, that higher age applies.',
          'Users aged 16 or 17 may need permission from a parent or legal guardian to make purchases or enter into paid agreements, depending on local law. Some marketplace features (such as selling, payouts and certain product categories) are limited to users aged 18+.',
          'Content that is legal but restricted to adults (for example alcohol, certain films or explicit art) is age-gated and hidden from users under 18.',
          'We may ask for age verification at sign-up or later. If we learn that an account belongs to someone under 16, we will suspend it and delete the associated personal data.',
        ],
      },
      {
        type: 'note',
        text: `Parents or guardians who believe a child under ${MIN_AGE} is using ${APP_NAME} can write to ${CONTACT_EMAIL}, and we will act promptly.`,
      },
    ],
  },
  {
    id: 'license',
    kicker: 'License',
    title: 'End-user software license',
    summary: `We grant you a personal, limited, revocable licence to use the ${APP_NAME} app. The software itself stays ours.`,
    blocks: [
      {
        type: 'p',
        text: `Subject to these terms, ${COMPANY} ("we", "us") grants you a personal, worldwide, royalty-free, non-assignable, non-exclusive and revocable licence to install and use the ${APP_NAME} apps and website (the "Service") for your own personal, non-commercial use, except where you use the marketplace features as a registered seller.`,
      },
      { type: 'h', text: 'You may not' },
      {
        type: 'list',
        items: [
          'Copy, modify, distribute, sell or lease any part of the Service or its software.',
          'Reverse engineer, decompile or try to extract the source code, unless the law expressly allows it.',
          'Scrape, crawl or harvest content or user data by automated means without our written permission.',
          'Use bots, fake accounts or automation to inflate engagement, reviews, sales or reach.',
          'Bypass age gates, paywalls, geographic restrictions, security or rate limits.',
          'Use our name, logo or trademarks without permission.',
        ],
      },
      {
        type: 'p',
        text: 'Open-source components included in the Service are licensed under their own terms, which are listed in the app under Settings › About › Open-source licences. Those terms prevail for the relevant components.',
      },
    ],
  },
  {
    id: 'terms',
    kicker: 'Terms of use',
    title: 'Your account and use of the Service',
    summary: 'Keep your account secure, give true information, and use the Service lawfully.',
    blocks: [
      {
        type: 'list',
        items: [
          'Provide accurate registration information and keep it up to date.',
          'Keep your password private. You are responsible for activity on your account.',
          'One person, one personal account. Organisations, publishers and shops may hold verified business accounts.',
          'Do not impersonate any person, brand, newsroom or public body.',
          'We may change, suspend or discontinue features with reasonable notice where practical.',
          'You may close your account at any time from Settings › Account › Delete account.',
        ],
      },
      {
        type: 'p',
        text: 'We may suspend or terminate accounts that break these terms, endanger other users, or expose us to legal liability. Where possible we explain the reason and offer a way to appeal (see Moderation & appeals).',
      },
    ],
  },
  {
    id: 'content',
    kicker: 'Content & copyright',
    title: 'Your content and intellectual property',
    summary: 'You own what you post. You give us permission to show it in the app. Respect other creators’ rights.',
    blocks: [
      {
        type: 'p',
        text: `You keep ownership of the posts, photos, videos, articles, music and other material you upload ("User Content"). By posting it, you grant ${COMPANY} a non-exclusive, worldwide, royalty-free licence to host, store, reproduce, display, adapt (for example resize or translate) and distribute it, only to operate, promote and improve the Service. This licence ends when you delete the content, except for copies others have shared or that we must keep by law.`,
      },
      {
        type: 'list',
        items: [
          'Only upload content you created or have the right to share.',
          'Credit artists, photographers and authors, and respect any licence (such as Creative Commons) attached to their work.',
          'Cultural works shown in the Culture area (films, books, music, exhibitions) remain the property of their rights-holders.',
          'Rights-holders can report infringement through the in-app Copyright form or by writing to ' +
            CONTACT_EMAIL +
            '. Repeat infringers lose their accounts.',
        ],
      },
    ],
  },
  {
    id: 'community',
    kicker: 'Social media',
    title: 'Community guidelines',
    summary: 'Be respectful. No hate, harassment, threats, exploitation or illegal content.',
    blocks: [
      { type: 'h', text: 'Not allowed on ' + APP_NAME },
      {
        type: 'list',
        items: [
          'Hate speech or discrimination based on race, ethnicity, nationality, religion, gender, gender identity, sexual orientation, disability, age or any other protected characteristic.',
          'Harassment, bullying, doxxing, stalking or threats of violence.',
          'Any sexual content involving minors, or the sexualisation of minors. We report this to the authorities.',
          'Pornography and sexually explicit material outside the age-gated, clearly labelled art category.',
          'Promotion of self-harm, suicide or eating disorders.',
          'Glorification of terrorism or violent extremism.',
          'Spam, scams, phishing, pyramid schemes and malware.',
          'Deliberate disinformation that could cause real-world harm, such as about health, elections or emergencies.',
          'Sharing other people’s private information or intimate images without consent.',
        ],
      },
      {
        type: 'p',
        text: 'Graphic or sensitive content that is newsworthy, educational or artistic may stay up behind a warning screen and is never shown to users under 18.',
      },
    ],
  },
  {
    id: 'journalism',
    kicker: 'Journalism',
    title: 'Editorial and news policy',
    summary: 'We separate news from opinion and advertising, correct mistakes openly and protect sources.',
    blocks: [
      {
        type: 'p',
        text: `${APP_NAME} publishes reporting from its own newsroom, from partner publishers and from verified independent journalists. All of them agree to these standards:`,
      },
      {
        type: 'list',
        items: [
          'Accuracy: facts are verified before publication, and sources are named where it is safe to do so.',
          'Clear labels: every item is marked as News, Opinion, Analysis, Sponsored or User post.',
          'Independence: advertisers and sellers have no influence over editorial decisions. Sponsored content is always labelled.',
          'Corrections: errors are corrected promptly, with a visible note explaining what changed and when.',
          'Right of reply: people and organisations named in a story may ask to have their response published.',
          'Source protection: we do not reveal confidential sources unless a court orders it.',
          'AI disclosure: any content substantially generated or altered by AI is labelled as such.',
        ],
      },
      {
        type: 'p',
        text: `To request a correction or a reply, use the "Report an error" link on any article or write to ${CONTACT_EMAIL}.`,
      },
    ],
  },
  {
    id: 'commerce',
    kicker: 'E-commerce',
    title: 'Marketplace and purchase terms',
    summary: 'Prices are shown before you pay, you can cancel most purchases within 14 days, and sellers must sell legally.',
    blocks: [
      { type: 'h', text: 'For buyers' },
      {
        type: 'list',
        items: [
          'The total price, including taxes, shipping and fees, is shown before you confirm an order.',
          'Payments are handled by certified payment providers. We do not store your full card details.',
          'You may cancel most online purchases within 14 days of delivery without giving a reason (7 days in Brazil under the Consumer Protection Code). Personalised items, perishables, opened digital content and event tickets for a fixed date are excluded where the law allows.',
          'Refunds are issued to the original payment method within 14 days of an approved cancellation.',
          'If an item does not arrive or is not as described, open a dispute within 30 days, and we will mediate with the seller.',
        ],
      },
      { type: 'h', text: 'For sellers (18+ only)' },
      {
        type: 'list',
        items: [
          'Sellers must be 18 or older, verify their identity and provide valid tax and payout details.',
          'Listings must be accurate, with real photos, a clear condition and the total price.',
          'Sellers are responsible for warranties, taxes, invoices and complying with consumer law.',
          'Fees and commissions are shown in the Seller Hub before a listing is published.',
        ],
      },
      { type: 'h', text: 'Prohibited items' },
      {
        type: 'list',
        items: [
          'Weapons, ammunition, explosives, drugs, tobacco and vaping products, and prescription medicine.',
          'Counterfeit or stolen goods, and pirated media or software.',
          'Animals, human remains or body parts, and protected cultural heritage objects.',
          'Adult products, alcohol or any item restricted by local law to buyers under 18.',
        ],
      },
    ],
  },
  {
    id: 'privacy',
    kicker: 'Privacy',
    title: 'Privacy policy',
    summary: 'We collect what we need to run the app, never sell your personal data, and you control it.',
    blocks: [
      {
        type: 'p',
        text: `${COMPANY} is the data controller. We process personal data under applicable data-protection laws, including Brazil’s LGPD (Law 13.709/2018) and the EU/UK GDPR where they apply.`,
      },
      { type: 'h', text: 'What we collect' },
      {
        type: 'list',
        items: [
          'Account data: name, username, email, phone number, date of birth (to enforce the 16+ rule) and password hash.',
          'Content and activity: posts, comments, messages, likes, follows, articles read and searches.',
          'Commerce data: orders, shipping addresses, payment status and seller verification documents.',
          'Device data: device type, operating system, IP address, approximate location and crash logs.',
        ],
      },
      { type: 'h', text: 'Why we use it' },
      {
        type: 'list',
        items: [
          'To provide the Service and process orders (contract).',
          'To keep the platform safe, prevent fraud and verify age (legitimate interest and legal obligation).',
          'To personalise your feed and recommendations, which you can switch off in Settings (legitimate interest or consent).',
          'To send marketing messages, only with your consent.',
        ],
      },
      { type: 'h', text: 'Your rights' },
      {
        type: 'list',
        items: [
          'Access, correct, download (portability) or delete your data.',
          'Object to or restrict processing, and withdraw consent at any time.',
          'Ask for human review of automated decisions that significantly affect you.',
          'Complain to your data-protection authority (in Brazil, the ANPD).',
        ],
      },
      {
        type: 'p',
        text: `We never sell personal data. We share it only with service providers bound by contract (hosting, payments, delivery, analytics), with sellers when they need it to fulfil your order, or when the law requires it. Data is kept while your account is active and deleted or anonymised within 90 days of closure, unless we must keep it longer for legal, tax or safety reasons. For requests, contact our Data Protection Officer at ${PRIVACY_EMAIL}.`,
      },
      {
        type: 'note',
        text: 'Users aged 16 and 17 have default settings that protect them more: their profiles are private, direct messages from adults they do not follow are blocked, and their activity is not used for personalised advertising.',
      },
    ],
  },
  {
    id: 'cookies',
    kicker: 'Cookies',
    title: 'Cookies and similar technologies',
    summary: 'Essential cookies keep you signed in. Everything else is optional.',
    blocks: [
      {
        type: 'list',
        items: [
          'Essential: sign-in, security, shopping basket and language. These are always on.',
          'Preferences: theme, playback quality and feed layout.',
          'Analytics: anonymous usage statistics to improve the app. Optional.',
          'Advertising: measurement of sponsored content. Optional and always off for users under 18.',
        ],
      },
      {
        type: 'p',
        text: 'You can change your choices at any time in Settings › Privacy › Cookies, or through the cookie banner on the website.',
      },
    ],
  },
  {
    id: 'moderation',
    kicker: 'Safety',
    title: 'Moderation, reporting and appeals',
    summary: 'Report anything harmful. We review it, tell you what we decided, and you can appeal.',
    blocks: [
      {
        type: 'list',
        items: [
          'Every post, profile, article, listing and message has a Report option.',
          'Reports are reviewed by trained moderators supported by automated tools. Urgent safety reports are handled first.',
          'Possible actions: warning label, reduced reach, removal, feature restriction, temporary suspension or permanent ban.',
          'You are told when we act on your content or account, and why.',
          'You can appeal within 30 days. A different reviewer handles the appeal.',
          'We publish a transparency report twice a year.',
        ],
      },
      {
        type: 'note',
        text: 'If someone is in immediate danger, contact your local emergency services first.',
      },
    ],
  },
  {
    id: 'liability',
    kicker: 'Legal',
    title: 'Disclaimers and limitation of liability',
    summary: 'We work hard to keep the Service reliable, but cannot guarantee it is perfect. Your legal rights as a consumer are not affected.',
    blocks: [
      {
        type: 'p',
        text: 'The Service is provided "as is" and "as available". User Content and third-party listings reflect the views and offers of their authors, not of ' +
          COMPANY +
          '. To the extent permitted by law, we are not liable for indirect or consequential losses, or for content, products or services provided by other users.',
      },
      {
        type: 'p',
        text: 'Nothing in these terms limits liability that cannot be limited by law, including your statutory rights as a consumer.',
      },
    ],
  },
  {
    id: 'changes',
    kicker: 'General',
    title: 'Changes, governing law and contact',
    summary: 'We tell you before important changes. Questions go to our legal team.',
    blocks: [
      {
        type: 'list',
        items: [
          'We notify you in the app at least 30 days before material changes take effect. If you keep using the Service after that, you accept the new terms.',
          'These terms are governed by the laws of [country/jurisdiction], without removing the protection of the consumer laws of the country where you live.',
          'If any part of these terms is found invalid, the rest remains in force.',
          `Contact: ${COMPANY}, [registered address], ${CONTACT_EMAIL}.`,
        ],
      },
    ],
  },
]
