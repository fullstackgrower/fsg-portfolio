import type { SiteConfig } from '@/types'

export const siteConfig: SiteConfig = {
  // Core identity
  name: 'Full Stack Growers Team',
  title: 'Full Stack Growers Team - Sustainable Living & Technology',
  description:
    'Exploring the intersection of sustainable agriculture, smart home technology, and hands-on building projects.',
  url: 'https://your-domain.com',

  // Author info
  author: {
    name: 'Full Stack Growers Team',
    email: 'hello@your-domain.com',
    bio: 'Building a sustainable future, one project at a time.',
    tag: '✨ Conceived, architected, and curated by a human developer. 🤖 Nurtured through the orchestrated intelligence of Claude, Gemini, and GPT.',
  },

  
  // Navigation
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Articles', href: '/articles' },
    { label: 'Projects', href: '/projects' },
    { label: 'About', href: '/about' },
  ],

  // Content categories
  categories: [
    {
      slug: 'gardening',
      label: 'Gardening',
      description: 'Growing food, soil health, and garden design',
      icon: 'Flower2',
    },
    {
      slug: 'beekeeping',
      label: 'Beekeeping',
      description: 'Hive management, honey production, and pollinator health',
      icon: 'Bug',
    },
    {
      slug: 'technology',
      label: 'Technology',
      description: 'IoT sensors, automation, and smart home projects',
      icon: 'Cpu',
    },
    {
      slug: 'sustainability',
      label: 'Sustainability',
      description: 'Energy efficiency, composting, and eco-friendly practices',
      icon: 'Leaf',
    },
    {
      slug: 'building',
      label: 'Building',
      description: 'Construction, renovation, and DIY projects',
      icon: 'Hammer',
    },
  ],

  // Social links
  social: {
    github: 'https://github.com/your-info',
    twitter: 'https://twitter.com/your-info',
    linkedin: 'https://linkedin.com/in/your-info',
    email: 'hello@your-domain.com',
    rss: false,
  },

  // Theme settings
  theme: {
    defaultTheme: 'forest',      // Options: 'earthy' | 'ocean' | 'forest' | 'sunset' | 'lavender' | 'slate'
    defaultMode: 'system',      // Options: 'light' | 'dark' | 'system'
    allowThemeSelection: false, // Set to true to let visitors change color themes
  },

  // Optional: Featured project highlight on homepage
  // Uncomment and customize to display a hero section above the projects list
  featuredProject: {
    title: 'The Full Stack Growers Ecosystem',
    description: 'Where sustainable agriculture meets smart technology — growing food, nurturing bees, and building a greener future through open-source innovation.',
    image: '/images/featured/fsg-ecosystem.png',
    href: '/projects',
  },
}