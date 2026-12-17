import { World } from "@/components/World";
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
      <LevelSelect />
      <GithubRepos />
      <Inventory />
      <Timeline />
      <Personal />
      <Contact />
    </>
  );
}
