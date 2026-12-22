import { defineMain } from '@storybook/nextjs-vite/node';

export default defineMain({
  "stories": [
    "../components/**/*.stories.tsx",
  ],
  "addons": [
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/nextjs-vite",
  "staticDirs": [
    "../public"
  ]
});
