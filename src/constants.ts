/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Slide, Service, Project, TeamMember, Testimonial } from './types';

export const HERO_SLIDES: Slide[] = [
  {
    id: '1',
    title: 'Coca Cola Olympic Torch Run in Atlanta',
    subtitle: 'We produced Coca Cola’s Olympic Torch Run in Atlanta, delivering multi-city coordination, complex logistics, and live event excellence.',
    image: '/assets/images/slide1.webp',
    ctaText: 'View Our Process',
    ctaLink: '/services'
  },
  {
    id: '2',
    title: 'Olympic Torch Arrival (Salt Lake City)',
    subtitle: 'We orchestrated the ceremonial arrival of the Olympic Torch into Salt Lake City, with precision planning, secure operations, and compelling storytelling at scale.',
    image: '/assets/images/slide2-salt-lake.jpg',
    ctaText: 'Explore Work',
    ctaLink: '/work'
  },
  {
    id: '3',
    title: 'Bespoke Client Activation',
    subtitle: 'Crafted a bespoke, invitation-only experience that prioritized atmosphere, narrative, and guest journey—turning a small audience into an enduring brand moment.',
    image: '/assets/images/slide3.jpg',
    ctaText: 'Meet The Team',
    ctaLink: '/team'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'strategic-experience-design',
    image: '/assets/images/Strategic-Experience-Design.jpg',
    title: 'Strategic Experience Design',
    description: 'We partner with clients to define purpose, audience, and impact—translating business objectives into compelling experiential narratives.'
  },
  {
    id: 'creative-direction-content',
    image: '/assets/images/Creative-Direction-Content.jpg',
    title: 'Creative Direction & Content',
    description: 'Our in-house creative leadership ensures that design, messaging, and visual language are consistent, elevated, and unmistakably on brand.'
  },
  {
    id: 'production-event-orchestration',
    image: '/assets/images/Production-Event-Orchestration.jpg',
    title: 'Production & Event Orchestration',
    description: 'We manage every operational detail required to execute complex experiences flawlessly—locally, nationally, or globally.'
  },
  {
    id: 'sourcing-manufacturing',
    image: '/assets/images/Sourcing-Manufacturing.jpg',
    title: 'Sourcing & Manufacturing',
    description: 'Our global infrastructure enables us to source, build, and deliver with speed, efficiency, and cost control without compromising quality.'
  },
  {
    id: 'print-merchandise',
    image: '/assets/images/Print-Merchandise-Assets.jpg',
    title: 'Print & Merchandise Assets',
    description: 'We oversee the production of all physical touchpoints, from refined collateral to large-scale branded environments.'
  },
  {
    id: 'experiential-marketing',
    image: '/assets/images/Experiential-Marketing.jpg',
    title: 'Experiential Marketing',
    description: 'We create moments that connect brands to people in meaningful, memorable ways—experiences designed to be felt.'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'lumina',
    title: 'Lumina Smart Hub',
    category: 'Product Design',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80',
    description: 'A unified smart home control system for luxury residential developments.',
    client: 'Lumina Tech',
    challenge: 'The client needed a way to consolidate 20+ smart home devices into a single intuitive interface.',
    solution: 'We built a cross-platform application with architectural hierarchy and real-time feedback loops.',
    results: ['45% increase in user retention', '98% positive user feedback', 'Awarded "UI of the Year" 2025']
  },
  {
    id: 'nexus',
    title: 'Nexus Fintech',
    category: 'Fintech',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
    description: 'Reimaging digital banking for the next generation of investors.',
    client: 'Nexus Global',
    challenge: 'Complex financial data was overwhelming users and leading to high drop-off rates during trading.',
    solution: 'Designed a minimalist dashboard with clear hierarchy and progressive disclosure of advanced features.',
    results: ['200% growth in active traders', '$1.2B processed in first year', 'Zero security breaches reported']
  },
  {
    id: 'ethos',
    title: 'Ethos Healthcare',
    category: 'Healthcare',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    description: 'Telemedicine platform bridging the gap between rural patients and specialists.',
    client: 'Ethos Health',
    challenge: 'Low-bandwidth environments were causing video failures and patient frustration.',
    solution: 'Implemented a lightweight WebRTC solution with adaptive bitrate and offline-first capabilities.',
    results: ['Connected 50,000+ rural patients', 'Average wait time reduced by 60%', 'Certified HIPPA compliant']
  }
];

export const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Jamie Wright',
    role: 'Founder',
    bio: 'Visionary leader with 30+ years experience in leading marketing initiatives and defining experiential excellence.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    socials: { linkedin: '#', twitter: '#' }
  },
  {
    id: '2',
    name: 'Marcus Thorne',
    role: 'Director of Production',
    bio: 'Expert in global sourcing and operational excellence, ensuring flawless execution at any scale.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
    socials: { linkedin: '#', twitter: '#' }
  },
  {
    id: '3',
    name: 'Sarah Jenkins',
    role: 'Creative Director',
    bio: 'Design lead focused on brand alignment and immersive storytelling through spatial systems.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    socials: { linkedin: '#', twitter: '#' }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Major League Baseball',
    role: 'Partner',
    company: 'Major League Baseball',
    content: 'Since 2004, following the production of Major League Baseball’s All-Star Game in Houston, The Wright Touch has been our trusted partner for all experiential and event-related needs whenever MLB is in the city. From World Series activations to high-profile after-party events, their team consistently delivers seamless execution, operational excellence, and an unmatched understanding of large-scale production.',
    image: 'https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: '2',
    name: 'Haven Revere',
    role: 'General Manager',
    company: 'Coca-Cola North America Olympic Group',
    content: 'The Wright Touch understands the uncompromising standard of quality expected by Coca-Cola. They consistently deliver above and beyond—even in the most challenging environments. I consider them one of the finest agencies I have worked with in my career. They are service-driven, quality-focused, and fair in their business practices. When the Coca-Cola trademark is on the line, I call The Wright Touch.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: '3',
    name: 'JoAnne Pinkett',
    role: 'Senior Vice President of Fundraising',
    company: 'Saint Luke’s Episcopal Health Charities',
    content: 'Thank you for your exceptional guidance and expert execution. It is always a pleasure to work with The Wright Touch. The results we have achieved together speak volumes—and if they are any indication of what lies ahead, I am genuinely excited for what the future holds.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80'
  }
];
