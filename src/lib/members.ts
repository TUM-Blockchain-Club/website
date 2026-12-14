import { stegaClean } from "next-sanity";

// Team members come from the membership platform's Supabase database, through its public
// `public_members` view. That view only has visible members and only their public fields,
// and anyone can read it with the anon key. Members are edited in the membership platform,
// not in Sanity. Team sections don't show emails; the email is only read so a design can fall
// back to the head's address (R&D has no department address). It is set once the view has
// an `email` column.

/** Department names as the membership platform stores them */
export const MEMBER_DEPARTMENTS = [
  "Industry",
  "Web3 Talents",
  "Legal & Finance",
  "External Relations",
  "Education",
  "Marketing",
  "IT & Development",
  "Research",
] as const;

export type Member = {
  id: string;
  name: string;
  /** "Department Head" for the department's board member, otherwise "Member" or "Advisor" */
  role: string;
  isHead: boolean;
  photo?: string;
  /** Not shown on team cards; see the note at the top */
  email?: string;
};

type Row = {
  id: string | number;
  name: string;
  group: "board" | "core" | "alumni" | "advisor" | "honorary";
  department: string;
  picture_url: string | null;
  email?: string | null;
};

// Alumni and honorary members are no longer on a department's team.
const ROLES: Partial<Record<Row["group"], string>> = { board: "Department Head", core: "Member", advisor: "Advisor" };

// Members don't change often; refetch at most every five minutes.
const REVALIDATE_SECONDS = 300;

function member(row: Row): Member {
  return {
    id: String(row.id),
    name: row.name,
    role: ROLES[row.group]!,
    isHead: row.group === "board",
    photo: row.picture_url ?? undefined,
    email: row.email?.trim() || undefined,
  };
}

/** The department's current members, heads first, then by name. Empty when the department is not set or Supabase can't be reached. */
export async function getDepartmentMembers(department: string | undefined): Promise<Member[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  department = stegaClean(department)?.trim();
  if (!department) return [];
  if (!url || !key) {
    console.warn("Team members are not shown: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.");
    return [];
  }

  const query = new URLSearchParams({
    // "*" rather than a column list, so the request still works while the view has no email column
    select: "*",
    // A member can be in several departments ("Research, Marketing"): fetch every row that
    // mentions the department, then keep the rows that list it as one of their departments.
    department: `like.*${department}*`,
    group: `in.(${Object.keys(ROLES).join(",")})`,
    order: "name.asc",
  });
  try {
    const res = await fetch(`${url}/rest/v1/public_members?${query}`, {
      headers: { apikey: key },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
    const members = ((await res.json()) as Row[])
      .filter((row) => row.department.split(",").some((d) => d.trim() === department))
      .map(member);
    return [...members.filter((m) => m.isHead), ...members.filter((m) => !m.isHead)];
  } catch (error) {
    // A Supabase outage should hide the team section, not break the whole page.
    console.error(`Could not load the members of ${department} from Supabase:`, error);
    return [];
  }
}
