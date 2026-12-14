import type { Metadata } from "next";
import { CurrentlyExploring } from "@/components/home/CurrentlyExploring";
import { Hero } from "@/components/home/Hero";
import { MoreThanDoodles } from "@/components/home/MoreThanDoodles";
import { Recently } from "@/components/home/Recently";
import { StartHere } from "@/components/home/StartHere";
import { Topics } from "@/components/home/Topics";
import { getAllArticles } from "@/lib/content";
import { FEED_TYPES } from "@/lib/site";

const LATEST_COUNT = 7;

export const metadata: Metadata = {
  alternates: { canonical: "/", types: FEED_TYPES },
};

export default function Home() {
  const latest = getAllArticles().slice(0, LATEST_COUNT);

  return (
    <>
      <Hero />
      <StartHere />
      <Recently articles={latest} />
      <Topics />
      <CurrentlyExploring />
      <MoreThanDoodles />
    </>
  );
}
