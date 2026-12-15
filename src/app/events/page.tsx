import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { EventStream } from "@/components/EventStream";

export const metadata: Metadata = {
  title: "Major events: the moments that changed the MCU",
  description: "The battles, betrayals and snaps that shaped the MCU, from 1945 to the edge of Doomsday, in story order.",
  alternates: { canonical: "/events" },
};

export default function EventsPage() {
  return (
    <>
      <PageHead kicker="Turning points" title="The moments that" accent="broke the world" ghost="Events" where="Events">
        Eighteen days the timeline will never forget. Spoilers are sealed until you choose to break them.
      </PageHead>
      <EventStream />
    </>
  );
}
