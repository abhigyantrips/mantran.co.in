import { Lato, STIX_Two_Text } from 'next/font/google';

export const fontSans = Lato({
  weight: ['300', '400', '700'],
  variable: '--font-lato',
  subsets: ['latin'],
});

export const fontSerif = STIX_Two_Text({
  weight: ['400', '600', '700'],
  variable: '--font-stix-two-text',
  subsets: ['latin'],
});
