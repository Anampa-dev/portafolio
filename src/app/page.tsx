import { World } from "@/components/World";
import { Summary } from "@/components/Summary";
import { LevelSelect } from "@/components/LevelSelect";
import { GithubRepos } from "@/components/GithubRepos";
import { Inventory } from "@/components/Inventory";
import { Timeline } from "@/components/Timeline";
import { Personal } from "@/components/Personal";
import { Contact } from "@/components/Contact";
import { ServicesTeaser } from "@/components/ServicesTeaser";
import { LatestPosts } from "@/components/LatestPosts";
import { LearnStrip } from "@/components/LearnStrip";

export const metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <World />
      <Summary />
      <LevelSelect />
      <ServicesTeaser />
      <GithubRepos />
      <Inventory />
      <Timeline />
      <Personal />
      <LatestPosts />
      <LearnStrip />
      <Contact />
    </>
  );
}
