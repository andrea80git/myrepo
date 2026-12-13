import { EarlyAccess } from "@/components/landing/early-access";
import { Glimpse } from "@/components/landing/glimpse";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Outcomes } from "@/components/landing/outcomes";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { Trust } from "@/components/landing/trust";
import { Watches } from "@/components/landing/watches";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <Outcomes />
        <HowItWorks />
        <Glimpse />
        <Watches />
        <Trust />
        <EarlyAccess />
      </main>
      <SiteFooter />
    </>
  );
}
