import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'TMF Open API Portal',
  tagline: 'Standardizing the Future of Telecom',
  favicon: 'img/favicon.ico',

  // Future flags
  future: {
    v4: true,
  },

  // Set the production url of your site here
  url: 'https://Nitesh123-Nits.github.io',
  baseUrl: '/tmf-openapi-docs/',

  // GitHub pages deployment config.
  organizationName: 'Nitesh123-Nits',
  projectName: 'tmf-openapi-docs',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: {
          showReadingTime: true,
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'TMF Portal',
      logo: {
        alt: 'TMF Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {to: '/blog', label: 'Blog', position: 'left'},
        {
          href: 'https://github.com/Nitesh123-Nits/tmf-openapi-docs',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Introduction',
              to: '/docs/intro',
            },
            {
              label: 'Design Guidelines',
              to: '/docs/design-guidelines',
            },
            {
              label: 'Implementation Guide',
              to: '/docs/implementation-guide',
            },
          ],
        },
        {
          title: 'Community & Standards',
          items: [
            {
              label: 'TM Forum Official',
              href: 'https://www.tmforum.org/',
            },
            {
              label: 'Open API Table',
              href: 'https://www.tmforum.org/open-apis/',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'Blog',
              to: '/blog',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/Nitesh123-Nits/tmf-openapi-docs',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} TMF Documentation Portal. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['java', 'json'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
