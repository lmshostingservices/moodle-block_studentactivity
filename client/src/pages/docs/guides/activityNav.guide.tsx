import type { VisualGuideData } from "@/components/docs/visual-guide/VisualPluginGuide";
import { activityNavFigures } from "./activityNav.figures";

export const activityNavGuide: VisualGuideData = {
  pluginId: "activitynav",
  slug: "activity-navigation",
  component: "local_activitynav",
  name: "Activity Navigation",
  kind: "Moodle local plugin",
  heroTitle: <>Previous. Next. <em>Locked until it's done.</em></>,
  lede: "Adds Previous Activity and Next Activity buttons to the top of every activity page, so learners move through a course in order. Turn on the completion lock and Next stays greyed out until the learner meets the activity's completion requirement.",
  facts: ["Moodle 4.0 to 5.3", "Every activity type", "Matches your theme colour"],
  heroFigure: "03-locked",
  figures: activityNavFigures,
  sections: [
    {
      id: "install",
      nav: "Install",
      eyebrow: "Get started",
      title: "Install and switch on",
      steps: [
        { title: "Upload the ZIP", body: "Site administration › Plugins › Install plugins, then finish the upgrade screen." },
        { title: "Add your LMS Labs details", body: "Enter your LMS Labs Site ID and API key at the top of the settings page." },
        { title: "Switch it on", body: "Site administration › Plugins › Local plugins › Activity Navigation. Tick Enable activity navigation and save." },
        { title: "Choose the completion lock", body: "Tick Require completion if learners must finish each activity before moving on." },
      ],
      figures: ["01-settings"],
      table: {
        head: ["Setting", "What it does"],
        rows: [
          ["Enable activity navigation", "Shows the buttons on every activity page, site-wide."],
          ["Require completion", "Next stays locked until the current activity's completion requirement is met."],
          ["Show previous", "Shows the Previous Activity button."],
          ["Show next", "Shows the Next Activity button (locked if Require completion is on)."],
        ],
      },
    },
    {
      id: "unlocked",
      nav: "Moving on",
      eyebrow: "What learners see",
      title: "Done? Next is one click away",
      intro: <p>The buttons sit top right, under the activity header. When the activity is complete, <b>Next Activity</b> opens the next visible activity in the course, following the order in the course index.</p>,
      figures: ["02-unlocked", "04-page"],
      tip: "Hidden activities and activities in hidden sections are skipped automatically.",
    },
    {
      id: "locked",
      nav: "Completion lock",
      eyebrow: "Completion lock",
      title: "Not done yet? Next waits",
      intro: <p>With Require completion on, a learner who hasn't met the requirement sees Next Activity greyed out with a padlock. Hovering shows <i>Complete this activity to unlock the next one</i>. When they mark it done, or the requirement is met on the page, the button unlocks without a reload.</p>,
      figures: ["03-locked"],
      note: "Newer Moodle versions also show their own Previous and Next links at the bottom of activity pages, and learners can still use the course index. This plugin locks its own button only. To enforce order strictly, add Moodle access restrictions (Restrict access › Activity completion) as well.",
    },
    {
      id: "reference",
      nav: "Permissions",
      eyebrow: "Reference",
      title: "Who sees the buttons",
      table: {
        head: ["Capability", "Allows", "Given to by default"],
        rows: [[<code>local/activitynav:view</code>, "See the Previous and Next buttons on activity pages", "Student, Teacher, Non-editing teacher, Manager"]],
      },
      cards: [
        { title: "Theme aware", body: "The hover colour is taken from your theme's primary colour." },
        { title: "Dark mode", body: "The buttons switch to dark colours when the learner's device uses dark mode." },
        { title: "Mobile", body: "On small screens the labels collapse to arrows to save space." },
      ],
    },
  ],
  faq: [
    { q: "Which activities get the buttons?", a: "Every activity page in a course (quiz, assignment, page, forum, SCORM and so on). Course and dashboard pages are unchanged." },
    { q: "What decides the order?", a: "The order in the course index, which is the order of activities on the course page." },
    { q: "What if an activity has no completion tracking?", a: "Next is never locked on it." },
    { q: "Which Moodle versions?", a: "The release declares Moodle 4.0 to 5.0. We built this guide on Moodle 5.3.2, where it worked without changes." },
  ],
  compatibility: "Declared Moodle 4.0 to 5.0, checked on 5.3.2 · Any theme based on Boost",
  releaseNote: "Screens in this guide are from version 1.5.4 on Moodle 5.3.2. No AI credits are used.",
  marketplace: {
    shortDescription: "Previous and Next Activity buttons on every activity page, with an optional completion lock that keeps Next closed until the activity is done.",
    descriptionHtml: "<div><p><strong>Activity Navigation</strong> adds Previous Activity and Next Activity buttons to the top of every activity page so learners move through a course in order.</p><h3>Completion lock</h3><p>Turn on Require completion and Next stays greyed out with a padlock until the learner meets the activity's completion requirement. It unlocks on the page as soon as they do.</p><h3>Fits your site</h3><ul><li>Follows the course index order and skips hidden activities</li><li>Picks up your theme's primary colour</li><li>Dark mode and mobile friendly</li></ul><p>Full illustrated guide: https://lms-labs.com/docs/activity-navigation</p></div>",
    screenshots: ["03-locked", "02-unlocked", "01-settings"],
  },
};
