import type { VisualGuideData } from "@/components/docs/visual-guide/VisualPluginGuide";
import { siteFontFigures } from "./siteFont.figures";

export const siteFontGuide: VisualGuideData = {
  pluginId: "sitefont",
  slug: "change-site-font",
  component: "local_sitefont",
  name: "Change Site Font",
  kind: "Moodle local plugin",
  heroTitle: <>A new font for your whole Moodle. <em>No theme edits.</em></>,
  lede: "Choose one of ten Google fonts, or the system font, and set the body size, weights, heading scale and line spacing. Every page on the site changes at once, and you never touch theme code.",
  facts: ["Moodle 4.0 to 5.3", "10 Google fonts", "Works with any theme"],
  heroFigure: "03-after",
  figures: siteFontFigures,
  sections: [
    {
      id: "install",
      nav: "Install",
      eyebrow: "Get started",
      title: "Install and unlock",
      steps: [
        { title: "Upload the ZIP", body: "Site administration › Plugins › Install plugins, then finish the upgrade screen." },
        { title: "Unlock it", body: "Enter your LMS Labs Site ID and API key at the top of the settings page, and unlock the plugin from your lms-labs.com dashboard. Fonts are only applied once it is unlocked." },
        { title: "Pick your font", body: "Site administration › Plugins › Local plugins › Change Site Font (next step)." },
      ],
    },
    {
      id: "settings",
      nav: "Font settings",
      eyebrow: "Step 1",
      title: "Choose the font and fine-tune it",
      intro: <p>Every option is a drop-down, so there is nothing to type and no CSS to write. Save, and the new font is used on the next page load.</p>,
      figures: ["01-settings"],
      table: {
        head: ["Setting", "Choices", "Default"],
        rows: [
          ["Font family", "Inter, Roboto, Poppins, Lato, Montserrat, Open Sans, Source Sans Pro, Nunito, Raleway, Work Sans, System default", "Inter"],
          ["Body size", "12px to 18px", "16px"],
          ["Body weight", "300 light, 400 normal, 500 medium", "400"],
          ["Heading weight", "500 medium, 600 semi-bold, 700 bold", "600"],
          ["Heading scale", "1.0x to 1.3x", "1.1x"],
          ["Line height", "1.3 compact to 1.7 relaxed", "1.5"],
        ],
      },
    },
    {
      id: "result",
      nav: "Before and after",
      eyebrow: "The result",
      title: "Same page, new look",
      intro: <p>Here is a course page before and after switching to Poppins with bold headings at 1.2x and 1.6 line spacing. Headings, activity names, menus and body text all change together.</p>,
      figures: ["02-before", "03-after"],
      tip: "For long reading, try Inter or Source Sans Pro at 16px with a 1.6 line height.",
    },
    {
      id: "how",
      nav: "How it works",
      eyebrow: "Reference",
      title: "How it works",
      cards: [
        { title: "One stylesheet", body: "The plugin adds a small block of CSS to the page head, using your settings. Your theme files are never changed." },
        { title: "Google Fonts", body: "The chosen font is loaded from Google Fonts (fonts.googleapis.com) in weights 300 to 700. Choose System default to load nothing from Google." },
        { title: "Easy to undo", body: "Pick System default, or uninstall the plugin, and the theme's own font comes straight back." },
      ],
    },
  ],
  faq: [
    { q: "Does it work with my theme?", a: "Yes. It sets fonts with CSS on top of whatever theme you use, including Boost-based themes." },
    { q: "Will it slow pages down?", a: "It adds one font request to Google Fonts, which browsers cache after the first visit. System default adds none." },
    { q: "Can I use a font that's not in the list?", a: "Not yet. The list covers the most readable Google fonts for learning sites." },
    { q: "Which Moodle versions?", a: "The release declares Moodle 4.0 to 5.0. We built this guide on Moodle 5.3.2, where it worked without changes." },
  ],
  compatibility: "Declared Moodle 4.0 to 5.0, checked on 5.3.2 · Any theme",
  releaseNote: "Screens in this guide are from version 1.0.20 on Moodle 5.3.2. No AI credits are used after unlocking.",
  marketplace: {
    shortDescription: "Change the font across your whole Moodle site from one settings page: ten Google fonts, sizes, weights, heading scale and line height. No theme edits.",
    descriptionHtml: "<div><p><strong>Change Site Font</strong> sets the font for every page on your Moodle site from one settings page.</p><h3>Choose and fine-tune</h3><ul><li>Inter, Roboto, Poppins, Lato, Montserrat, Open Sans, Source Sans Pro, Nunito, Raleway, Work Sans or the system font</li><li>Body size, body weight and heading weight</li><li>Heading scale and line height</li></ul><h3>No theme edits</h3><p>The plugin adds a small stylesheet to the page head. Your theme is never changed, and choosing System default puts the theme's font straight back.</p><p>Full illustrated guide: https://lms-labs.com/docs/change-site-font</p></div>",
    screenshots: ["03-after", "01-settings", "02-before"],
  },
};
