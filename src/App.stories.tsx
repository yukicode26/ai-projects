import type { Meta, StoryObj } from '@storybook/react-vite';
import App from './App';

const meta = {
  title: 'Pages/Site',
  component: App,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof App>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Gallery: Story = {};

export const ProjectDetail: Story = { parameters: { path: '/works/before-form' } };

export const NotFound: Story = { parameters: { path: '/nothing-here' } };
