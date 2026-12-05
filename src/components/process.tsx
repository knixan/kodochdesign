"use client";

import { useTranslate } from "@/locales";
import SectionHeading from "./section-heading";

export default function Process() {
  const { t } = useTranslate();

  const steps = t("process.steps", { returnObjects: true }) as {
    title: string;
    text: string;
  }[];

  return (
    <section id="arbetssatt" className="scroll-mt-20 border-y border-sand px-5 py-16 sm:px-8 md:py-24">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow={t("process.eyebrow")} align="left" className="mb-10">
          {t("process.heading")}
        </SectionHeading>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="flex min-w-0 items-start gap-4 border-t border-sage/35 pt-5 lg:block"
            >
              <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-sand font-mono text-sm text-sage lg:mb-4">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="mb-2 text-base font-semibold">{step.title}</h3>
                <p className="text-sm leading-relaxed">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="max-w-2xl text-sm leading-relaxed text-ink">
          {t("process.engagement")}
        </p>
      </div>
    </section>
  );
}
