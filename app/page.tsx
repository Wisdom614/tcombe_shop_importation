'use client';

import { SiteNav } from '@/components/sections/site-nav';
import { Hero } from '@/components/sections/hero';
import { TrustStrip } from '@/components/sections/trust-strip';
import { Categories } from '@/components/sections/categories';
import { FeaturedProducts } from '@/components/sections/featured-products';
import { SourcingCallout } from '@/components/sections/sourcing-callout';
import { HowItWorks } from '@/components/sections/how-it-works';
import { WhyTsi } from '@/components/sections/why-tsi';
import { Faq } from '@/components/sections/faq';
import { FinalCta, Footer } from '@/components/sections/final-cta-footer';

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <TrustStrip />
        <Categories />
        <FeaturedProducts />
        <SourcingCallout />
        <HowItWorks />
        <WhyTsi />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
