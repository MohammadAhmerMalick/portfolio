import autorentMockup from '@/assets/projects/autorent-mockup.png'
import poolasterMockup from '@/assets/projects/poolaster-mockup.png'
import serviceMyCarMockup from '@/assets/projects/service-my-car-mockup.png'
import { site } from '@/lib/site'

export const resumePath = '/resume-mohammad-ahmer-malick.pdf'

export const me = {
  lastName: 'Malick',
  middleName: 'Ahmer',
} as const

export const hero = {
  availability: 'Immediately available',
  greeting: "Hello 👋, I'm",
  location: 'Open to opportunities worldwide',
  summary:
    'Hire a full-stack engineer who can take your product from Figma to production. 7+ years with React, Next.js, and Node.js, open to opportunities worldwide.',
} as const

export {
  heroTechnologyKeys,
  skillGroups,
  technologies,
} from '@/lib/technologies'

export const services = [
  {
    description:
      'You get a complete web app, from booking flows to payments and CMS. I built AutoRent this way.',
    title: 'Launch your product from scratch',
  },
  {
    description:
      'I find what slows your pages down and fix it. On AutoRent, Core Web Vitals went from ~40% to ~91%, with an SEO score of 100%.',
    title: 'Make your site faster',
  },
  {
    description:
      'Hand me your Figma files and get responsive, production-ready Next.js or Nuxt pages.',
    title: 'Turn your designs into a real product',
  },
  {
    description:
      'Dashboards and CRM workflows that take over repetitive tasks. One I built removed 40% of a manual email-marketing workflow.',
    title: 'Cut your team’s manual work',
  },
  {
    description:
      'Multi-language routing, local payment providers, and market-specific logic, so one codebase can serve several countries.',
    title: 'Expand into new markets',
  },
  {
    description:
      'Move an ageing codebase to React, Vue.js, or Next.js, so it is easier for your team to maintain.',
    title: 'Modernize your legacy app',
  },
] as const

export const stats = [
  { label: 'Years of experience', value: '7+' },
  {
    label: 'Markets: UAE, Oman, UK, Qatar',
    value: '4',
  },
  { label: 'Core Web Vitals', value: '~91%' },
  { label: 'Projects shipped', value: '[PROJECTS SHIPPED]' },
] as const

export const projects = [
  {
    description:
      'Multi-country car rental platform built from scratch with Next.js 15, React 19, TypeScript, and Tailwind. Lighthouse and Core Web Vitals improved from ~40% to ~91%, and the SEO score reached 100%.',
    featured: true,
    href: 'https://autorent-me.com',
    image: autorentMockup,
    name: 'AutoRent',
    stack: [
      { icon: 'nextjs', label: 'Next.js' },
      { icon: 'typescript', label: 'TypeScript' },
      { icon: 'react', label: 'React' },
      { icon: 'tailwindcss', label: 'Tailwind CSS' },
    ],
  },
  {
    description:
      'Enterprise car servicing platform across the UAE, Oman, the UK, and Qatar, with a real-time service tracking dashboard, document management, and CRM workflows.',
    featured: true,
    href: 'https://servicemycar.com',
    image: serviceMyCarMockup,
    name: 'ServiceMyCar.com',
    stack: [
      { icon: 'nextjs', label: 'Next.js' },
      { icon: 'react', label: 'React' },
      { icon: 'laravel', label: 'Laravel' },
      { icon: 'coolicons:database', label: 'SQL' },
    ],
  },
  {
    description:
      'Italian canteen platform with student and player ordering, a stipend credit wallet, and an admin dashboard for orders, the menu, and account approvals.',
    featured: true,
    href: 'https://poolaster.com',
    image: poolasterMockup,
    name: 'Poolaster',
    stack: [
      { icon: 'nextjs', label: 'Next.js' },
      { icon: 'typescript', label: 'TypeScript' },
      { icon: 'react', label: 'React' },
      { icon: 'postgresql', label: 'PostgreSQL' },
    ],
  },
] as const

export const featuredProjects = projects.filter((project) => project.featured)

export const experience = [
  {
    bullets: [
      'Built AutoRent (autorent-me.com) from scratch, a multi-country car rental web application using Next.js 15, React 19, TypeScript, and Tailwind, with multi-step booking, OTP auth, coupons/offers, Google Maps, CMS content, and region-specific market logic.',
      'Architected a multi-step booking flow using Server Actions, TanStack React Query, and Zustand, managing complex server/client state across search, vehicle selection, add-ons, checkout, and payment stages.',
      'Integrated multi-gateway payment systems with secure redirect and callback flows, enabling market-specific provider support across GCC and international markets, plus locale-aware routing.',
      'Engineered locale-aware routing and i18n configurations for seamless multi-country rollouts.',
      'Architected and built an interactive real-time dashboard for service tracking, document uploads, and in-platform customer support chat.',
      'Automated CRM workflows, reducing manual effort and improving service lifecycle visibility across multiple departments.',
      'Architected a modular, component-based automobile e-commerce platform featuring reusable UI components and API-driven catalogue flows, improving development velocity and maintainability.',
      'Led cross-functional code review initiatives, enforcing rigorous security standards and coding best practices to minimise software vulnerabilities.',
      'Improved Lighthouse and Core Web Vitals performance from ~40% to ~91%, and SEO score to 100%.',
    ],
    company: 'Service My Car',
    dates: 'Jan 2023 – Jul 2026',
    location: 'Dubai, UAE',
    mark: 'SM',
    role: 'Full Stack Developer',
  },
  {
    bullets: [
      'Designed and developed SaaS applications using Next.js, Nuxt, and Tailwind CSS for international clients.',
      'Transformed Figma prototypes into production-ready Next.js and Nuxt applications, collaborating directly with product and design leads.',
      'Managed multiple concurrent projects under tight deadlines while maintaining code quality and design fidelity.',
      'Debugged and refactored legacy applications, migrating them to modern frameworks and improving maintainability.',
    ],
    company: 'Denovers',
    dates: 'Dec 2021 – Dec 2022',
    location: 'Remote International',
    mark: 'D',
    role: 'Full Stack Developer',
  },
  {
    bullets: [
      'Re-engineered existing projects using modern libraries (React, Vue.js) to replace legacy implementations and ensure cross-browser compatibility across Chrome, Safari, Firefox, and Edge.',
      'Converted Figma and PSD designs into fully functioning, responsive React and vanilla JavaScript applications.',
      'Integrated third-party APIs into existing React and JavaScript applications to extend application functionality.',
      'Created custom SVG and Lottie micro-interactions in Adobe After Effects to enhance user engagement and perceived performance in client applications.',
    ],
    company: 'Phoenix Technologies',
    dates: 'May 2021 – Nov 2021',
    location: 'Pakistan',
    mark: 'P',
    role: 'Front End Developer',
  },
  {
    bullets: [
      'Developed an automation dashboard for email marketing campaigns, eliminating manual workflows by 40% and delivering consistent, predictable campaign outcomes.',
      'Redesigned and maintained multiple web projects while managing deployment, hosting and email infrastructure across the application lifecycle.',
      'Managed and updated the company’s WordPress and WooCommerce websites, configuring key plugins for additional functionality and ensuring mobile-first, responsive designs across all devices.',
    ],
    company: 'Bizz World Communications',
    dates: 'Aug 2019 – Jan 2021',
    location: 'Pakistan',
    mark: 'B',
    role: 'Web Developer',
  },
] as const

export const contact = {
  email: site.email,
  gist: site.gist,
  github: site.github,
  linkedin: 'https://www.linkedin.com/in/mohammadahmermalick',
  phoneDisplay: site.telephone,
  phoneHref: `tel:${site.telephone}`,
  whatsappHref: `https://wa.me/${site.telephone.replace(/\D/g, '')}`,
} as const

export const contactChannels = [
  {
    detail: contact.email,
    external: false,
    href: `mailto:${contact.email}`,
    icon: 'coolicons:mail',
    label: 'Email',
  },
  {
    detail: contact.phoneDisplay,
    external: true,
    href: contact.whatsappHref,
    icon: 'coolicons:whatsapp',
    label: 'WhatsApp',
  },
  {
    detail: contact.phoneDisplay,
    external: false,
    href: contact.phoneHref,
    icon: 'coolicons:phone-call',
    label: 'Call',
  },
  {
    detail: 'mohammadahmermalick',
    external: true,
    href: contact.linkedin,
    icon: 'coolicons:linkedin',
    label: 'LinkedIn',
  },
  {
    detail: 'MohammadAhmerMalick',
    external: true,
    href: contact.github,
    icon: 'coolicons:github',
    label: 'GitHub',
  },
] as const

export const quickContactLinks = [
  ...contactChannels,
  {
    external: true,
    href: contact.gist,
    icon: 'coolicons:file-code',
    label: 'GitHub Gist',
  },
  {
    external: false,
    href: '/#contact',
    icon: 'coolicons:chat',
    label: 'Contact',
  },
] as const
