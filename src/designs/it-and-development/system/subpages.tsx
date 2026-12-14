import { usePage, type SectionProps } from "../context";
import { cn, str } from "../ui";
import { Kicker, Pic, Shell } from "./kit";

export function SysPageIntro({ kicker, title, subtitle, image, align }: SectionProps) {
  const { images } = usePage();
  const img = image ? images[str(image)] : undefined;
  const centered = str(align) === "center";
  return (
    <section
      className={cn(
        "sx-intro relative isolate flex overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44",
        centered ? "min-h-[62vh] items-center justify-center md:min-h-[70vh]" : "min-h-[56vh] items-end md:min-h-[62vh]",
      )}
    >
      {img ? (
        <>
          <Pic img={img} reveal={false} className="sx-intro-img absolute inset-0 -z-20" imgClass="object-center" sizes="100vw" />
          <div className="sx-intro-veil absolute inset-0 -z-10" aria-hidden />
        </>
      ) : null}
      <Shell className={cn("sx-sub-enter w-full", centered && "flex flex-col items-center text-center")}>
        {str(kicker) ? <Kicker>{str(kicker)}</Kicker> : null}
        {centered ? (
          <h1 className="sx-display-xl max-w-5xl">{str(title)}</h1>
        ) : (
          <h1 className={cn("sx-display-lg max-w-4xl", str(kicker) && "mt-7")}>{str(title)}</h1>
        )}
        {subtitle ? (
          <p className={cn("mt-7 max-w-[520px] text-[16px] leading-relaxed text-muted-foreground", centered && "mx-auto")}>
            {str(subtitle)}
          </p>
        ) : null}
      </Shell>
    </section>
  );
}
