import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { CharacterGrid } from "@/components/CharacterGrid";
import { characters } from "@/data/characters";

export const metadata: Metadata = {
  title: "Characters: every hero and villain on the road to Doomsday",
  description: `${characters.length} MCU characters with their powers, actors and every story they appear in, in story order.`,
  alternates: { canonical: "/characters" },
};

export default function CharactersPage() {
  return (
    <>
      <PageHead kicker="The roster" title="Faces of the" accent="multiverse" ghost="Heroes" where="Characters">
        {characters.length} heroes, villains and everyone in between. Filter by allegiance, search by name, and follow any of them through the timeline.
      </PageHead>
      <CharacterGrid />
    </>
  );
}
