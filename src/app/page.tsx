import { fetchActiveMemberCount } from "@/service/memberData";
import { HomeView } from "./HomeView";
import { HERO_VARIANTS, type HeroVariant } from "./HeroSection";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const activeMembers = await fetchActiveMemberCount();
  // PREVIEW ONLY: ?hero=1..5 picks a hero layout. Remove once one is chosen.
  const requested = Number((await searchParams).hero);
  const heroVariant = (HERO_VARIANTS as readonly number[]).includes(requested) ? (requested as HeroVariant) : 1;
  return (
    <>
      <HomeView activeMembers={activeMembers} heroVariant={heroVariant} />
      <nav
        aria-label="Hero variants (preview)"
        className="fixed bottom-4 right-4 z-50 flex items-center gap-1 border border-white/20 bg-black/80 p-1 font-body text-sm text-white backdrop-blur"
      >
        <span className="px-2 text-white/60">Hero</span>
        {HERO_VARIANTS.map((n) => (
          <a
            key={n}
            href={`/?hero=${n}`}
            aria-current={n === heroVariant ? "page" : undefined}
            className={n === heroVariant ? "bg-white px-2.5 py-1 font-bold text-black" : "px-2.5 py-1 hover:bg-white/15"}
          >
            {n}
          </a>
        ))}
      </nav>
    </>
  );
}
