export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/service', children: true },
  { label: 'Career', to: '/career/career-openings' },
  { label: 'Offer', to: '/offer' },
  { label: 'Contact', to: '/contact' },
]

export const footerGroups = [
  { title: 'Company', links: [{ label: 'About', to: '/about' }, { label: 'Career', to: '/career/career-openings' }, { label: 'Contact', to: '/contact' }, { label: 'Growth & Monetisation Blueprint', to: '/offer' }] },
  { title: 'Get started', links: [{ label: 'Request a Growth Quote', to: '/quote' }, { label: 'Search arbitrage quote', to: '/searcharbitragesquote' }, { label: 'Social media quote', to: '/socialmediamarketingquote' }, { label: 'Monetisation quote', to: '/monetisationquote' }] },
  { title: 'Legal', links: [{ label: 'Privacy Policy', to: '/privacy-policy' }] },
]

export const process = [
  {
    "n": "01",
    "title": "Audit & Analysis",
    "text": "Comprehensive analysis of your current digital presence, competitors, and growth opportunities."
  },
  {
    "n": "02",
    "title": "Strategy Development",
    "text": "Custom growth strategy tailored to your business goals, target audience, and market position."
  },
  {
    "n": "03",
    "title": "Implementation",
    "text": "Rapid deployment of campaigns across all channels with continuous optimization and testing."
  },
  {
    "n": "04",
    "title": "Scale & Optimize",
    "text": "Continuous monitoring, optimization, and scaling to maximize ROI and sustainable growth."
  }
]

export const industries = [
  { name: 'Publishers and content sites', text: 'Traffic acquisition and ad-stack tuning for editorial and niche sites.' },
  { name: 'E-commerce', text: 'Paid and organic acquisition with conversion work on product and category pages.' },
  { name: 'Apps and software', text: 'Install and sign-up campaigns, plus in-app and web monetisation planning.' },
  { name: 'Education and training', text: 'Lead generation and content programmes for course and programme providers.' },
  { name: 'Local and professional services', text: 'Search-led enquiry generation with simple, trackable funnels.' },
  { name: 'Finance and insurance content', text: 'Policy-minded content and search programmes that respect strict ad rules.' },
]

export const features = [
  {
    "icon": "Activity",
    "title": "Paid Media",
    "text": "ROAS‑driven campaigns on Google, Meta and LinkedIn with continuous creative testing."
  },
  {
    "icon": "Eye",
    "title": "SEO Growth",
    "text": "Technical fixes, topical maps and content velocity to capture high‑intent demand."
  },
  {
    "icon": "FlaskConical",
    "title": "CRO & Experimentation",
    "text": "A/B tests, funnel analysis and UX improvements for higher conversion rates."
  },
  {
    "icon": "ShieldCheck",
    "title": "Affiliate Monetisation",
    "text": "Partner sourcing, payout optimization and tracking to add incremental revenue."
  }
]

export const whyUs = [
  {
    "title": "Expert Team",
    "text": "Our certified digital marketing experts bring years of experience and proven strategies to every project, ensuring maximum ROI."
  },
  {
    "title": "Fast Results",
    "text": "We understand the importance of speed in digital marketing. Our optimized processes deliver measurable results within 30 days."
  },
  {
    "title": "24/7 Support",
    "text": "Our dedicated support team is always available to help you optimize campaigns, troubleshoot issues, and maximize performance."
  }
]

export const faqs = [
  {
    "q": "How long does a typical project take?",
    "a": "Project timelines vary depending on complexity and scope. Simple websites typically take 2-4 weeks, while complex applications can take 3-6 months. We provide detailed timelines during the planning phase."
  },
  {
    "q": "Do you provide ongoing support?",
    "a": "Yes, we offer comprehensive maintenance and support packages to keep your solution running smoothly and up-to-date with the latest technologies."
  },
  {
    "q": "What technologies do you use?",
    "a": "We use modern, industry-standard technologies including React, Node.js, Python, AWS, and more. We choose the best technology stack for each specific project."
  },
  {
    "q": "How fast can we see results?",
    "a": "Quick wins typically appear within 2–4 weeks via CRO and creative testing, while SEO compounds over 8–12 weeks."
  },
  {
    "q": "Do you work with existing teams?",
    "a": "Yes. We can act as your full growth squad or embed with your marketing and engineering teams."
  },
  {
    "q": "How do you measure success?",
    "a": "We align on north-star KPIs (ROAS, CAC/LTV, revenue per visitor) and build dashboards for transparent reporting."
  }
]

export const aboutValues = [
  {
    "title": "Performance-Driven",
    "text": "We focus on measurable results and ROI-driven strategies that deliver real business value"
  },
  {
    "title": "Data Intelligence",
    "text": "We leverage advanced analytics and AI to make informed decisions and optimize campaigns"
  },
  {
    "title": "Innovation First",
    "text": "We embrace cutting-edge technologies and creative solutions to stay ahead of the curve"
  },
  {
    "title": "Transparency",
    "text": "We maintain complete transparency in our processes, reporting, and client relationships"
  }
]

export const engagementModels = [
  {
    "name": "Starter",
    "text": "$1,499/mo; Account setup; 3 experiments/mo; Monthly reporting"
  },
  {
    "name": "Growth",
    "text": "$3,999/mo; Multi-channel ads; 6 experiments/mo; Weekly reporting"
  },
  {
    "name": "Scale",
    "text": "Custom; 7-figure budgets; Advanced attribution; Dedicated squad"
  }
]

export const comparison = {
  head: ['Area', 'Typical approach', 'The Adnexivo approach'],
  rows: [
    ['Tracking', 'Added after launch, if at all', 'Specified and verified before spend scales'],
    ['Reporting', 'Platform screenshots and totals', 'Joined data with written reasoning'],
    ['Testing', 'Several changes at once', 'One lever at a time, with a hypothesis'],
    ['Decisions', 'Defend the campaign', 'Keep, fix or pause on evidence'],
    ['Handover', 'Knowledge stays with the agency', 'Specs and playbooks your team keeps'],
  ],
}

export const snippet = [
  { c: '# adnexivo.measurement.yml  (illustrative example)', k: 'comment' },
  { c: 'stack:' },
  { c: '  sources:    [search, social, direct, referral]' },
  { c: '  join_keys:  [click_id, session_id, utm_campaign]' },
  { c: 'rules:' },
  { c: '  naming:     lowercase-hyphen   # one convention' },
  { c: '  tests:      one_lever_per_test' },
  { c: '  review:     weekly' },
  { c: 'status: ready_for_spend   # only when tracking verified', k: 'status' },
]

export const contactFaqs = [
  {
    "q": "How long does a typical project take?",
    "a": "Project timelines vary depending on complexity and scope. Simple websites typically take 2-4 weeks, while complex applications can take 3-6 months. We provide detailed timelines during the planning phase."
  },
  {
    "q": "Do you provide ongoing support?",
    "a": "Yes, we offer comprehensive maintenance and support packages to keep your solution running smoothly and up-to-date with the latest technologies."
  },
  {
    "q": "What technologies do you use?",
    "a": "We use modern, industry-standard technologies including React, Node.js, Python, AWS, and more. We choose the best technology stack for each specific project."
  }
]

export const offerFaqs = [
  {
    "q": "How fast can we see results?",
    "a": "Quick wins typically appear within 2–4 weeks via CRO and creative testing, while SEO compounds over 8–12 weeks."
  },
  {
    "q": "Do you work with existing teams?",
    "a": "Yes. We can act as your full growth squad or embed with your marketing and engineering teams."
  },
  {
    "q": "How do you measure success?",
    "a": "We align on north-star KPIs (ROAS, CAC/LTV, revenue per visitor) and build dashboards for transparent reporting."
  }
]

export const footerServices = ['Digital Marketing Strategy', 'SEO & Content Marketing', 'Paid Ads (Google/Facebook)', 'Conversion Rate Optimization', 'Affiliate Monetisation', 'Analytics & Tracking']
