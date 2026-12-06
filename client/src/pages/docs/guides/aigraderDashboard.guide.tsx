import type { VisualGuideData } from "@/components/docs/visual-guide/VisualPluginGuide";
import { aigraderDashboardFigures } from "./aigraderDashboard.figures";

export const aigraderDashboardGuide: VisualGuideData = {
  pluginId: "dashboard",
  slug: "dashboard-block",
  component: "block_aigrader_dashboard",
  name: "AI Essay Grader dashboard",
  kind: "Moodle block",
  heroTitle: <>Your essay marking queue, <em>across every course</em>, on the Dashboard.</>,
  lede: "The AI Essay Grader dashboard block counts the quiz essays waiting for a mark in every course you grade, flags the overdue ones, and takes you straight to AI Essay Grader with Grade now. Optional emails tell markers when new essays arrive or go overdue.",
  facts: ["Moodle 4.4 to 5.3", "No per-use AI credits", "Works with AI Essay Grader"],
  heroFigure: "01-block",
  figures: aigraderDashboardFigures,
  sections: [
    {
      id: "install",
      nav: "Install and add the block",
      eyebrow: "Get started",
      title: "Install and add the block",
      steps: [
        { title: "Upload the ZIP", body: <>Go to Site administration › Plugins › Install plugins, upload the ZIP and finish the upgrade screen.</> },
        { title: "Install AI Essay Grader too", body: <>Grade now opens the <a href="/docs/ai-grader">AI Essay Grader</a> quiz report, where markers generate, edit and approve marks. The block counts essays without it, but the links need it.</> },
        { title: "Add it to the Dashboard", body: <>Turn Edit mode on in your Dashboard and add <b>AI Essay Grader dashboard</b>. To give it to every marker, add it to Site administration › Appearance › Default Dashboard page.</> },
      ],
      tip: "Learners never see a queue: the block only counts courses where you can grade quizzes.",
    },
    {
      id: "queue",
      nav: "The marking queue",
      eyebrow: "Step 1",
      title: "Read the queue",
      intro: <p>Four tiles sum up the work, then each quiz with essays waiting gets a row.</p>,
      figures: ["01-block"],
      table: {
        head: ["Part", "What it shows"],
        rows: [
          ["Essays to grade", "Finished quiz attempts with an essay answer still waiting for a manual mark."],
          ["Overdue", "Essays that have waited longer than the overdue threshold (24 hours unless changed)."],
          ["Quiz rows", "The quiz, its course, how many essays wait, and whether the oldest is overdue and for how long."],
          ["Grade now", "Opens Quiz › Results › AI Essay Grader for that quiz. Marking and approval happen there, not in the block."],
        ],
      },
      note: "AI suggestions are drafts. No mark reaches the gradebook until a grader checks and approves it, and the block says so under the table.",
    },
    {
      id: "allcourses",
      nav: "All courses",
      eyebrow: "Step 2",
      title: "See the whole queue",
      intro: <p>The block shows up to 10 courses. Select <b>All courses</b> under the table for the full list across every course you grade.</p>,
      figures: ["02-viewall"],
      cards: [
        { title: "Teachers", body: "See the courses where they are actively enrolled and can grade." },
        { title: "Site administrators", body: "See every visible course (the 500 most recently changed) and get a View Activity Report link to the site-wide AI Essay Grader report." },
      ],
    },
    {
      id: "settings",
      nav: "Email alerts and settings",
      eyebrow: "Step 3",
      title: "Set up email alerts",
      intro: <p>An administrator sets these once for the whole site at Site administration › Plugins › Blocks › AI Essay Grader dashboard.</p>,
      figures: ["03-settings"],
      table: {
        head: ["Setting", "What it does"],
        rows: [
          ["Notification email and CC email", "Who gets the alert emails."],
          ["Notify about new essays", "Email when new essays are submitted for grading."],
          ["Notify about overdue essays", "Email when essays wait beyond the threshold."],
          ["Hide submissions from inactive students", "Leave out essays from suspended, expired or unenrolled students. By default it follows the AI Essay Grader setting, so both show the same totals."],
          ["Overdue after (hours)", "How long an essay can wait before it counts as overdue. Default 24."],
          ["Dashboard cache lifetime", "How long figures are reused, in seconds. Default 900. A scheduled task refreshes them every five minutes; 0 recalculates on every page load."],
          ["Notification frequency", "Instant, or an hourly, daily or weekly digest. Emails read live data, not the cache."],
        ],
      },
      note: "Emails rely on Moodle cron and your site's outgoing mail. Keep the scheduled task Refresh AI Essay Grader dashboard figures enabled.",
    },
    {
      id: "permissions",
      nav: "Permissions",
      eyebrow: "Reference",
      title: "Permissions",
      table: {
        head: ["Capability", "Allows", "Given to by default"],
        rows: [
          [<code>block/aigrader_dashboard:myaddinstance</code>, "Add the block to your own Dashboard", "Authenticated user"],
          [<code>block/aigrader_dashboard:addinstance</code>, "Add the block to a course or site page", "Editing teacher, Manager"],
          [<code>block/aigrader_dashboard:viewall</code>, "Open the All courses page", "Editing teacher, Manager"],
        ],
      },
    },
  ],
  faq: [
    { q: "Does the block use AI credits?", a: "No. It only counts and links. AI credits are used in AI Essay Grader when a marker asks for a suggestion." },
    { q: "The count is lower than the essays I can see in the quiz. Why?", a: "Blank answers are not counted, and by default nor are essays from students whose enrolment is suspended or has ended. Turn the inactive-student filter off to count them." },
    { q: "I marked an essay but the count did not drop.", a: "Figures are cached and refreshed by a scheduled task every five minutes. The count drops after the mark is approved and the next refresh runs." },
    { q: "Can students see this block?", a: "No queue is shown to anyone who cannot grade quizzes in a course." },
  ],
  compatibility: "Moodle 4.4 to 5.3 · PHP 8.1+",
  releaseNote: "Screens in this guide are from version 2.5.0 on Moodle 5.3.2, with AI Essay Grader 5.3.0 installed.",
  marketplace: {
    shortDescription: "Quiz essays waiting for a mark across every course you grade, with overdue flags, Grade now links and email alerts.",
    descriptionHtml: "<div><p><strong>AI Essay Grader dashboard</strong> puts the essay marking queue on the Moodle Dashboard.</p><h3>What markers see</h3><ul><li>Essays to grade, overdue essays, courses and quizzes at a glance.</li><li>Each quiz with essays waiting, its course, the count and how long the oldest has waited.</li><li><strong>Grade now</strong> opens the AI Essay Grader report for that quiz, where marks are generated, edited and approved.</li><li>An All courses page with the full queue.</li></ul><h3>Email alerts</h3><p>Optional emails for new and overdue essays, instantly or as hourly, daily or weekly digests, with a configurable overdue threshold.</p><h3>Human oversight</h3><p>AI suggestions are drafts. No mark reaches the gradebook until a grader approves it.</p><p>Full illustrated guide: https://lms-labs.com/docs/dashboard-block</p></div>",
    screenshots: ["01-block", "02-viewall", "03-settings"],
  },
};
