import type { Metadata } from "next";
import { HeroWelcome } from "@/components/HeroWelcome";
import { HomeOverview } from "@/components/HomeOverview";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <HeroWelcome />
      <HomeOverview />
    </>
  );
}
