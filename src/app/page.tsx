import { fetchActiveMemberCount } from "@/service/memberData";
import { fetchRecruitingCycle, toPublicCycle } from "@/service/recruiting";
import { HomeView } from "./HomeView";

// The "Join us" call to action follows the recruiting cycle (cached 60 seconds).
export const revalidate = 60;

export default async function Home() {
  const [activeMembers, cycle] = await Promise.all([fetchActiveMemberCount(), fetchRecruitingCycle()]);
  return <HomeView activeMembers={activeMembers} cycle={toPublicCycle(cycle)} />;
}
