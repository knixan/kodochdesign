"use client";

import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiMapPin } from "react-icons/fi";
import { useTranslate } from "@/locales";

export default function Hero() {
  const { t } = useTranslate();

  return (
    <section id="home" className="studio-hero scroll-mt-24 px-5 sm:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-9 py-12 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-8 md:py-20 lg:gap-12 lg:py-26">
        <div className="min-w-0">
          <p className="studio-label mb-6">
            {t("hero.badge")}
          </p>
          <h1 className="mb-6 text-[clamp(2.55rem,5.4vw,5.4rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
            {t("hero.titleStart")}{" "}
            <span className="block text-sage">{t("hero.titleHighlight")}</span>
          </h1>
          <p className="mb-7 max-w-md text-base leading-relaxed lg:text-lg">
            {t("hero.description")}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/#kontakt" className="studio-button">
              {t("hero.cta")}
              <FiArrowRight aria-hidden="true" />
            </Link>
            <Link href="/#projekt" className="studio-button border border-sage/55 bg-transparent text-ink hover:bg-sand">
              {t("hero.ctaSecondary")}
            </Link>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-sage">
            <FiMapPin aria-hidden="true" className="shrink-0" />
            {t("hero.availability")}
          </p>
        </div>

        <div className="relative min-w-0">
          <div aria-hidden="true" className="studio-hero-image absolute -inset-x-2 -inset-y-3 -z-10 rotate-3 border border-sage/40 bg-sage/10 sm:-inset-x-3" />
          <Image
            src="/images/hero/laptop-vscode.webp"
            alt={t("hero.imageAlt")}
            width={1536}
            height={1024}
            sizes="(min-width: 1344px) 648px, (min-width: 768px) 50vw, 100vw"
            preload
            className="studio-hero-image h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
