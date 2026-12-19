import { fetchActiveMemberCount } from "@/service/memberData";
import { HomeView } from "./HomeView";

export default async function Home() {
  const activeMembers = await fetchActiveMemberCount();
  return <HomeView activeMembers={activeMembers} />;
}
