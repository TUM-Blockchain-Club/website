import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Header, type HeaderProps } from './Header';

const meta: Meta<typeof Header> = {
    title: 'Header',
    component: Header,
    parameters: {
        layout: 'fullscreen',
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const menuLinks: HeaderProps['menuLinks'] = [
    { name: 'Home', url: '#', buttonType: 'link' },
    { name: 'About', url: '#', buttonType: 'link' },
    { name: 'Events', url: '#', buttonType: 'link' },
    { name: 'Contact', url: '#', buttonType: 'primary' },
];

// Desktop version (default)
export const Desktop: Story = {
    args: {
        menuLinks,
    },
    parameters: {
        viewport: {
            defaultViewport: 'desktop',
        },
    },
};

// Mobile version
export const Mobile: Story = {
    args: {
        menuLinks,
    },
    parameters: {
        viewport: {
            defaultViewport: 'mobile1',
        },
    },
};

// With Logo version
export const WithLogo: Story = {
    args: {
        menuLinks,
        logo: '/images/brand/tbc-wordmark.png',
    },
};
