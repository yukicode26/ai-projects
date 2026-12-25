import type { Meta, StoryObj } from '@storybook/react-vite';
import { projects } from '../../data/projects';
import { ProjectTile } from './ProjectTile';

const meta = {
  title: 'Components/ProjectTile',
  component: ProjectTile,
  tags: ['autodocs'],
  args: { project: projects[0] },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProjectTile>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Shown when a project has no screenshot yet. */
export const Placeholder: Story = {
  args: { project: { ...projects[0], image: undefined } },
};
