import { World } from "@/components/World";
import { LevelSelect } from "@/components/LevelSelect";
import { Inventory } from "@/components/Inventory";
import { Timeline } from "@/components/Timeline";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <World />
      <LevelSelect />
      <Inventory />
      <Timeline />
      <Contact />
    </>
  );
}
