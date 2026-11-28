import React from 'react';
import type { Metadata } from 'next';
import { ContactSection } from '@/components/sections/ContactSection';

export const metadata: Metadata = {
  title: 'Contact — Nayant Srivastava',
  description: 'Direct contact channels and technical correspondence with Nayant Srivastava.',
};

export default function ContactPage() {
  return <ContactSection isStandalonePage />;
}
