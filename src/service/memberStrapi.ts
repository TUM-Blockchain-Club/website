import axios from "axios";
import fs from "fs";
import path from "path";

export const MembershipStatus = [
    "core",
    "trainees",
    "passive",
    "alumni",
    "advisor",
    "kicked_out",
    "exit",
    "supporting",
    "honorary",
    "unknown",
] as const;

export const Degree = [
    "bachelor",
    "master",
    "phd",
] as const;

export interface ImageFormat {
    name: string;
    hash: string;
    ext: string;
    mime: string;
    path: string | null;
    width: number;
    height: number;
    size: number;
    sizeInBytes: number;
    url: string;
}

export interface ProfilePicture {
    id: number;
    documentId: string;
    name: string;
    alternativeText: string | null;
    caption: string | null;
    width: number;
    height: number;
    formats: {
        thumbnail: ImageFormat;
        large: ImageFormat;
        medium: ImageFormat;
        small: ImageFormat;
        [key: string]: ImageFormat;
    };
    hash: string;
    ext: string;
    mime: string;
    size: number;
    url: string;
    previewUrl: string | null;
    provider: string;
    provider_metadata: never | null;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
}

export interface SocialMedia {
    id: number;
    platform: string | null;
    link: string;
}

export interface Department {
    id: number;
    documentId: string;
    name: string;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    discord_role_id: string | null;
    description: string | null;
    short_name: string | null;
}

export interface Member {
    id: number;
    documentId: string;
    name: string;
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    is_board: boolean;
    membership_status?: (typeof MembershipStatus)[number] | null;
    degree?: (typeof Degree)[number] | null;
    email?: string | null;
    profile_picture?: ProfilePicture | null;
    social_media?: SocialMedia[];
    departments?: Department[];
}

// Pages pass this data to client components, so all of it ends up in the public
// page source. Add a field here only if the page displays it.
export type PublicDepartment = Pick<Department, "name" | "short_name" | "description">;

// The member database keeps these titles in the department field, so Strapi holds
// them as departments. The website shows them as a title, not as a department.
export type BoardTitle = "President" | "Vice President";
const BOARD_TITLES: readonly string[] = ["President", "Vice President"] satisfies BoardTitle[];

export type PublicMember = Pick<Member, "id" | "name" | "is_board" | "membership_status"> & {
    profile_picture: Pick<ProfilePicture, "url"> | null;
    social_media: SocialMedia[];
    departments: Pick<Department, "name" | "short_name">[];
    title?: BoardTitle;
};

const PUBLIC_STATUSES: readonly string[] = ["core", "trainees", "alumni", "advisor", "supporting", "honorary"];
// The platforms MemberCard has an icon for.
const PUBLIC_PLATFORMS: readonly string[] = ["github", "linkedin", "twitter", "x", "x (twitter)", "facebook", "instagram", "youtube", "tiktok"];

const isPublicMember = (member: Member) =>
    PUBLIC_STATUSES.includes(member.membership_status ?? "");

const PROFILE_BASE_URLS: Record<string, string> = {
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/in/",
    twitter: "https://x.com/",
    x: "https://x.com/",
    "x (twitter)": "https://x.com/",
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/@",
    tiktok: "https://www.tiktok.com/@",
};

// Social fields are free text: full URLs, addresses without "https://" and bare
// handles all occur. Returns null when no profile address can be derived.
const toProfileUrl = (platform: string, value: string) => {
    const text = value.trim();
    if (/^https?:\/\//i.test(text)) return text;
    if (/^(www\.|([\w-]+\.)+[a-z]{2,}\/)/i.test(text)) return `https://${text}`;

    const handle = text.startsWith("@") ? text.slice(1).split(/\s/)[0] : text;
    const baseUrl = PROFILE_BASE_URLS[platform.toLowerCase()];
    return baseUrl && /^[\w.-]*[a-z0-9][\w.-]*$/i.test(handle) ? baseUrl + handle : null;
};

const toPublicMember = (member: Member): PublicMember => ({
    id: member.id,
    name: member.name,
    is_board: member.is_board,
    membership_status: member.membership_status,
    profile_picture: member.profile_picture ? { url: member.profile_picture.url } : null,
    social_media: (member.social_media ?? []).flatMap(({ id, platform, link }) => {
        if (!platform || !PUBLIC_PLATFORMS.includes(platform.toLowerCase())) return [];
        const url = toProfileUrl(platform, link ?? "");
        return url ? [{ id, platform, link: url }] : [];
    }),
    departments: (member.departments ?? [])
        .filter(({ name }) => !BOARD_TITLES.includes(name))
        .map(({ name, short_name }) => ({ name, short_name })),
    title: member.departments?.find(({ name }) => BOARD_TITLES.includes(name))?.name as BoardTitle | undefined,
});

const CACHE_DURATION_DAYS = Number(process.env.IMAGE_CACHE_DURATION_DAYS) || 1;
const CACHE_DURATION_MS = CACHE_DURATION_DAYS * 24 * 60 * 60 * 1000;
const STRAPI_API_URL = "https://strapi.rbg.tum-blockchain.com";

const getStrapiHeaders = () => {
    if (!process.env.STRAPI_API_TOKEN) {
        console.warn("STRAPI_API_TOKEN is not set. Skipping Strapi content fetch.");
        return null;
    }

    return {
        Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
    };
};

const handleStrapiError = (error: unknown, resource: string) => {
    if (axios.isAxiosError(error)) {
        console.warn(`Could not fetch ${resource} from Strapi: ${error.response?.status ?? error.code}`);
        return;
    }

    console.warn(`Could not fetch ${resource} from Strapi:`, error);
};

export const fetchDepartments = async () : Promise<PublicDepartment[]> => {
    const headers = getStrapiHeaders();
    if (!headers) return [];

    const departments: Department[] = [];
    let hasMore = true;
    let page = 1;

    try {
        do {
            const res = await axios.get(
                `${STRAPI_API_URL}/api/Departments?sort=name:asc&pagination[page]=${page}&pagination[pageSize]=25`,
                { headers }
            )

            departments.push(...res.data.data);
            hasMore = res.data.meta.pagination.page < res.data.meta.pagination.pageCount;
            page = page + 1;

        } while (hasMore);
    } catch (error) {
        handleStrapiError(error, "departments");
        return [];
    }

    return departments
        .filter(({ name }) => !BOARD_TITLES.includes(name))
        .map(({ name, short_name, description }) => ({ name, short_name, description }));
}

export const fetchMembers = async () : Promise<PublicMember[]> => {    
    const headers = getStrapiHeaders();
    if (!headers) return [];

    const members: PublicMember[] = [];

    let hasMore = true;
    let page = 1;
    try {
        do {
            const res = await axios.get(
                `${STRAPI_API_URL}/api/Members?sort=name:asc&pagination[page]=${page}&pagination[pageSize]=25&populate=*`,
                { headers }
            )

            for (const member of res.data.data as Member[]) {
                if (!isPublicMember(member)) continue;
                if (member.profile_picture) {
                    await downloadProfilePicture(member);
                }
                members.push(toPublicMember(member));
            }
            
            hasMore = res.data.meta.pagination.page < res.data.meta.pagination.pageCount;

            page = page + 1;
        } while (hasMore);
    } catch (error) {
        handleStrapiError(error, "members");
        return [];
    }
    console.log(`Fetched ${members.length} members in ${page} requests`);

    return members;
}

const downloadProfilePicture = async (member: Member) => {
    if (!member.profile_picture || !member.profile_picture.url) return;
    
    try {
        // Create directory if it doesn't exist
        const membersDir = path.join(process.cwd(), 'public', 'members');
        if (!fs.existsSync(membersDir)) {
            fs.mkdirSync(membersDir, { recursive: true });
        }
    
        // Base image filename & path
        const ext = member.profile_picture.ext || '.webp';
        const fileName = `${member.documentId}${ext}`;
        const filePath = path.join(membersDir, fileName);
        const filePublicUrl = `/members/${fileName}`;
    
        // Check cache freshness
        if (fs.existsSync(filePath)) {
            const { mtimeMs } = fs.statSync(filePath);
            if (Date.now() - mtimeMs < CACHE_DURATION_MS) {
                console.log(`Using cached profile picture for ${member.name}`);
                member.profile_picture.url = filePublicUrl;
            } else {
                fs.unlinkSync(filePath);
            }
        }
    
        // Download base image if missing
        if (!fs.existsSync(filePath)) {
            const response = await axios({
                url: STRAPI_API_URL + member.profile_picture.url,
                method: 'GET',
                responseType: 'stream'
            });

            const writer = fs.createWriteStream(filePath);
            response.data.pipe(writer);
            
            await new Promise<void>((resolve, reject) => {
                writer.on('finish', () => resolve());
                writer.on('error', reject);
            });
            console.log(`Downloaded profile picture for ${member.name}`);

            const publicUrl = `/members/${fileName}`;
            member.profile_picture.url = publicUrl;
        }
    
    } catch (error) {
        console.error(`Error downloading profile picture for ${member.name}:`, error);
    }
}
