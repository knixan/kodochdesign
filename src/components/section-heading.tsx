import clsx from "clsx";

interface SectionHeadingProps {
  eyebrow: string;
  children: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  children,
  align = "center",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={clsx(centered && "text-center", className)}>
      <p
        className={clsx(
          "studio-label mb-4",
          centered && "justify-center",
        )}
      >
        {eyebrow}
      </p>
      <h2 className="text-balance text-[clamp(2rem,4.2vw,3.8rem)] font-semibold leading-[1.08] tracking-tight text-ink">
        {children}
      </h2>
    </div>
  );
}
