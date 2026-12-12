import fs from "fs/promises";
import path from "path";
import { DEPARTMENTS, DEPARTMENT_ALIASES, DEPARTMENT_DESCRIPTIONS, DepartmentName } from "@/content/site";

export type MemberGroup = "board" | "core" | "alumni" | "advisor" | "honorary";
// Honorary status stays club-internal (board decision, 11 Dec 2026): honorary
// members are excluded in the query below and never reach the page.
export type PublicMembershipStatus = "core" | "alumni" | "advisor";
export type BoardTitle = "President" | "Vice President";
export type SocialPlatform = "linkedin" | "github" | "twitter" | "instagram";

export interface SocialMedia {
  id: number;
  platform: SocialPlatform;
  link: string;
}

// Pages pass this data to client components, so all of it ends up in the public
// page source. Add a field here only if the page displays it.
export interface PublicDepartment {
  name: string;
  short_name: string | null;
  description: string | null;
}

export interface PublicMember {
  id: number;
  name: string;
  is_board: boolean;
  membership_status: PublicMembershipStatus;
  profile_picture: { url: string } | null;
  social_media: SocialMedia[];
  departments: Pick<PublicDepartment, "name" | "short_name">[];
  title?: BoardTitle;
}

interface PublicMemberRow {
  id: number;
  name: string;
  group: MemberGroup;
  title: string | null;
  department: string | null;
  picture_url: string | null;
  linkedin: string | null;
  github: string | null;
  twitter: string | null;
  instagram: string | null;
}

interface DepartmentRow {
  name: string;
  short_name: string | null;
  description: string | null;
}

const BOARD_TITLES: readonly BoardTitle[] = ["President", "Vice President"];
const SOCIAL_PLATFORMS: readonly SocialPlatform[] = [
  "linkedin",
  "github",
  "twitter",
  "instagram",
];

const PROFILE_BASE_URLS: Record<SocialPlatform, string> = {
  linkedin: "https://www.linkedin.com/in/",
  github: "https://github.com/",
  twitter: "https://x.com/",
  instagram: "https://www.instagram.com/",
};

const PUBLIC_MEMBER_COLUMNS = [
  "id",
  "name",
  "group",
  "title",
  "department",
  "picture_url",
  "linkedin",
  "github",
  "twitter",
  "instagram",
].join(",");

const DEPARTMENT_COLUMNS = ["name", "short_name", "description"].join(",");
const PAGE_SIZE = 1000;
const PICTURE_DOWNLOAD_CONCURRENCY = 8;
const ALLOWED_IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"]);

const isDevMode = () => process.env.NODE_ENV === "development";

// Department names as the website shows them. The member data still holds
// some older names (e.g. "External Relations").
const normalizeDepartment = (value: string): string => DEPARTMENT_ALIASES[value] ?? value;
const isCurrentDepartment = (name: string) => (DEPARTMENTS as readonly string[]).includes(name);

// LinkedIn "feed" links point to whoever is logged in, not to the member.
const isProfileLink = (url: string): boolean => {
  try {
    return !/^\/feed(\/|$)/i.test(new URL(url).pathname);
  } catch {
    return false;
  }
};

const isBoardTitle = (value: string | null | undefined): value is BoardTitle =>
  value === "President" || value === "Vice President";

// Social fields are free text: full URLs, addresses without "https://" and bare
// handles all occur. Returns null when no profile address can be derived.
const toProfileUrl = (platform: SocialPlatform, value: string): string | null => {
  const text = value.trim();
  if (!text) return null;
  if (/^https?:\/\//i.test(text)) return isProfileLink(text) ? text : null;
  if (/^(www\.|([\w-]+\.)+[a-z]{2,}\/)/i.test(text)) {
    const url = `https://${text}`;
    return isProfileLink(url) ? url : null;
  }

  const handle = text.startsWith("@") ? text.slice(1).split(/\s/)[0] : text;
  const baseUrl = PROFILE_BASE_URLS[platform];
  return /^[\w.-]*[a-z0-9][\w.-]*$/i.test(handle) ? baseUrl + handle : null;
};

const getSupabaseConfig = (): { baseUrl: string; headers: HeadersInit } | null => {
  const url = process.env.SUPABASE_URL?.trim();
  const anonKey = process.env.SUPABASE_ANON_KEY?.trim();

  if (!url || !anonKey) {
    const message = "SUPABASE_URL and SUPABASE_ANON_KEY must be set to fetch member data.";
    if (isDevMode()) {
      console.warn(`${message} Rendering empty data in development.`);
      return null;
    }
    throw new Error(message);
  }

  return {
    baseUrl: url.replace(/\/+$/, ""),
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
    },
  };
};

const fetchSupabaseJson = async <T>(
  url: string,
  headers: HeadersInit,
  resource: string,
): Promise<T> => {
  const res = await fetch(url, { headers });

  if (!res.ok) {
    throw new Error(`Failed to fetch ${resource} from Supabase (HTTP ${res.status}).`);
  }

  return (await res.json()) as T;
};

const inferExtension = (pictureUrl: string, contentType: string | null): string => {
  try {
    const ext = path.extname(new URL(pictureUrl).pathname).toLowerCase();
    if (ALLOWED_IMAGE_EXTS.has(ext)) {
      return ext;
    }
  } catch {
    // Fall back to Content-Type below.
  }

  if (contentType?.includes("image/png")) return ".png";
  if (contentType?.includes("image/webp")) return ".webp";
  if (contentType?.includes("image/avif")) return ".avif";
  if (contentType?.includes("image/gif")) return ".gif";
  return ".jpg";
};

const fetchBufferWithRetry = async (
  url: string,
): Promise<{ buffer: Buffer; contentType: string | null }> => {
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const arrayBuffer = await res.arrayBuffer();
      return {
        buffer: Buffer.from(arrayBuffer),
        contentType: res.headers.get("content-type"),
      };
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
};

const downloadProfilePictures = async (
  rows: PublicMemberRow[],
): Promise<Map<number, { url: string }>> => {
  const membersDir = path.join(process.cwd(), "public", "members");
  await fs.mkdir(membersDir, { recursive: true });

  const withPictures = rows.filter(
    (row): row is PublicMemberRow & { picture_url: string } =>
      typeof row.picture_url === "string" && /^https:\/\//i.test(row.picture_url.trim()),
  );

  const pictureMap = new Map<number, { url: string }>();
  if (withPictures.length === 0) {
    return pictureMap;
  }

  const devMode = isDevMode();
  let totalBytesDownloaded = 0;
  let downloadedCount = 0;
  let cachedCount = 0;
  let failedCount = 0;
  let cursor = 0;

  const worker = async () => {
    while (cursor < withPictures.length) {
      const row = withPictures[cursor++];
      const pictureUrl = row.picture_url.trim();
      const initialExt = inferExtension(pictureUrl, null);
      const cachedFileName = `${row.id}${initialExt}`;
      const cachedFilePath = path.join(membersDir, cachedFileName);

      if (devMode) {
        try {
          await fs.access(cachedFilePath);
          pictureMap.set(row.id, { url: `/members/${cachedFileName}` });
          cachedCount++;
          continue;
        } catch {
          // File not cached yet; download below.
        }
      }

      try {
        const { buffer, contentType } = await fetchBufferWithRetry(pictureUrl);
        const ext = inferExtension(pictureUrl, contentType);
        const fileName = `${row.id}${ext}`;
        const filePath = path.join(membersDir, fileName);

        await fs.writeFile(filePath, buffer);
        totalBytesDownloaded += buffer.byteLength;
        downloadedCount++;
        pictureMap.set(row.id, { url: `/members/${fileName}` });
      } catch (error) {
        failedCount++;
        console.warn(
          `Failed to download profile picture for member #${row.id}:`,
          error instanceof Error ? error.message : String(error),
        );
      }
    }
  };

  const workerCount = Math.min(PICTURE_DOWNLOAD_CONCURRENCY, withPictures.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  const totalMB = (totalBytesDownloaded / (1024 * 1024)).toFixed(2);
  console.log(
    `Profile pictures processed: ${downloadedCount} downloaded (${totalBytesDownloaded} bytes / ${totalMB} MB), ${cachedCount} cached, ${failedCount} failed`,
  );

  if (!devMode && downloadedCount === 0 && cachedCount === 0) {
    throw new Error(
      `Failed to download any of the ${withPictures.length} member profile pictures from Supabase Storage.`,
    );
  }

  return pictureMap;
};

const toPublicMember = (
  row: PublicMemberRow,
  departmentShortNames: Map<string, string | null>,
  pictureMap: Map<number, { url: string }>,
): PublicMember => {
  const isBoard = row.group === "board";
  const membershipStatus: PublicMembershipStatus =
    row.group === "board" ? "core" : (row.group as PublicMembershipStatus);
  const title = isBoardTitle(row.title) ? row.title : undefined;

  const departmentName = normalizeDepartment(row.department?.trim() ?? "");
  const departments =
    departmentName && !isBoardTitle(departmentName)
      ? [
          {
            name: departmentName,
            short_name: departmentShortNames.get(departmentName) ?? null,
          },
        ]
      : [];

  const social_media: SocialMedia[] = [];
  SOCIAL_PLATFORMS.forEach((platform, idx) => {
    const raw = row[platform];
    if (!raw) return;
    const url = toProfileUrl(platform, raw);
    if (url) {
      social_media.push({
        id: idx + 1,
        platform,
        link: url,
      });
    }
  });

  return {
    id: row.id,
    name: row.name,
    is_board: isBoard,
    membership_status: membershipStatus,
    profile_picture: pictureMap.get(row.id) ?? null,
    social_media,
    departments,
    title,
  };
};

export const fetchDepartments = async (): Promise<PublicDepartment[]> => {
  const config = getSupabaseConfig();
  if (!config) return [];

  try {
    const url =
      `${config.baseUrl}/rest/v1/cms_departments` +
      `?select=${DEPARTMENT_COLUMNS}&published=eq.true&order=name.asc`;
    const rows = await fetchSupabaseJson<DepartmentRow[]>(
      url,
      config.headers,
      "cms_departments",
    );

    // Only the current departments are public; older ones (e.g. Community,
    // Education) stay in the database but are not shown.
    const departments = rows
      .filter(({ name }) => !BOARD_TITLES.includes(name as BoardTitle))
      .map(({ name, short_name, description }) => ({
        name: normalizeDepartment(name),
        short_name: short_name ? normalizeDepartment(short_name) : short_name,
        // The website's own copy wins; otherwise the database text.
        description:
          DEPARTMENT_DESCRIPTIONS[normalizeDepartment(name) as DepartmentName] || description?.trim() || null,
      }))
      .filter(({ name }) => isCurrentDepartment(name))
      .sort((a, b) => a.name.localeCompare(b.name));

    if (departments.length === 0) {
      throw new Error("Supabase cms_departments returned 0 published departments.");
    }

    return departments;
  } catch (error) {
    if (isDevMode()) {
      console.warn(
        "Could not fetch departments from Supabase in development:",
        error instanceof Error ? error.message : String(error),
      );
      return [];
    }
    throw error;
  }
};

export const fetchMembers = async (
  preloadedDepartments?: PublicDepartment[],
): Promise<PublicMember[]> => {
  const config = getSupabaseConfig();
  if (!config) return [];

  try {
    const departments = preloadedDepartments ?? (await fetchDepartments());
    const departmentShortNames = new Map<string, string | null>(
      departments.map((dep) => [dep.name, dep.short_name]),
    );

    const rows: PublicMemberRow[] = [];
    let offset = 0;

    while (true) {
      const url =
        `${config.baseUrl}/rest/v1/public_members` +
        `?select=${PUBLIC_MEMBER_COLUMNS}&group=neq.honorary&order=name.asc&limit=${PAGE_SIZE}&offset=${offset}`;
      const batch = await fetchSupabaseJson<PublicMemberRow[]>(
        url,
        config.headers,
        "public_members",
      );
      rows.push(...batch);
      if (batch.length < PAGE_SIZE) break;
      offset += PAGE_SIZE;
    }

    if (rows.length === 0) {
      throw new Error(
        "Supabase public_members returned 0 members; refusing to build an empty team page.",
      );
    }

    // The query already excludes honorary members; this keeps them out even if
    // the filter is ever dropped from the URL.
    const publicRows = rows.filter((row) => row.group !== "honorary");
    const pictureMap = await downloadProfilePictures(publicRows);
    const members = publicRows.map((row) =>
      toPublicMember(row, departmentShortNames, pictureMap),
    );

    console.log(`Fetched ${members.length} members from Supabase public_members`);
    return members;
  } catch (error) {
    if (isDevMode()) {
      console.warn(
        "Could not fetch members from Supabase in development:",
        error instanceof Error ? error.message : String(error),
      );
      return [];
    }
    throw error;
  }
};

/**
 * Active members: the board plus members (group "core"). Advisors, honorary
 * members and alumni do not count. Returns null when the member data is not
 * available, so pages can leave the number out instead of showing a wrong one.
 */
export const fetchActiveMemberCount = async (): Promise<number | null> => {
  const url = process.env.SUPABASE_URL?.trim();
  const anonKey = process.env.SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey) {
    console.warn("SUPABASE_URL and SUPABASE_ANON_KEY are not set; leaving the active member count out.");
    return null;
  }

  try {
    const rows = await fetchSupabaseJson<Pick<PublicMemberRow, "group">[]>(
      `${url.replace(/\/+$/, "")}/rest/v1/public_members?select=group&group=in.(board,core)`,
      { apikey: anonKey, Authorization: `Bearer ${anonKey}` },
      "public_members",
    );
    return rows.length > 0 ? rows.length : null;
  } catch (error) {
    console.warn(
      "Could not count active members:",
      error instanceof Error ? error.message : String(error),
    );
    return null;
  }
};
