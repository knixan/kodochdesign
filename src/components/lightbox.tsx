"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { useTranslate } from "@/locales";

export interface LightboxImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface LightboxProps {
  images: LightboxImage[];
  index: number;
  onClose: () => void;
  onChange: (i: number) => void;
}

export default function Lightbox({
  images,
  index,
  onClose,
  onChange,
}: LightboxProps) {
  const { t } = useTranslate();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const prev = () => onChange((index - 1 + images.length) % images.length);
  const next = () => onChange((index + 1) % images.length);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onChange((index + 1) % images.length);
      if (e.key === "ArrowLeft")
        onChange((index - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [index, images.length, onChange]);

  const navButton =
    "grid size-11 place-items-center rounded-full bg-paper text-xl text-ink hover:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper";

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-label={images[index].alt}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-ink/90 p-3 backdrop:bg-transparent"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-3">
        <div className="pointer-events-auto flex w-full max-w-4xl justify-end">
          <button type="button" onClick={onClose} aria-label={t("lightbox.close")} className={navButton}>
            <FiX aria-hidden="true" />
          </button>
        </div>
        <Image
          src={images[index].src}
          alt={images[index].alt}
          width={images[index].width}
          height={images[index].height}
          sizes="(min-width: 1024px) 896px, 95vw"
          className="pointer-events-auto h-auto max-h-[72dvh] w-auto max-w-full rounded-lg object-contain lg:max-w-4xl"
        />
        <div className="pointer-events-auto flex gap-3">
          <button type="button" onClick={prev} aria-label={t("lightbox.prevImage")} className={navButton}>
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button type="button" onClick={next} aria-label={t("lightbox.nextImage")} className={navButton}>
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>,
    document.body,
  );
}
