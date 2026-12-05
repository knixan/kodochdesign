"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslate } from "@/locales";
import logo from "../../public/kodochdesign.logga.png";

export default function BrandMark({ onDark = false }: { onDark?: boolean }) {
  const { t } = useTranslate();

  return (
    <Link
      href="/#home"
      className={`inline-flex min-h-11 items-center ${onDark ? "rounded-lg bg-paper px-3" : ""}`}
    >
      <Image
        src={logo}
        alt={t("footer.companyName")}
        sizes="(min-width: 640px) 208px, 144px"
        className="h-auto w-36 sm:w-52"
      />
    </Link>
  );
}
