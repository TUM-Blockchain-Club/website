import { fetchRecruitingCycle, toPublicCycle } from "@/service/recruiting";

// Cached and revalidated like the pages that read the cycle on the server.
// The pop-up in the root layout reads it from here, so static pages such as
// /about do not have to be re-rendered every minute.
export const revalidate = 60;

export const GET = async (): Promise<Response> => {
  const cycle = toPublicCycle(await fetchRecruitingCycle());
  return Response.json({ cycle });
};
