// @ts-check
const { themes } = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'FluxMenu Wiki',
  tagline: 'FluxMenu 的 YAML 配置与使用文档',
  url: 'https://lico16zy.github.io',
  baseUrl: '/FluxMenuWiki/',
  organizationName: 'LiCo16zy',
  projectName: 'FluxMenuWiki',
  trailingSlash: false,
  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',
  i18n: { defaultLocale: 'zh-Hans', locales: ['zh-Hans'] },
  presets: [
    [
      'classic',
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/LiCo16zy/FluxMenuWiki/edit/main/',
        },
        blog: false,
        theme: { customCss: require.resolve('./src/css/custom.css') },
      }),
    ],
  ],
  themeConfig: ({
    navbar: {
      title: 'FluxMenu Wiki',
      items: [
        { type: 'docSidebar', sidebarId: 'wiki', position: 'left', label: '文档' },
        { href: 'https://github.com/LiCo16zy/FluxMenuWiki', label: 'GitHub', position: 'right' },
      ],
    },
    footer: { style: 'dark', copyright: `© ${new Date().getFullYear()} FluxMenu` },
    docs: { sidebar: { hideable: true } },
    prism: { theme: themes.github, darkTheme: themes.dracula, additionalLanguages: ['yaml', 'java'] },
  }),
};

module.exports = config;
