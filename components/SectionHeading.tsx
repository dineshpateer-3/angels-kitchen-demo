import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
};

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "left",
  tone = "dark"
}: SectionHeadingProps) {
  const isLight = tone === "light";

  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={`text-sm font-bold uppercase tracking-[0.24em] ${isLight ? "text-butter" : "text-berry"}`}>
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-display text-4xl font-semibold leading-[0.98] md:text-6xl ${
          isLight ? "text-cream" : "text-cocoa"
        }`}
      >
        {title}
      </h2>
      {children ? (
        <p className={`mt-5 text-base leading-8 md:text-lg ${isLight ? "text-cream/68" : "text-cocoa/70"}`}>
          {children}
        </p>
      ) : null}
    </div>
  );
}
