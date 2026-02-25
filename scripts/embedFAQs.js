//@ts-nocheck
import dotenv from 'dotenv';
import fetch from 'node-fetch';
import { createClient } from '@supabase/supabase-js';

dotenv.config({ path: '.env.local' });

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434';

const faqs = [
  {
    question: 'What services does kr8v.agency offer?',
    answer:
      'We specialize in React.js development, React Native app development, Node.js backend, headless CMS integration, website design & development (often in 4 weeks), e-commerce solutions, AR/VR experiences, and creative branding.',
  },
  {
    question: 'How long does a typical website project take?',
    answer:
      'Our standard website design and development package is delivered in 4 weeks, focusing on results-oriented experiences to boost retention and leads.',
  },
  {
    question: 'What is the minimum project size?',
    answer:
      'Our minimum project size is $5,000+, allowing us to deliver high-quality, custom digital solutions with measurable impact.',
  },
  {
    question: 'What is your hourly rate?',
    answer:
      'Our hourly rate ranges from $50-$99/hr depending on the scope, technology, and team involvement.',
  },
  {
    question: 'Do you offer refunds?',
    answer:
      'We offer refunds or adjustments within the first 14 days of project kickoff if mutual agreement cannot be reached on scope. After that, work is milestone-based and non-refundable.',
  },
  {
    question: 'How can I schedule a call with the team?',
    answer:
      "Click the 'Schedule a call' button on our homepage or email khan@kr8v.agency / contact@kr8v.agency to book a discovery call.",
  },
  {
    question: 'What technologies do you use for mobile apps?',
    answer:
      'We primarily use React Native for cross-platform mobile apps, delivering native-like performance for iOS and Android from a single codebase.',
  },
  {
    question: 'Do you provide ongoing maintenance after launch?',
    answer:
      'Yes, we offer optional monthly maintenance & support packages to handle updates, security, performance monitoring, and new feature additions.',
  },
  {
    question: 'Can you integrate a headless CMS?',
    answer:
      'Absolutely - we specialize in headless CMS integrations (e.g., Strapi, Sanity, Contentful) with React.js frontends for flexible, fast, and scalable content management.',
  },
  {
    question: 'What is your process for starting a project?',
    answer:
      '1. Discovery call → 2. Proposal & scope → 3. Contract & deposit → 4. Kickoff & design → 5. Development → 6. Testing & revisions → 7. Launch → 8. Optional support.',
  },
  {
    question: 'Do you work with international clients?',
    answer:
      'Yes, we collaborate with clients worldwide and handle projects remotely with clear communication via tools like Slack, Notion, and Zoom.',
  },
  {
    question: 'How do I request a quote?',
    answer:
      "Fill out the contact form on our website, email contact@kr8v.agency with project details, or schedule a call - we'll respond within 24-48 hours.",
  },
  {
    question: 'What file formats do you deliver for branding assets?',
    answer:
      'We provide full brand packages including vector files (.AI, .EPS, .SVG), web formats (.PNG, .JPG, .WebP), brand guidelines PDF, and source files as agreed.',
  },
  {
    question: 'Can you help with AR/VR experiences?',
    answer:
      'Yes, we build custom AR/VR web and mobile experiences using tools like Three.js, WebXR, Unity, and React Three Fiber.',
  },
  {
    question: 'Do you offer e-commerce development?',
    answer:
      'Yes - we build custom e-commerce platforms using React.js + Node.js, Shopify headless, or WooCommerce/Headless integrations.',
  },
  {
    question: 'How do payments work?',
    answer:
      'We use milestone-based payments: usually 30-40% upfront, 30-40% on design/dev milestones, and balance on launch. We accept bank transfer, PayPal, and Wise.',
  },
  {
    question: 'Who owns the code and designs after project completion?',
    answer:
      'Upon final payment, you receive full ownership of the source code, designs, and intellectual property (unless otherwise specified in the contract).',
  },
  {
    question: 'Can I see your portfolio?',
    answer:
      'Our latest work is showcased on the kr8v.agency website. For private/NDA projects, we can share relevant case studies during a call.',
  },
  {
    question: 'What is your revision policy?',
    answer:
      'We include 2 rounds of major revisions and unlimited minor changes within the agreed scope. Additional revisions are billed hourly.',
  },
  {
    question: 'Do you sign NDAs?',
    answer:
      'Yes, we happily sign NDAs before any detailed discussions or sharing of sensitive information.',
  },
  {
    question: 'How do you handle hosting and deployment?',
    answer:
      'We recommend and set up hosting (Vercel, Netlify, AWS, etc.), configure CI/CD, domains, and SSL - this is usually included in the project scope.',
  },
  {
    question: 'Can you redesign an existing website?',
    answer:
      'Yes, we frequently handle redesigns and migrations, modernizing legacy sites to React-based, high-performance experiences.',
  },
  {
    question: 'What communication tools do you use?',
    answer:
      'We primarily use Slack for daily updates, Notion/ClickUp for project management, Figma for design, and Loom for async video updates.',
  },
  {
    question: 'Are your websites mobile-responsive?',
    answer:
      'All websites we build are fully responsive and optimized for mobile, tablet, and desktop with a mobile-first approach.',
  },
  {
    question: 'Do you offer SEO services?',
    answer:
      'Yes - we implement on-page SEO best practices, clean URLs, fast performance, schema markup, and can coordinate with SEO specialists.',
  },
  {
    question: 'How fast can you start a project?',
    answer:
      'Once we agree on scope and receive the deposit, we can usually start within 3-7 business days, depending on current capacity.',
  },
  {
    question: 'Do you provide analytics integration?',
    answer:
      'Yes - we set up Google Analytics 4, Tag Manager, Hotjar, or custom tracking pixels as part of most projects.',
  },
  {
    question: 'Can you build custom animations?',
    answer:
      'Yes, we create smooth, performant animations using Framer Motion, GSAP, or Three.js for engaging user experiences.',
  },
  {
    question: 'What is your availability for 2026 projects?',
    answer:
      'We book projects on a first-come basis. Contact us for current availability and to reserve a slot.',
  },
  {
    question: 'Do you offer white-label services?',
    answer:
      'Yes, we provide white-label development and design for agencies looking to scale their offerings.',
  },
  {
    question: 'How do I access project files during development?',
    answer:
      'We share progress via Figma for designs and Git repositories (private) for code, with regular demo links.',
  },
  {
    question: 'Can you migrate my existing site to headless architecture?',
    answer:
      'Yes - we specialize in headless migrations for better performance, scalability, and content flexibility.',
  },
  {
    question: 'What makes your 4-week website package special?',
    answer:
      "It's a streamlined, focused process delivering a high-conversion site with modern design, fast performance, and lead-generation features.",
  },
  {
    question: 'Do you work with startups?',
    answer:
      'Absolutely - many of our clients are startups and scale-ups. We help turn MVPs into polished products.',
  },
  {
    question: 'How do I report a bug after launch?',
    answer:
      'Email support@kr8v.agency (or your dedicated contact) with screenshots/details. Bugs within warranty period are fixed free of charge.',
  },
  {
    question: 'Can you create 3D web experiences?',
    answer:
      'Yes - using Three.js and React Three Fiber, we build immersive 3D product viewers, factory tours, and interactive worlds.',
  },
  {
    question: 'Do you provide brand strategy?',
    answer:
      'While our core is digital execution, we collaborate on positioning, messaging, and visual identity as part of branding projects.',
  },
  {
    question: 'What is your team size?',
    answer:
      'We are a boutique team of 2-9 experts, allowing personalized attention and fast decision-making.',
  },
  {
    question: 'Can I pay in installments?',
    answer:
      'Yes - we structure payments around project milestones for your cash flow convenience.',
  },
  {
    question: 'Do you offer performance optimization?',
    answer:
      'Yes - Lighthouse scores 90+ are our standard target, with image optimization, lazy loading, code splitting, and CDN usage.',
  },
  {
    question: 'How do I update content after handover?',
    answer:
      'If using a headless CMS, you edit via its dashboard. We provide training/videos. For static sites, we offer optional update packages.',
  },
  {
    question: 'Can you build SaaS applications?',
    answer:
      'Yes - we develop full-stack SaaS products with React frontend, Node.js backend, authentication, payments, and scalable architecture.',
  },
  {
    question: 'Do you attend client meetings in person?',
    answer:
      'We are primarily remote but can arrange in-person meetings in Lahore or nearby if required and feasible.',
  },
  {
    question: 'What is your cancellation policy?',
    answer:
      'Cancellation before kickoff incurs no fee (deposit refunded minus any incurred costs). Mid-project cancellation follows milestone work completed.',
  },
  {
    question: 'Can you integrate third-party APIs?',
    answer:
      'Yes - payment gateways (Stripe, PayPal), CRMs, analytics, maps, calendars, and custom APIs are all within our expertise.',
  },
  {
    question: 'How do you ensure project security?',
    answer:
      'We follow OWASP best practices, use HTTPS, secure auth (JWT/OAuth), environment variables, and regular dependency scans.',
  },
  {
    question: 'Do you offer video/animation production?',
    answer:
      'We focus on interactive digital products but partner for motion graphics or explainer videos when needed for projects.',
  },
  {
    question: 'How can I stay updated on my project?',
    answer:
      'We send weekly status updates via email/Slack, host bi-weekly calls, and maintain a shared project board.',
  },
];

async function getEmbedding(text) {
  const res = await fetch(`${OLLAMA_URL}/api/embed`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'nomic-embed-text',
      input: text,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Ollama failed: ${res.status} – ${errText}`);
  }

  const data = await res.json();

  if (
    !data.embeddings ||
    !Array.isArray(data.embeddings) ||
    data.embeddings.length === 0
  ) {
    console.dir(data, { depth: null });
    throw new Error('No embeddings returned from Ollama');
  }

  return data.embeddings[0]; // single input → first array
}

async function main() {
  for (const faq of faqs) {
    try {
      const textToEmbed = `${faq.question}\n${faq.answer}`; // ← better semantic match
      const embedding = await getEmbedding(textToEmbed);

      const { error } = await supabase
        .from('faqs')
        .insert([{ question: faq.question, answer: faq.answer, embedding }]);

      if (error) {
        console.error('Supabase insert error:', error.message);
      } else {
        console.log('Inserted:', faq.question);
      }
    } catch (err) {
      console.error('Failed for:', faq.question, err);
    }
  }
}

main().catch(console.error);
