"use client";

import { useState } from "react";
import Image from "next/image";
import { FiMaximize2 } from "react-icons/fi";
import { useTranslate } from "@/locales";
import SectionHeading from "./section-heading";
import Lightbox from "./lightbox";

type ProjectImage = { src: string; width: number; height: number };

type Project = {
  key: string;
  label: "client" | "own";
  ongoing?: boolean;
  // Utan bild blir kortet ett textkort. Lägg till en bild här när mockupen finns.
  image?: ProjectImage;
};

const caseImage: ProjectImage = {
  src: "/images/bildexempel/skeningevvs.png",
  width: 1781,
  height: 1566,
};

const projects: Project[] = [
  {
    key: "knegarloggen",
    label: "own",
    image: { src: "/images/bildexempel/knegarloggen.png", width: 1783, height: 1566 },
  },
  {
    key: "jonnyEriksson",
    label: "client",
    image: { src: "/images/bildexempel/jonny-eriksson-konst.png", width: 1895, height: 1566 },
  },
  {
    key: "sweetTimeUf",
    label: "client",
    image: { src: "/images/bildexempel/sweettime.png", width: 1856, height: 1566 },
  },
];

const currentProjects: Project[] = [
  {
    key: "jobbsamlaren",
    label: "own",
    ongoing: true,
    image: { src: "/images/bildexempel/jobbsamlaren.png", width: 1882, height: 1520 },
  },
  {
    key: "workeatout",
    label: "own",
    image: { src: "/images/bildexempel/workeatout.png", width: 1931, height: 1566 },
  },
];

const tagClass = "rounded-full border border-stone/30 px-2.5 py-0.5 text-[11px] text-ink";

export default function Projects() {
  const { t } = useTranslate();
  const [lightbox, setLightbox] = useState<number | null>(null);

  const projectAlt = (key: string) =>
    `${t(`projects.items.${key}.name`)}: ${t(`projects.items.${key}.type`)}`;

  // Caset först, sedan alla projekt som har en bild, i samma ordning som på sidan.
  const images = [
    { ...caseImage, alt: t("projects.case.imageAlt") },
    ...[...projects, ...currentProjects].flatMap((p) =>
      p.image ? [{ ...p.image, alt: projectAlt(p.key) }] : [],
    ),
  ];

  const caseTags = t("projects.case.tags", { returnObjects: true }) as string[];

  const imageButton = (image: ProjectImage, alt: string, name: string, sizes: string) => (
    <button
      type="button"
      onClick={() => setLightbox(images.findIndex((img) => img.src === image.src))}
      aria-label={t("lightbox.open", { name })}
      className="group relative block aspect-[5/4] w-full cursor-zoom-in overflow-hidden rounded-xl border border-stone/20 bg-paper outline-offset-[-4px]"
    >
      <Image
        src={image.src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <span className="absolute top-3 right-3 rounded-full bg-ink p-2 text-paper transition-opacity">
        <FiMaximize2 aria-hidden="true" />
      </span>
    </button>
  );

  const card = (project: Project, Heading: "h3" | "h4") => (
    <article
      key={project.key}
      className={project.image ? "min-w-0" : "min-w-0 rounded-xl border border-stone/20 bg-paper px-4"}
    >
      {project.image &&
        imageButton(
          project.image,
          projectAlt(project.key),
          t(`projects.items.${project.key}.name`),
          "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw",
        )}
      <div className="px-1 pt-5 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <p className="text-xs font-medium text-ink">
            {t(`projects.items.${project.key}.type`)}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.ongoing && <span className={tagClass}>{t("projects.labels.ongoing")}</span>}
            <span className={tagClass}>{t(`projects.labels.${project.label}`)}</span>
          </div>
        </div>
        <Heading className="text-lg font-semibold text-ink mb-2">
          {t(`projects.items.${project.key}.name`)}
        </Heading>
        <p className="text-sm text-ink leading-relaxed">
          {t(`projects.items.${project.key}.description`)}
        </p>
      </div>
    </article>
  );

  return (
    <section id="projekt" className="studio-panel scroll-mt-20 rounded-t-[2rem] px-5 py-16 sm:px-8 md:rounded-t-[4rem] md:py-24">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow={t("projects.eyebrow")} align="left" className="mb-3">
          {t("projects.heading")}
        </SectionHeading>
        <p className="text-sm text-ink mb-8">
          {t("projects.subtitle")}
        </p>

        <article className="mb-12 grid grid-cols-1 items-center gap-6 md:mb-16 md:grid-cols-2 md:gap-10">
          <div className="min-w-0">
            {imageButton(
              caseImage,
              t("projects.case.imageAlt"),
              t("projects.case.name"),
              "(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw",
            )}
          </div>
          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <p className="text-xs font-medium text-ink">{t("projects.case.name")}</p>
              <span className={tagClass}>{t("projects.labels.client")}</span>
            </div>
            <h3 className="mb-4 text-balance text-2xl font-semibold leading-tight text-ink md:text-3xl">
              {t("projects.case.heading")}
            </h3>
            <div className="mb-5 space-y-3 text-sm leading-relaxed text-ink md:text-base">
              <p>{t("projects.case.paragraph1")}</p>
              <p>{t("projects.case.paragraph2")}</p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {caseTags.map((tag) => (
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => card(project, "h3"))}
        </div>

        <h3 className="mt-12 mb-5 text-lg font-semibold text-ink md:mt-16">
          {t("projects.ownHeading")}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {currentProjects.map((project) => card(project, "h4"))}
        </div>
      </div>

      {lightbox !== null && (
        <Lightbox
          images={images}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onChange={setLightbox}
        />
      )}
    </section>
  );
}
