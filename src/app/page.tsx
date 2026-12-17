import { fetchActiveMemberCount } from "@/lib/memberData";
import { HomeView } from "./_components/HomeView";

export default async function HomePage() {
  const activeMembers = await fetchActiveMemberCount();
  return <HomeView activeMembers={activeMembers} />;
}
