import type { VisualGuideData } from "@/components/docs/visual-guide/VisualPluginGuide";
import { customPagesFigures } from "./customPages.figures";

export const customPagesGuide: VisualGuideData = {
  pluginId: "custompage",
  slug: "custom-pages",
  component: "local_custompage",
  name: "Custom Pages",
  kind: "Moodle local plugin",
  heroTitle: <>An intranet inside Moodle, <em>with proof staff read it.</em></>,
  lede: "Build resource hubs and pages outside courses, such as a Trainer and Assessor Hub, a Student Help Centre or a privacy notice, and choose exactly who sees each one. Ask staff to confirm they've read your procedures, and export the evidence for an audit.",
  facts: ["Moodle 4.4 to 5.3", "Read confirmations", "Main menu dropdowns"],
  heroFigure: "04-hub",
  figures: customPagesFigures,
  sections: [
    {
      id: "install",
      nav: "Install",
      eyebrow: "Get started",
      title: "Install and open Custom pages",
      steps: [
        { title: "Upload the ZIP", body: "Site administration › Plugins › Install plugins, then finish the upgrade screen." },
        { title: "Open Custom pages", body: "Site administration › Appearance › Custom pages. Everything starts from this list." },
        { title: "Name your intranet", body: "Intranet settings: give the intranet home a name (for example Intranet) and add it to the main menu." },
      ],
      figures: ["01-manage"],
      cards: [
        { title: "Resource hub", body: "One page with a card for each resource. In the main menu it becomes a dropdown." },
        { title: "Single page", body: "One page on its own, such as a privacy notice, with documents and Moodle blocks." },
        { title: "One list", body: "Who can see each item, its owner, review date, how many found it helpful and how many confirmed it." },
      ],
    },
    {
      id: "hub",
      nav: "Create a hub",
      eyebrow: "Step 1",
      title: "Create a resource hub in three steps",
      intro: <p>Click <b>Create a resource hub</b>. A three-step guide walks you through it.</p>,
      steps: [
        { title: "Details", body: "Name and introduction, who it is for (everyone, visitors too, people with a role, specific people, or managers only while it's a draft), main menu, owner and review-by date." },
        { title: "Resources", body: "Add each resource: rich text or a page design made with ChatGPT, documents, a card summary and a card image. List the standards it covers, for example RTO Standards 2025 · 1.4 · Assessment." },
        { title: "Look", body: "Pick a built-in look (Classic, Trainerspace, Atelier or Studio) or upload your own design file." },
      ],
      figures: ["02-wizard"],
      tip: "Use Download the ChatGPT prompt on the Custom pages screen to get a ready-made prompt that designs a page in your brand.",
    },
    {
      id: "reading",
      nav: "What staff see",
      eyebrow: "What people see",
      title: "A modern intranet for every person",
      intro: <p>The <b>intranet home</b> shows each person what they still have to confirm, every hub they're allowed to open and what changed recently. Hubs and pages they can't open never appear, in the menu or anywhere else.</p>,
      figures: ["03-home", "04-hub"],
      cards: [
        { title: "Know where you are", body: "Breadcrumb, the hub's contents beside each page with \"Page 3 of 5\", and Previous and Next at the foot." },
        { title: "Fresh and owned", body: "Each page shows when it was updated, who looks after it, and New or Updated badges." },
        { title: "Search", body: "Hubs with six or more pages get an instant filter." },
      ],
    },
    {
      id: "confirm",
      nav: "Read confirmations",
      eyebrow: "Step 2",
      title: "\"I have read and understood this\"",
      intro: <p>Tick <b>Ask staff to confirm they have read each resource</b> on a hub, or on a single page. Readers get a Confirm panel at the foot of the page, and the date and time are recorded. After a significant change, <b>Ask everyone to confirm again</b> starts a new version and keeps the earlier confirmations as history.</p>,
      figures: ["05-page"],
      note: "Readers can also answer Was this page helpful? with Yes or No and a comment. Totals show in the Custom pages list.",
    },
    {
      id: "audit",
      nav: "Audit report",
      eyebrow: "Step 3",
      title: "Evidence for your audit",
      intro: <p><b>Read confirmations</b> lists every document against everyone it's meant for. Filter by document, hub, framework, standard, role, status or person, switch to Full history, and export CSV, Excel or a PDF that records who ran it, when and with which filters.</p>,
      figures: ["06-confirmations"],
      table: {
        head: ["Capability", "Allows", "Given to by default"],
        rows: [
          [<code>local/custompage:manage</code>, "Create, edit and delete hubs and pages", "Manager"],
          [<code>local/custompage:viewconfirmations</code>, "Open and export the read confirmations report", "Manager"],
        ],
      },
    },
  ],
  faq: [
    { q: "Can visitors who aren't logged in see a page?", a: "Yes, if you choose Everyone, including visitors who are not logged in. Use it for public pages such as a privacy notice." },
    { q: "Do I need to know HTML?", a: "No. Use the text editor, or download the ChatGPT prompt and upload the design it gives you." },
    { q: "What happens when a review date passes?", a: "Managers see Review was due on the page and in the Custom pages list until someone updates the review date." },
    { q: "Which Moodle versions?", a: "Moodle 4.4 to 5.3. We built this guide on Moodle 5.3.2." },
  ],
  compatibility: "Moodle 4.4 to 5.3 · Boost-based themes",
  releaseNote: "Screens in this guide are from version 2.3.0 on Moodle 5.3.2. No AI credits are used.",
};
