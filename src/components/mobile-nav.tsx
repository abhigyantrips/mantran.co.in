'use client';

import { siteConfig } from '@/config/site';
import { Menu } from 'lucide-react';

import { useState } from 'react';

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
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

import { Button, buttonVariants } from './ui/button';

const socialIcons = {
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  twitter: TwitterIcon,
};

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger render={<Button size="icon" className="mx-4 md:hidden" />}>
        <Menu className="h-6 w-6" />
        <span className="sr-only">Toggle menu</span>
      </SheetTrigger>
      <SheetContent side="right" className="flex flex-col">
        <SheetHeader>
          <SheetTitle className="hidden">Main Menu</SheetTitle>
          <div className="relative h-12 w-28">
            <Image
              src="/logo.svg"
              alt="Mantran Logo"
              fill
              className="object-contain"
            />
          </div>
        </SheetHeader>

        {/* Navigation Links */}
        <nav className="flex flex-1 flex-col space-y-2">
          {siteConfig.links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className={cn(
                buttonVariants({ variant: 'ghost' }),
                'justify-start'
              )}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Bottom Section: Socials + Contact */}
        <div className="border-t pt-4">
          <div className="mb-4 flex justify-center gap-4">
            {siteConfig.socials.map((social) => {
              const Icon = socialIcons[social.icon];
              return (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ size: 'icon' }),
                    'rounded-full'
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  <Icon />
                </Link>
              );
            })}
            <Link
              href={siteConfig.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: 'icon' }),
                'bg-primary text-primary-foreground hover:bg-primary/90'
              )}
              onClick={() => setIsOpen(false)}
            >
              <WhatsAppIcon fill="white" className="size-5" />
            </Link>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
