"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { useTranslate } from "@/locales";

export default function Consulting() {
  const { t } = useTranslate();
  const tags = t("consulting.tags", { returnObjects: true }) as string[];

  return (
    <section id="konsult" className="scroll-mt-20 px-5 pb-16 sm:px-8 md:pb-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 rounded-2xl bg-sand p-6 sm:p-8 md:grid-cols-[3fr_2fr] md:items-end md:gap-10 md:p-12">
        <div className="min-w-0">
          <p className="studio-label mb-4">{t("consulting.eyebrow")}</p>
          <h2 className="mb-4 text-balance text-[clamp(1.75rem,3.4vw,3rem)] font-semibold leading-[1.1] tracking-tight text-ink">
            {t("consulting.heading")}
          </h2>
          <p className="max-w-2xl leading-relaxed text-ink">{t("consulting.text")}</p>
        </div>

        <div className="min-w-0">
          <ul className="mb-6 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-stone/40 bg-paper px-2.5 py-0.5 font-mono text-xs text-ink"
              >
                {tag}
              </li>
            ))}
          </ul>
          <Link href="/#kontakt" className="studio-button">
            {t("consulting.cta")}
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
