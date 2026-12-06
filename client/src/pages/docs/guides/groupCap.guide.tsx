import type { VisualGuideData } from "@/components/docs/visual-guide/VisualPluginGuide";
import { groupCapFigures } from "./groupCap.figures";

export const groupCapGuide: VisualGuideData = {
  pluginId: "groupcap",
  slug: "group-membership-limit",
  component: "local_groupcap",
  name: "Group Membership Limit",
  kind: "Moodle local plugin",
  heroTitle: <>Set a <em>maximum size</em> for any Moodle group.</>,
  lede: "Give each group a member limit, such as 8 places in the Tuesday intake. Once a group is full, Moodle refuses new members however they are added, and tells the person adding them why.",
  facts: ["Moodle 4.0 to 5.3", "Works with every way of adding members", "Set per group"],
  heroFigure: "02-groupform",
  figures: groupCapFigures,
  sections: [
    {
      id: "install",
      nav: "Install and unlock",
      eyebrow: "Get started",
      title: "Install and unlock",
      steps: [
        { title: "Upload the ZIP", body: "Site administration › Plugins › Install plugins, then finish the upgrade screen." },
        { title: "Add your LMS Labs Site ID and API key", body: <>Site administration › Plugins › Local plugins › Group Membership Limit. If LMS Labs Central Config is installed, its Site ID and API key are used first and you can leave these blank.</> },
        { title: "Unlock once", body: "The plugin checks your LMS Labs account and unlocks permanently. Until it is unlocked, group sizes are not enforced." },
      ],
      figures: ["01-settings"],
    },
    {
      id: "limit",
      nav: "Set a limit",
      eyebrow: "Step 1",
      title: "Set the maximum for a group",
      intro: <p>Open the course › Participants › Groups, select a group and choose <b>Edit group settings</b>. A <b>Group Membership Limit</b> section sits just above Save changes.</p>,
      steps: [
        { title: "Enter the maximum", body: "Type the number of places, for example 8. Enter 0 for no limit." },
        { title: "Save changes", body: "The limit applies straight away. New groups get the same field when you create them." },
      ],
      figures: ["02-groupform"],
    },
    {
      id: "full",
      nav: "When a group is full",
      eyebrow: "Step 2",
      title: "What happens when a group is full",
      intro: <p>Moodle's Groups page shows each group's member count. Tuesday evening intake has 8 members and a limit of 8, so it is full.</p>,
      figures: ["03-groups", "04-full"],
      cards: [
        { title: "Adding by hand", body: "On Add/remove users, the extra person is not added and a warning names them and the group." },
        { title: "Group enrolment keys", body: "Learners who self-enrol with a full group's key are enrolled in the course but not placed in the group." },
        { title: "Uploads and other tools", body: "User uploads and any other tool or plugin that adds group members are held to the same limit." },
      ],
      tip: "Need one more place? Raise the maximum in the group's settings, then add the person again.",
    },
  ],
  faq: [
    { q: "Does it remove people if I lower a limit?", a: "No. Existing members stay. The limit only stops new members while the group is at or over it." },
    { q: "Does it count teachers?", a: "Yes, the limit counts every group member. Keep teachers out of capped groups, or allow for them in the number." },
    { q: "What does 0 mean?", a: "No limit. This is the default for every group." },
    { q: "Where are limits stored?", a: "In the plugin's own table, one row per capped group. No personal data is stored." },
  ],
  compatibility: "Moodle 4.0 to 5.3 · PHP 7.4+",
  releaseNote: "Screens in this guide are from version 1.0.15 on Moodle 5.3.2.",
  marketplace: {
    shortDescription: "Give any Moodle group a maximum number of members. Full groups refuse new members however they are added.",
    descriptionHtml: "<div><p><strong>Group Membership Limit</strong> adds a Maximum members field to every group's settings.</p><ul><li>Set a limit per group, or 0 for no limit.</li><li>When a group is full, new members are refused whether they are added by hand, by group enrolment key, by upload or by another plugin.</li><li>The person adding them sees a clear warning naming the learner and the group.</li><li>Existing members are never removed.</li></ul><p>Full illustrated guide: https://lms-labs.com/docs/group-membership-limit</p></div>",
    screenshots: ["02-groupform", "04-full", "03-groups"],
  },
};
