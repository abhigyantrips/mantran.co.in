import {
  type Service,
  type ServiceTone,
  servicesConfig,
} from '@/config/services';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Heart,
  House,
  type LucideIcon,
  Shield,
  User,
  Users,
  Zap,
} from 'lucide-react';

import Link from 'next/link';

import { cn } from '@/lib/utils';

import { FlowerDecoration } from '@/components/ui/flower-decorations';

const serviceIcons: Record<string, LucideIcon> = {
  User,
  Heart,
  Briefcase,
  Shield,
  Users,
  Home: House,
  House,
  Zap,
  GraduationCap,
};

interface ToneStyle {
  card: string;
  glow: string;
  iconWrap: string;
  badge: string;
  title: string;
  description: string;
  chip: string;
  chipDot: string;
  actionButton: string;
  flower: string;
}

const toneStyles: Record<ServiceTone, ToneStyle> = {
  emerald: {
    card: 'bg-gradient-to-br from-emerald-100/90 via-emerald-50/95 to-teal-100/60 border-emerald-200/80 hover:border-emerald-300/90 dark:from-emerald-950/75 dark:via-emerald-950/55 dark:to-teal-950/45 dark:border-emerald-800/60 dark:hover:border-emerald-700/80',
    glow: 'bg-emerald-300/35 dark:bg-emerald-500/15',
    iconWrap:
      'bg-white/70 border-emerald-950/10 text-emerald-800 dark:bg-white/10 dark:border-white/15 dark:text-emerald-200',
    badge:
      'bg-emerald-950/[0.06] text-emerald-900/80 dark:bg-white/10 dark:text-emerald-200/90',
    title: 'text-emerald-950 dark:text-emerald-50',
    description: 'text-emerald-950/75 dark:text-emerald-100/75',
    chip: 'bg-white/50 border-emerald-950/10 text-emerald-950/85 dark:bg-white/[0.07] dark:border-white/10 dark:text-emerald-100/90',
    chipDot: 'bg-emerald-600/70 dark:bg-emerald-300/80',
    actionButton:
      'bg-white/55 border-emerald-950/12 text-emerald-950 hover:bg-emerald-700 hover:border-emerald-700 active:bg-emerald-800 hover:text-white dark:bg-white/10 dark:border-white/15 dark:text-emerald-50 dark:hover:bg-emerald-600 dark:hover:border-emerald-600 dark:hover:text-white',
    flower:
      'text-emerald-700/20 group-hover:text-emerald-700/30 dark:text-emerald-300/18 dark:group-hover:text-emerald-300/28',
  },
  violet: {
    card: 'bg-gradient-to-br from-violet-100/90 via-violet-50/95 to-purple-100/60 border-violet-200/80 hover:border-violet-300/90 dark:from-violet-950/75 dark:via-violet-950/55 dark:to-purple-950/45 dark:border-violet-800/60 dark:hover:border-violet-700/80',
    glow: 'bg-violet-300/35 dark:bg-violet-500/15',
    iconWrap:
      'bg-white/70 border-violet-950/10 text-violet-800 dark:bg-white/10 dark:border-white/15 dark:text-violet-200',
    badge:
      'bg-violet-950/[0.06] text-violet-900/80 dark:bg-white/10 dark:text-violet-200/90',
    title: 'text-violet-950 dark:text-violet-50',
    description: 'text-violet-950/75 dark:text-violet-100/75',
    chip: 'bg-white/50 border-violet-950/10 text-violet-950/85 dark:bg-white/[0.07] dark:border-white/10 dark:text-violet-100/90',
    chipDot: 'bg-violet-600/70 dark:bg-violet-300/80',
    actionButton:
      'bg-white/55 border-violet-950/12 text-violet-950 hover:bg-violet-700 hover:border-violet-700 active:bg-violet-800 hover:text-white dark:bg-white/10 dark:border-white/15 dark:text-violet-50 dark:hover:bg-violet-600 dark:hover:border-violet-600 dark:hover:text-white',
    flower:
      'text-violet-700/20 group-hover:text-violet-700/30 dark:text-violet-300/18 dark:group-hover:text-violet-300/28',
  },
  sky: {
    card: 'bg-gradient-to-br from-sky-100/90 via-sky-50/95 to-cyan-100/60 border-sky-200/80 hover:border-sky-300/90 dark:from-sky-950/75 dark:via-sky-950/55 dark:to-cyan-950/45 dark:border-sky-800/60 dark:hover:border-sky-700/80',
    glow: 'bg-sky-300/35 dark:bg-sky-500/15',
    iconWrap:
      'bg-white/70 border-sky-950/10 text-sky-800 dark:bg-white/10 dark:border-white/15 dark:text-sky-200',
    badge:
      'bg-sky-950/[0.06] text-sky-900/80 dark:bg-white/10 dark:text-sky-200/90',
    title: 'text-sky-950 dark:text-sky-50',
    description: 'text-sky-950/75 dark:text-sky-100/75',
    chip: 'bg-white/50 border-sky-950/10 text-sky-950/85 dark:bg-white/[0.07] dark:border-white/10 dark:text-sky-100/90',
    chipDot: 'bg-sky-600/70 dark:bg-sky-300/80',
    actionButton:
      'bg-white/55 border-sky-950/12 text-sky-950 hover:bg-sky-700 hover:border-sky-700 active:bg-sky-800 hover:text-white dark:bg-white/10 dark:border-white/15 dark:text-sky-50 dark:hover:bg-sky-600 dark:hover:border-sky-600 dark:hover:text-white',
    flower:
      'text-sky-700/20 group-hover:text-sky-700/30 dark:text-sky-300/18 dark:group-hover:text-sky-300/28',
  },
  rose: {
    card: 'bg-gradient-to-br from-rose-100/90 via-rose-50/95 to-pink-100/60 border-rose-200/80 hover:border-rose-300/90 dark:from-rose-950/75 dark:via-rose-950/55 dark:to-pink-950/45 dark:border-rose-800/60 dark:hover:border-rose-700/80',
    glow: 'bg-rose-300/35 dark:bg-rose-500/15',
    iconWrap:
      'bg-white/70 border-rose-950/10 text-rose-800 dark:bg-white/10 dark:border-white/15 dark:text-rose-200',
    badge:
      'bg-rose-950/[0.06] text-rose-900/80 dark:bg-white/10 dark:text-rose-200/90',
    title: 'text-rose-950 dark:text-rose-50',
    description: 'text-rose-950/75 dark:text-rose-100/75',
    chip: 'bg-white/50 border-rose-950/10 text-rose-950/85 dark:bg-white/[0.07] dark:border-white/10 dark:text-rose-100/90',
    chipDot: 'bg-rose-600/70 dark:bg-rose-300/80',
    actionButton:
      'bg-white/55 border-rose-950/12 text-rose-950 hover:bg-rose-700 hover:border-rose-700 active:bg-rose-800 hover:text-white dark:bg-white/10 dark:border-white/15 dark:text-rose-50 dark:hover:bg-rose-600 dark:hover:border-rose-600 dark:hover:text-white',
    flower:
      'text-rose-700/20 group-hover:text-rose-700/30 dark:text-rose-300/18 dark:group-hover:text-rose-300/28',
  },
  amber: {
    card: 'bg-gradient-to-br from-amber-100/90 via-amber-50/95 to-yellow-100/60 border-amber-200/80 hover:border-amber-300/90 dark:from-amber-950/75 dark:via-amber-950/55 dark:to-yellow-950/45 dark:border-amber-800/60 dark:hover:border-amber-700/80',
    glow: 'bg-amber-300/35 dark:bg-amber-500/15',
    iconWrap:
      'bg-white/70 border-amber-950/10 text-amber-800 dark:bg-white/10 dark:border-white/15 dark:text-amber-200',
    badge:
      'bg-amber-950/[0.06] text-amber-900/80 dark:bg-white/10 dark:text-amber-200/90',
    title: 'text-amber-950 dark:text-amber-50',
    description: 'text-amber-950/75 dark:text-amber-100/75',
    chip: 'bg-white/50 border-amber-950/10 text-amber-950/85 dark:bg-white/[0.07] dark:border-white/10 dark:text-amber-100/90',
    chipDot: 'bg-amber-600/70 dark:bg-amber-300/80',
    actionButton:
      'bg-white/55 border-amber-950/12 text-amber-950 hover:bg-amber-700 hover:border-amber-700 active:bg-amber-800 hover:text-white dark:bg-white/10 dark:border-white/15 dark:text-amber-50 dark:hover:bg-amber-600 dark:hover:border-amber-600 dark:hover:text-white',
    flower:
      'text-amber-700/22 group-hover:text-amber-700/32 dark:text-amber-300/18 dark:group-hover:text-amber-300/28',
  },
  teal: {
    card: 'bg-gradient-to-br from-teal-100/90 via-teal-50/95 to-cyan-100/60 border-teal-200/80 hover:border-teal-300/90 dark:from-teal-950/75 dark:via-teal-950/55 dark:to-cyan-950/45 dark:border-teal-800/60 dark:hover:border-teal-700/80',
    glow: 'bg-teal-300/35 dark:bg-teal-500/15',
    iconWrap:
      'bg-white/70 border-teal-950/10 text-teal-800 dark:bg-white/10 dark:border-white/15 dark:text-teal-200',
    badge:
      'bg-teal-950/[0.06] text-teal-900/80 dark:bg-white/10 dark:text-teal-200/90',
    title: 'text-teal-950 dark:text-teal-50',
    description: 'text-teal-950/75 dark:text-teal-100/75',
    chip: 'bg-white/50 border-teal-950/10 text-teal-950/85 dark:bg-white/[0.07] dark:border-white/10 dark:text-teal-100/90',
    chipDot: 'bg-teal-600/70 dark:bg-teal-300/80',
    actionButton:
      'bg-white/55 border-teal-950/12 text-teal-950 hover:bg-teal-700 hover:border-teal-700 active:bg-teal-800 hover:text-white dark:bg-white/10 dark:border-white/15 dark:text-teal-50 dark:hover:bg-teal-600 dark:hover:border-teal-600 dark:hover:text-white',
    flower:
      'text-teal-700/20 group-hover:text-teal-700/30 dark:text-teal-300/18 dark:group-hover:text-teal-300/28',
  },
  indigo: {
    card: 'bg-gradient-to-br from-indigo-100/90 via-indigo-50/95 to-blue-100/60 border-indigo-200/80 hover:border-indigo-300/90 dark:from-indigo-950/75 dark:via-indigo-950/55 dark:to-blue-950/45 dark:border-indigo-800/60 dark:hover:border-indigo-700/80',
    glow: 'bg-indigo-300/35 dark:bg-indigo-500/15',
    iconWrap:
      'bg-white/70 border-indigo-950/10 text-indigo-800 dark:bg-white/10 dark:border-white/15 dark:text-indigo-200',
    badge:
      'bg-indigo-950/[0.06] text-indigo-900/80 dark:bg-white/10 dark:text-indigo-200/90',
    title: 'text-indigo-950 dark:text-indigo-50',
    description: 'text-indigo-950/75 dark:text-indigo-100/75',
    chip: 'bg-white/50 border-indigo-950/10 text-indigo-950/85 dark:bg-white/[0.07] dark:border-white/10 dark:text-indigo-100/90',
    chipDot: 'bg-indigo-600/70 dark:bg-indigo-300/80',
    actionButton:
      'bg-white/55 border-indigo-950/12 text-indigo-950 hover:bg-indigo-700 hover:border-indigo-700 active:bg-indigo-800 hover:text-white dark:bg-white/10 dark:border-white/15 dark:text-indigo-50 dark:hover:bg-indigo-600 dark:hover:border-indigo-600 dark:hover:text-white',
    flower:
      'text-indigo-700/20 group-hover:text-indigo-700/30 dark:text-indigo-300/18 dark:group-hover:text-indigo-300/28',
  },
  orange: {
    card: 'bg-gradient-to-br from-orange-100/90 via-orange-50/95 to-amber-100/60 border-orange-200/80 hover:border-orange-300/90 dark:from-orange-950/75 dark:via-orange-950/55 dark:to-amber-950/45 dark:border-orange-800/60 dark:hover:border-orange-700/80',
    glow: 'bg-orange-300/35 dark:bg-orange-500/15',
    iconWrap:
      'bg-white/70 border-orange-950/10 text-orange-800 dark:bg-white/10 dark:border-white/15 dark:text-orange-200',
    badge:
      'bg-orange-950/[0.06] text-orange-900/80 dark:bg-white/10 dark:text-orange-200/90',
    title: 'text-orange-950 dark:text-orange-50',
    description: 'text-orange-950/75 dark:text-orange-100/75',
    chip: 'bg-white/50 border-orange-950/10 text-orange-950/85 dark:bg-white/[0.07] dark:border-white/10 dark:text-orange-100/90',
    chipDot: 'bg-orange-600/70 dark:bg-orange-300/80',
    actionButton:
      'bg-white/55 border-orange-950/12 text-orange-950 hover:bg-orange-700 hover:border-orange-700 active:bg-orange-800 hover:text-white dark:bg-white/10 dark:border-white/15 dark:text-orange-50 dark:hover:bg-orange-600 dark:hover:border-orange-600 dark:hover:text-white',
    flower:
      'text-orange-700/20 group-hover:text-orange-700/30 dark:text-orange-300/18 dark:group-hover:text-orange-300/28',
  },
};

function getBentoSpanClass(service: Service): string {
  switch (service.id) {
    case 'individual-therapy':
    case 'workshops':
      return 'md:col-span-2 lg:col-span-2';
    case 'anxiety-management':
      return 'lg:row-span-2';
    case 'career-counseling':
      return 'lg:col-span-2';
    default:
      return '';
  }
}

function getFlowerSizeClass(
  service: Service,
  isWide: boolean,
  isTall: boolean
): string {
  if (service.flower === 'blossom') {
    return 'h-28 w-36 sm:h-32 sm:w-40';
  }
  if (isTall) {
    return 'h-40 w-36 sm:h-44 sm:w-40';
  }
  if (isWide) {
    return 'size-28 sm:size-32';
  }
  return 'size-24 sm:size-28';
}

interface ServiceBentoCardProps {
  service: Service;
  spanClass: string;
}

function ServiceBentoCard({ service, spanClass }: ServiceBentoCardProps) {
  const IconComponent = serviceIcons[service.icon] ?? User;
  const styles = toneStyles[service.tone];
  const isTall = service.bentoLayout === 'tall';
  const isWide = service.bentoLayout === 'wide';

  return (
    <article
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl border p-4 transition-[border-color,box-shadow] duration-300 hover:shadow-md sm:p-5',
        styles.card,
        spanClass
      )}
    >
      {/* Subtle ambient light wash */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -top-14 -right-14 size-40 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100',
          styles.glow
        )}
      />

      {/* Botanical flower artwork anchored in bottom-right */}
      <FlowerDecoration
        flower={service.flower}
        className={cn(
          'absolute -right-2 -bottom-2 transition-all duration-500 ease-out group-hover:scale-105 group-hover:-rotate-2 motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0',
          getFlowerSizeClass(service, isWide, isTall),
          styles.flower
        )}
      />

      {/* Header: frosted icon + category pill */}
      <div className="relative z-10 mb-3 flex items-center justify-between gap-2">
        <div
          className={cn(
            'flex size-9 shrink-0 items-center justify-center rounded-xl border backdrop-blur-sm',
            styles.iconWrap
          )}
        >
          <IconComponent className="size-4" aria-hidden="true" />
        </div>

        <span
          className={cn(
            'rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide',
            styles.badge
          )}
        >
          {service.categoryLabel}
        </span>
      </div>

      {/* Title & Copy */}
      <div className="relative z-10 flex-1 space-y-1.5">
        <h3
          className={cn(
            'font-serif leading-snug font-bold tracking-tight',
            isWide || isTall
              ? 'text-xl md:text-[1.35rem]'
              : 'text-lg md:text-xl',
            styles.title
          )}
        >
          {service.title}
        </h3>

        <p
          className={cn(
            'text-[13.5px] leading-relaxed',
            isWide ? 'max-w-lg' : '',
            styles.description
          )}
        >
          {service.fullDescription}
        </p>

        {/* Grounded focus highlights on featured bento tiles */}
        {service.highlights && service.highlights.length > 0 && (
          <ul
            className={cn(
              'pt-1.5',
              isTall ? 'flex flex-col gap-1.5' : 'flex flex-wrap gap-1.5'
            )}
          >
            {service.highlights.map((item) => (
              <li
                key={item}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-xs',
                  isTall ? 'w-fit' : '',
                  styles.chip
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'size-1.5 shrink-0 rounded-full',
                    styles.chipDot
                  )}
                />
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Translucent Action Button (rendered where applicable) */}
      {service.ctaText && service.ctaLink && (
        <div className="relative z-10 mt-4">
          <Link
            href={service.ctaLink}
            target={service.hasExternalAction ? '_blank' : undefined}
            rel={service.hasExternalAction ? 'noopener noreferrer' : undefined}
            className={cn(
              'focus-visible:ring-ring/50 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium shadow-[0_1px_2px_rgba(0,0,0,0.04)] backdrop-blur-md transition-colors duration-200 outline-none focus-visible:ring-3 sm:text-[13px]',
              styles.actionButton
            )}
          >
            <span>{service.ctaText}</span>
            {service.hasExternalAction ? (
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            ) : (
              <ArrowRight aria-hidden="true" className="size-3.5" />
            )}
          </Link>
        </div>
      )}
    </article>
  );
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-background scroll-mt-20 py-14 md:py-20"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-8 text-center md:mb-10">
          <h2 className="mb-3 font-serif text-3xl font-bold md:text-4xl">
            {servicesConfig.title}
          </h2>
          <p className="text-muted-foreground mx-auto max-w-2xl">
            {servicesConfig.description}
          </p>
        </div>

        {/* Colored Bento Grid */}
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {servicesConfig.services.map((service) => (
            <ServiceBentoCard
              key={service.id}
              service={service}
              spanClass={getBentoSpanClass(service)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
