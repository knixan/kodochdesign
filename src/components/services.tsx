"use client";

import { FiDatabase, FiGlobe, FiPenTool, FiSearch } from "react-icons/fi";
import { useTranslate } from "@/locales";
import SectionHeading from "./section-heading";

const services = [
  { key: "analysis", icon: FiSearch },
  { key: "systems", icon: FiDatabase },
  { key: "websites", icon: FiGlobe },
  { key: "design", icon: FiPenTool },
] as const;

export default function Services() {
  const { t } = useTranslate();

  return (
    <section id="tjanster" className="scroll-mt-20 px-5 py-16 sm:px-8 md:py-24">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow={t("services.eyebrow")} align="left" className="mb-9 md:mb-12">
          {t("services.heading")}
        </SectionHeading>

        <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2 lg:gap-x-14 lg:gap-y-10">
          {services.map(({ key, icon: Icon }) => {
            const title = t(`services.${key}.title`);
            const tags = t(`services.${key}.tags`, {
              returnObjects: true,
            }) as string[];

            return (
              <article
                key={key}
                className="flex min-w-0 items-start gap-4 border-t border-sand pt-5"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-[42%_58%_44%_56%] bg-sand text-sage sm:size-14">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-ink mb-2">
                    {title}
                  </h3>
                  <p className="text-sm text-ink leading-relaxed mb-4">
                    {t(`services.${key}.description`)}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-stone/30 px-2.5 py-0.5 font-mono text-xs text-ink"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
