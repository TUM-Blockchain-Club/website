"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Variant = "up" | "left" | "right" | "scale" | "clip" | "fade";

const hiddenStyles: Record<Variant, string> = {
  up: "opacity-0 translate-y-14",
  left: "opacity-0 -translate-x-10",
  right: "opacity-0 translate-x-10",
  scale: "opacity-0 scale-[0.94]",
  clip: "opacity-0 [clip-path:inset(0_0_100%_0)]",
  fade: "opacity-0",
};

/** Fades its content in once it scrolls into view; blocks already on screen show right away. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  variant = "up",
  threshold = 0.15,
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
      { threshold, rootMargin: "0px 0px -70px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={`transform-gpu transition-all duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:transition-none ${
        visible ? "translate-x-0 translate-y-0 scale-100 opacity-100 [clip-path:inset(0_0_0_0)]" : hiddenStyles[variant]
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** A title written as [plain, highlighted, plain]; the middle part is shown in lime. */
export function Highlight({ parts }: { parts: string[] }) {
  const [before, highlight, after] = parts;
  return (
    <>
      {before}
      {highlight ? <span className="text-primary-500">{highlight}</span> : null}
      {after}
    </>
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
  description?: string;
}) {
  return (
    <div className="max-w-3xl">
      <Reveal variant="left">
        <div className="flex items-center gap-3">
          <span className="font-label text-[11px] font-medium tracking-[0.18em] text-primary-500">[{index}]</span>
          <span className="h-px w-6 bg-background-400" />
          <span className="font-label text-[11px] font-medium uppercase tracking-[0.24em] text-foreground-400">
            {eyebrow}
          </span>
        </div>
      </Reveal>

      <Reveal delay={90} variant="up">
        <h2 className="mt-6 text-[2rem] leading-[1.05] tracking-[-0.03em] text-foreground-50 md:text-[3rem]">{title}</h2>
      </Reveal>

      {description ? (
        <Reveal delay={170}>
          <p className="mt-5 max-w-2xl text-[14.5px] leading-relaxed text-foreground-400 md:text-[15.5px]">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
