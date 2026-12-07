'use client';

import { siteConfig } from '@/config/site';
import { Mail, Phone } from 'lucide-react';

import Image from 'next/image';
import Link from 'next/link';

import { cn } from '@/lib/utils';

import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TwitterIcon,
  WhatsAppIcon,
} from '@/components/brand-icons';
import { MobileNav } from '@/components/mobile-nav';
import { buttonVariants } from '@/components/ui/button';

const socialIcons = {
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  twitter: TwitterIcon,
};

export function HomeHeader() {
  return (
    <>
      {/* Contact Bar */}
      <div className="bg-primary absolute top-0 z-30 w-full px-2 py-1 text-sm text-white md:px-4 md:py-2">
        <div className="container mx-auto flex items-center justify-between">
          {/* Desktop: Full contact info + socials */}
          <div className="hidden items-center gap-4 sm:flex">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <Link href={`tel:${siteConfig.contact.phone}`}>
                {siteConfig.contact.phone}
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <Link href={`mailto:${siteConfig.contact.email}`}>
                {siteConfig.contact.email}
              </Link>
            </div>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            {siteConfig.socials.map((social) => {
              const Icon = socialIcons[social.icon];
              return (
                <Link
                  key={social.name}
                  href={social.href}
                  className="rounded p-1 transition-colors hover:bg-white/20"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon className="h-4 w-4" />
                </Link>
              );
            })}
          </div>

          {/* Mobile: Only call/email buttons */}
          <div className="flex w-full items-center justify-center gap-2 sm:hidden">
            <Link
              href={`tel:${siteConfig.contact.phone}`}
              className={cn(
                buttonVariants({ size: 'sm', variant: 'ghost' }),
                'h-6 px-2 text-xs text-white hover:bg-white/20 hover:text-white'
              )}
            >
              <Phone className="mr-1 h-3 w-3" />
              Call Us
            </Link>
            <div className="h-4 w-px bg-white/30" />
            <Link
              href={`mailto:${siteConfig.contact.email}`}
              className={cn(
                buttonVariants({ size: 'sm', variant: 'ghost' }),
                'h-6 px-2 text-xs text-white hover:bg-white/20 hover:text-white'
              )}
            >
              <Mail className="mr-1 h-3 w-3" />
              Email Us
            </Link>
          </div>
        </div>
      </div>

      {/* Transparent Header */}
      <div className="absolute top-12 z-30 w-full md:px-4">
        <div className="container mx-auto flex h-20 items-center justify-between">
          <div className="relative h-12 w-40 md:h-16 md:w-42">
            <Image
              src="/logo.svg"
              alt="Mantran Logo"
              fill
              className="object-contain brightness-0 invert"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden items-center md:flex">
            {siteConfig.links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className={cn(
                  buttonVariants({ variant: 'ghost' }),
                  'mr-2 text-white hover:bg-white/20 hover:text-white'
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href={siteConfig.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants(),
                'bg-primary text-primary-foreground hover:bg-primary/90'
              )}
            >
              <WhatsAppIcon fill="white" className="size-5" />
              Contact Us
            </Link>
          </nav>

          {/* Mobile Menu */}
          <MobileNav />
        </div>
      </div>
    </>
  );
}
