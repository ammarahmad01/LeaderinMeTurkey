'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { CorePillars } from '@/components/core-pillars';
import { WhatWeDo } from '@/components/what-we-do';
import { ImpactStats } from '@/components/impact-stats';
import { ProudPartners } from '@/components/partners';
import { Testimonials } from '@/components/testimonials';
import { Footer } from '@/components/footer';

export default function Page() {
  const [language, setLanguage] = useState<'TR' | 'EN'>('EN');

  return (
    <main className="w-full bg-white">
      <Navbar language={language} onLanguageChange={setLanguage} />
      <Hero language={language} />
      <CorePillars language={language} />
      <WhatWeDo language={language} />
      <ImpactStats language={language} />
      <ProudPartners language={language} />
      <Testimonials language={language} />
      <Footer language={language} />
    </main>
  );
}
