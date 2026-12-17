import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { ChevronRightIcon } from '@radix-ui/react-icons';

import { Button } from './Button';

const meta = {
  title: 'Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: { onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CTA: Story = {
  args: {
    buttonType: 'cta',
    children: 'Call to Action',
  },
};

export const CTAWithIcon: Story = {
  args: {
    buttonType: 'cta',
    children: 'Call to Action',
    Icon: ChevronRightIcon,
  },
};


export const Primary: Story = {
  args: {
    buttonType: 'primary',
    children: 'Primary',
  },
};

export const PrimaryWithButton: Story = {
  args: {
    buttonType: 'primary',
    children: 'Primary',
    Icon: ChevronRightIcon,
  },
};

export const Secondary: Story = {
  args: {
    buttonType: 'secondary',
    children: 'Secondary',
    Icon: ChevronRightIcon,
  },
};

export const Link: Story = {
  args: {
    buttonType: 'link',
    children: 'Link',
  },
};
