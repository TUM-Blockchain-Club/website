"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Variant = "up" | "left" | "right" | "scale" | "clip" | "fade";

const hiddenStyles: Record<Variant, string> = {
  up: "opacity-0 translate-y-6",
  left: "opacity-0 -translate-x-4",
  right: "opacity-0 translate-x-4",
  scale: "opacity-0 scale-[0.97]",
  clip: "opacity-0 translate-y-6",
  fade: "opacity-0",
};

/** Fades its content in once it scrolls into view; blocks already on screen show right away. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  variant = "up",
  threshold = 0.12,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: Variant;
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -60px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={`transform-gpu transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
        visible ? "translate-x-0 translate-y-0 scale-100 opacity-100" : hiddenStyles[variant]
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** A title written as [plain, highlighted, plain]; the middle part is shown in violet. */
export function Highlight({ parts }: { parts: string[] }) {
  const [before, highlight, after] = parts;
  return (
    <>
      {before}
      {highlight ? <span className="text-primary-400">{highlight}</span> : null}
      {after}
    </>
  );
}

/** Section number and eyebrow, e.g. "01 — What we do" */
export function Eyebrow({ index, children }: { index: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-label text-xs font-semibold tracking-[0.14em] text-primary-400">{index}</span>
      <span className="h-px w-6 bg-background-400" />
      <span className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground-500">{children}</span>
    </div>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
}) {
  return (
    <div className="max-w-2xl">
      <Reveal variant="fade">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
      </Reveal>

      <Reveal delay={80} variant="up">
        <h2 className="mt-5 text-[2rem] leading-[1.06] tracking-[-0.035em] text-foreground-50 md:text-[2.9rem]">{title}</h2>
      </Reveal>

      {description ? (
        <Reveal delay={150}>
          <p className="mt-5 text-[15px] leading-relaxed text-foreground-400 md:text-base">{description}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
