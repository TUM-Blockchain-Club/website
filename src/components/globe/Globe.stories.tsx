import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Globe } from './Globe';

const meta = {
  title: 'Globe',
  component: Globe,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    rotationSpeed: { control: { type: 'number' }, defaultValue: 0.001 },
    flyingDotCount: { control: { type: 'number' }, defaultValue: 25 },
  },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Default: Story = {
  args: {
    rotationSpeed: 0.001,
    flyingDotCount: 25,
  },
};
