import { config } from '../src/utils/config.jsx'

const defaultConfig = {
  //-- SITE SETTINGS -----
  author: "@BaokhoaVu",
  siteTitle: config.site.title,
  siteShortTitle: "BV", // Used as logo text in header, footer, and splash screen
  siteHeader: "content/male.jpg",
  siteDescription: config.site.description,
  siteUrl: config.site.url,
  siteLanguage: "en_US",
  siteIcon: "content/favicon.png", // Relative to gatsby-config file
  seoTitleSuffix: "Portfolio Minimal", // SEO title syntax will be e.g. "Imprint - {seoTitleSuffix}"

  // -- THEME SETTINGS -----
  colors: {
    lightTheme: {
      primary: "#000000",
      secondary: "#bdbdbd",
      tertiary: "#F2F2F2",
      text: "#000000",
      subtext: "#555555",
      background: "#cdcdd8",
      card: "#fff",
      scrollBar: "rgba(0, 0, 0, 0.5)",
      boxShadow: "#bdbdbd",
      boxShadowHover: "#bdbdbd",
    },
    darkTheme: {
      primary: "#FAFAFA",
      secondary: "#2A2926",
      tertiary: "#252525",
      text: "rgba(255, 255, 255, 0.87)",
      subtext: "#AAAAAA",
      background: "#121212",
      card: "#1C1C1C",
      scrollBar: "rgba(255, 255, 255, 0.5)",
      boxShadow: "rgba(0, 0, 0, 0.16)",
      boxShadowHover: "rgba(0, 0, 0, 0.32)",
    },
  },
  fonts: {
    primary: "Arial, sans-serif",
  },

  //-- SOCIAL MEDIA SETTINGS -----
  // There are icons available for the following platforms:
  // Medium, GitHub, LinkedIn, XING, Behance
  socialMedia: [
    {
      name: "Linkedin",
      url: config.social.linkedin,
    },
    {
      name: "Github",
      url: config.social.github,
    },
  ],

  //-- NAVIGATION SETTINGS -----
  navLinks: {
    menu: [
      //   {
      //     name: "Articles",
      //     url: "/#articles",
      //   },
      {
        name: "About Me",
        url: "/#about",
      },
      {
        name: "Projects",
        url: "/#projects",
      },
    ],
    button: {
      name: "Contact",
      url: "/#contact",
    },
  },
  footerLinks: [
    {
      name: "Privacy",
      url: "/privacy",
    },
    {
      name: "Imprint",
      url: "/imprint",
    },
  ],
}

export default defaultConfig

// Named exports for individual properties
export const { navLinks, footerLinks, socialMedia } = defaultConfig
export { config } from '../src/utils/config.jsx'
