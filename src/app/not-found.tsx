import Link from "next/link";
import { Sigil } from "@/components/Sigil";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-28 text-center">
      <Sigil className="h-24 w-20 opacity-80" />
      <div className="label mt-8 text-blood">Error 404 · Pruned timeline</div>
      <h1 className="mt-3 font-display text-4xl font-black tracking-wide">This branch doesn&apos;t exist</h1>
      <p className="mt-4 text-muted">
        Whatever was here has been erased from the timeline. Doom does not permit wandering.
      </p>
      <Link href="/" className="btn btn-primary mt-8">Return to the chronicle</Link>
    </div>
  );
}
