import type { Metadata } from "next";
import { Quiz } from "@/components/Quiz";
import { Allies } from "@/components/Allies";

export const metadata: Metadata = {
  title: "Which MCU character are you?",
  description: "Seven questions, fourteen possible fates. Find out who you'd be when the multiverse comes calling.",
  alternates: { canonical: "/quiz" },
};

export default function QuizPage() {
  return (
    <div className="relative mx-auto grid max-w-[1280px] gap-12 px-4 pt-28 sm:px-6 lg:grid-cols-[1fr_200px] lg:px-10">
      <Quiz />
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <Allies where="Quiz" layout="row" />
      </aside>
    </div>
  );
}
