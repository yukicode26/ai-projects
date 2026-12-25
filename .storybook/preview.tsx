import type { Preview } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router';
import '../src/index.css';

const preview: Preview = {
  decorators: [
    (Story, { parameters }) => (
      <MemoryRouter initialEntries={[parameters.path ?? '/']}>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    backgrounds: { disabled: true },
    a11y: { test: 'todo' },
  },
};

export default preview;
