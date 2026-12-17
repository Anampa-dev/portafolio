import { World } from "@/components/World";
import { Summary } from "@/components/Summary";
import { LevelSelect } from "@/components/LevelSelect";
import { GithubRepos } from "@/components/GithubRepos";
import { Inventory } from "@/components/Inventory";
import { Timeline } from "@/components/Timeline";
import { Personal } from "@/components/Personal";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <World />
      <Summary />
      <LevelSelect />
      <GithubRepos />
      <Inventory />
      <Timeline />
      <Personal />
      <Contact />
    </>
  );
}
