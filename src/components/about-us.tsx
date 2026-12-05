"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { useTranslate } from "@/locales";

export default function AboutUs() {
  const { t } = useTranslate();
  const strengths = t("about.strengths", { returnObjects: true }) as string[];

  return (
    <section id="om-mig" className="px-5 py-16 sm:px-8 md:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-10 md:gap-14 items-center">
        <div className="relative isolate mx-auto w-full max-w-64 md:max-w-sm">
          <div aria-hidden="true" className="absolute -inset-2 -z-10 -rotate-6 rounded-[38%_53%_44%_48%] border border-sage/45 bg-sand" />
          <div className="relative aspect-square overflow-hidden rounded-[38%_53%_44%_48%] bg-sand">
            <Image
              src="/images/team/josefine.png"
              alt={t("about.imageAlt")}
              fill
              sizes="(min-width: 768px) 352px, 256px"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <p className="studio-label mb-4">
            {t("about.eyebrow")}
          </p>
          <h2 className="mb-6 text-balance text-[clamp(2rem,4.2vw,3.8rem)] font-semibold leading-[1.08] tracking-tight text-ink">
            {t("about.headingStart")}
            <span className="text-sage">
              {t("about.headingHighlight")}
            </span>
          </h2>
          <div className="space-y-4 text-ink leading-relaxed mb-8">
            <p>{t("about.paragraph1")}</p>
            <p>{t("about.paragraph2")}</p>
            <p>{t("about.paragraph3")}</p>
          </div>
          <ul className="mb-7 space-y-2 text-sm">
            {strengths.map((strength) => (
              <li key={strength} className="flex items-center gap-2">
                <FiCheck className="shrink-0 text-sage" aria-hidden="true" />
                {strength}
              </li>
            ))}
          </ul>
          <Link
            href="/#kontakt"
            className="studio-button"
          >
            {t("about.cta")}
            <FiArrowRight className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
