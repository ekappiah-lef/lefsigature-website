import { HomeHero } from "@/components/site/HomeHero";
import { ServiceSlats } from "@/components/site/ServiceSlats";
import { SignalBand } from "@/components/site/SignalBand";
import { Voices } from "@/components/site/Voices";
import {
  AppFeature,
  Certificates,
  ClientStrip,
  ClosingCta,
  Faq,
  Process,
  Proof,
  RecentWork,
  SectorLine,
} from "@/components/site/Sections";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ClientStrip />
      <ServiceSlats />
      <SignalBand />
      <RecentWork />
      <Process />
      <Proof />
      <SectorLine />
      <Voices />
      <Certificates />
      <AppFeature />
      <Faq />
      <ClosingCta />
    </>
  );
}
