import { type FlowerType } from '@/components/ui/flower-decorations';

export type ServiceTone =
  | 'emerald'
  | 'violet'
  | 'sky'
  | 'rose'
  | 'amber'
  | 'teal'
  | 'indigo'
  | 'orange';

export type ServiceBentoLayout = 'wide' | 'tall' | 'standard';

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  categoryLabel: string;
  icon: string; // Lucide icon name
  flower: FlowerType;
  tone: ServiceTone;
  bentoLayout: ServiceBentoLayout;
  highlights?: string[];
  ctaText?: string;
  ctaLink?: string;
  hasExternalAction?: boolean;
}

export const servicesConfig = {
  title: 'Our Services',
  description:
    'Comprehensive mental health and wellness solutions tailored to your unique journey.',
  services: [
    {
      id: 'individual-therapy',
      title: 'Individual Therapy',
      shortDescription: 'One-on-one sessions for personal growth and healing',
      fullDescription:
        "Personalized therapeutic sessions designed to help you navigate life's challenges, overcome obstacles, and achieve emotional wellness. Our evidence-based approach creates a safe space for deep healing and personal transformation.",
      categoryLabel: 'Individual Care',
      icon: 'User',
      flower: 'lotus',
      tone: 'emerald',
      bentoLayout: 'wide',
      highlights: [
        'One-on-one sessions',
        'Evidence-based',
        'Emotional wellness',
      ],
      ctaText: 'Schedule Session',
      ctaLink: '#contact',
    },
    {
      id: 'anxiety-management',
      title: 'Anxiety Management',
      shortDescription: 'Evidence-based techniques for anxiety relief',
      fullDescription:
        'Comprehensive anxiety treatment using proven therapeutic techniques. Learn coping strategies, breathing exercises, and mindfulness practices to manage anxiety symptoms and regain control of your daily life.',
      categoryLabel: 'Individual Care',
      icon: 'Shield',
      flower: 'lavender',
      tone: 'violet',
      bentoLayout: 'tall',
      highlights: [
        'Coping strategies',
        'Breathing exercises',
        'Mindfulness practices',
      ],
      ctaText: 'Start Healing',
      ctaLink: '#contact',
    },
    {
      id: 'stress-management',
      title: 'Stress Management',
      shortDescription: 'Practical tools for managing daily stress',
      fullDescription:
        "Learn effective stress management techniques and build resilience for life's challenges. Our practical approach combines relaxation techniques, lifestyle changes, and coping strategies for sustainable stress relief.",
      categoryLabel: 'Individual Care',
      icon: 'Zap',
      flower: 'chamomile',
      tone: 'sky',
      bentoLayout: 'standard',
      ctaText: 'Reduce Stress',
      ctaLink: '#contact',
    },
    {
      id: 'couples-counseling',
      title: 'Couples Counseling',
      shortDescription: 'Strengthen relationships and improve communication',
      fullDescription:
        'Professional guidance to help couples rebuild trust, enhance communication, and create deeper connections. Whether facing challenges or seeking to strengthen your bond, we provide tools for lasting relationship success.',
      categoryLabel: 'Relationships',
      icon: 'Heart',
      flower: 'rose',
      tone: 'rose',
      bentoLayout: 'standard',
      ctaText: 'Book Consultation',
      ctaLink: '#contact',
    },
    {
      id: 'family-therapy',
      title: 'Family Therapy',
      shortDescription: 'Healing family dynamics and relationships',
      fullDescription:
        'Specialized family therapy to address complex family dynamics, improve communication, and strengthen familial bonds. Create a harmonious home environment where every family member feels heard and valued.',
      categoryLabel: 'Relationships',
      icon: 'House',
      flower: 'sunflower',
      tone: 'amber',
      bentoLayout: 'standard',
      ctaText: 'Restore Harmony',
      ctaLink: '#contact',
    },
    {
      id: 'group-therapy',
      title: 'Group Therapy',
      shortDescription: 'Healing through shared experiences and community',
      fullDescription:
        'Connect with others facing similar challenges in a supportive group environment. Our facilitated group sessions provide peer support, shared learning, and the healing power of community connection.',
      categoryLabel: 'Community',
      icon: 'Users',
      flower: 'marigold',
      tone: 'orange',
      bentoLayout: 'standard',
      ctaText: 'Join Groups',
      ctaLink: '#contact',
    },
    {
      id: 'career-counseling',
      title: 'Career Counseling',
      shortDescription: 'Navigate career transitions and professional growth',
      fullDescription:
        'Expert guidance for career decisions, professional development, and workplace challenges. From career changes to skill development, we help you align your professional path with your personal values and goals.',
      categoryLabel: 'Career & Guidance',
      icon: 'Briefcase',
      flower: 'lily',
      tone: 'indigo',
      bentoLayout: 'wide',
      highlights: [
        'EduMilestones Partner',
        'Career transitions',
        'Skill development',
      ],
      ctaText: 'Explore EduMilestones',
      ctaLink: 'https://amantran.edumilestones.com/',
      hasExternalAction: true,
    },
    {
      id: 'workshops',
      title: 'Workshops & Seminars',
      shortDescription: 'Educational programs for personal development',
      fullDescription:
        'Interactive workshops and seminars covering various aspects of mental health, personal development, and wellness. Perfect for organizations, schools, and community groups seeking to promote mental health awareness.',
      categoryLabel: 'Organizations',
      icon: 'GraduationCap',
      flower: 'blossom',
      tone: 'teal',
      bentoLayout: 'wide',
      highlights: ['Organizations', 'Schools', 'Community groups'],
      ctaText: 'Request a Workshop',
      ctaLink: '#contact',
    },
  ] satisfies Service[],
};

export type ServicesConfig = typeof servicesConfig;
