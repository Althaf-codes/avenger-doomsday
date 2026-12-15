import type { ReactNode } from "react";
import { Allies } from "./Allies";

/** Cinematic page heading with a giant outlined word behind it and sponsors on the right. */
export function PageHead({
  kicker,
  title,
  accent,
  ghost,
  children,
  where,
}: {
  kicker: string;
  title: string;
  accent?: string;
  ghost: string;
  children?: ReactNode;
  where: string;
}) {
  return (
    <header className="relative overflow-hidden pt-32">
      <span
        aria-hidden="true"
        className="display pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[26vw] leading-none text-transparent [-webkit-text-stroke:1px_rgb(207_169_94/0.08)]"
      >
        {ghost}
      </span>
      <div className="relative mx-auto grid max-w-[1440px] items-end gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-10">
        <div>
          <div className="flex items-center gap-4 animate-rise">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold" />
            <span className="engrave text-[0.66rem] text-gold">{kicker}</span>
          </div>
          <h1 className="display mt-5 text-[clamp(3.6rem,10vw,9rem)] animate-rise [animation-delay:100ms]">
            <span className="metal">{title}</span>
            {accent && (
              <>
                {" "}
                <span className="gilded">{accent}</span>
              </>
            )}
          </h1>
          {children && <div className="mt-5 max-w-2xl text-lg leading-relaxed text-muted animate-rise [animation-delay:180ms]">{children}</div>}
        </div>
        <div className="animate-rise [animation-delay:260ms]">
          <Allies where={where} />
        </div>
      </div>
      <div className="rule mx-auto mt-14 max-w-[1440px]" />
    </header>
  );
}
