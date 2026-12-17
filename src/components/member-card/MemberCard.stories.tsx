import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { MemberCard } from './MemberCard';
import type { PublicMember } from '@/lib/memberData';

const meta: Meta<typeof MemberCard> = {
    title: 'MemberCard',
    component: MemberCard,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Mock member data
const mockMember: PublicMember = {
    id: 1,
    name: 'John Doe',
    membership_status: 'core',
    is_board: false,
    profile_picture: {
        url: '/images/wall/ethberlin.webp',
    },
    social_media: [
        {
            id: 1,
            platform: 'linkedin',
            link: 'https://linkedin.com/in/johndoe',
        },
        {
            id: 2,
            platform: 'github',
            link: 'https://github.com/johndoe',
        }
    ],
    departments: [
        {
            name: 'IT & Development',
            short_name: 'IT & Dev',
        }
    ],
};

// Default story
export const Default: Story = {
    args: {
        member: mockMember,
    },
};

// Without Profile Picture
export const WithoutProfilePicture: Story = {
    args: {
        member: {
            ...mockMember,
            profile_picture: null,
        },
    },
};

// Alumni Member
export const AlumniMember: Story = {
    args: {
        member: {
            ...mockMember,
            name: 'Jane Smith',
            membership_status: 'alumni',
        },
    },
};
