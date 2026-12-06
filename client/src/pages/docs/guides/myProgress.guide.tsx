import type { VisualGuideData } from "@/components/docs/visual-guide/VisualPluginGuide";
import { myProgressFigures } from "./myProgress.figures";

export const myProgressGuide: VisualGuideData = {
  pluginId: "myprogress",
  slug: "my-progress",
  component: "block_my_progress",
  name: "My Progress",
  kind: "Moodle block",
  heroTitle: <>Every course a learner takes, <em>and how far they are</em>, on one card.</>,
  lede: "My Progress puts a learner's courses on their Dashboard, grouped by category, with a progress ring, start, completion and expiry dates, and a dot for every activity. Learners search, filter and sort to find what to do next.",
  facts: ["Moodle 4.1 to 5.3", "No AI credits used", "Reads Moodle's own completion data"],
  heroFigure: "01-overview",
  figures: myProgressFigures,
  sections: [
    {
      id: "install",
      nav: "Install and add the block",
      eyebrow: "Get started",
      title: "Install and add the block",
      steps: [
        { title: "Upload the ZIP", body: <>Go to Site administration › Plugins › Install plugins, upload the ZIP and finish the upgrade screen. The block has no site settings.</> },
        { title: "Turn on completion tracking", body: <>Progress comes from activity completion. Make sure <b>Enable completion tracking</b> is on in the site's Advanced features and in each course, and that activities have completion conditions.</> },
        { title: "Add it to the Dashboard", body: <>For every learner at once, go to Site administration › Appearance › Default Dashboard page, turn Edit mode on and add <b>My Progress</b>, then select <b>Reset Dashboard for all users</b>. A learner can also add it to their own Dashboard.</> },
      ],
      tip: "The block only lists courses a person takes as a learner. Trainers, assessors and managers see nothing for the courses they teach, so it is safe on a shared default Dashboard.",
    },
    {
      id: "overview",
      nav: "The overview",
      eyebrow: "Step 1",
      title: "Read the overview",
      intro: <p>The top of the block counts the learner's courses by status. Below it, courses are grouped under their course category.</p>,
      figures: ["01-overview"],
      table: {
        head: ["Status", "When a course counts as it"],
        rows: [
          ["Completed", "Moodle has marked the course complete for the learner (course completion, not just activities)."],
          ["In progress", "At least one tracked activity is complete, but the course is not."],
          ["Not started", "No tracked activity is complete yet."],
        ],
      },
    },
    {
      id: "find",
      nav: "Search, filter and sort",
      eyebrow: "Step 2",
      title: "Find the right course",
      steps: [
        { title: "Search", body: "Type part of a course name. Matching courses stay; categories with no match close up." },
        { title: "Filter", body: <>Choose <b>Completed</b>, <b>In progress</b> or <b>Not started</b> to show only those courses, or <b>All courses</b> to go back.</> },
        { title: "Sort", body: <>Sort by <b>Course name</b>, <b>Progress</b> or <b>End date</b>, so the course that expires next comes first.</> },
        { title: "Open or close categories", body: <>Select a category to open it, or use <b>Expand All</b> and <b>Collapse All</b>.</> },
      ],
    },
    {
      id: "courses",
      nav: "Course cards",
      eyebrow: "Step 3",
      title: "See the detail for each course",
      intro: <p>Each course card links straight to the course and shows where the learner is up to.</p>,
      figures: ["02-courses"],
      cards: [
        { title: "Progress ring", body: "Tracked activities completed, as a percentage. Green when the course is complete." },
        { title: "Dates", body: "When the learner was enrolled, when they completed the course, and the expiry: the course end date, or the enrolment end date if the course has none." },
        { title: "Activity dots", body: "One dot per tracked activity the learner can see: a tick when done, a cross when failed, grey when still to do." },
        { title: "Overdue", body: "If the expiry date has passed and the course is not complete, the date turns red." },
      ],
      note: "Figures are cached for up to five minutes, so a completion can take a few minutes to show.",
    },
    {
      id: "permissions",
      nav: "Permissions",
      eyebrow: "Reference",
      title: "Permissions",
      table: {
        head: ["Capability", "Allows", "Given to by default"],
        rows: [
          [<code>block/my_progress:myaddinstance</code>, "Add the block to your own Dashboard", "Authenticated user"],
          [<code>block/my_progress:addinstance</code>, "Add the block to a course or site page", "Editing teacher, Manager"],
          [<code>block/my_progress:viewownprogress</code>, "See your own progress", "Student, Authenticated user"],
        ],
      },
      note: "The block stores no personal data of its own and makes no calls outside your Moodle site.",
    },
  ],
  faq: [
    { q: "Why does a course show 0% when the learner has done work?", a: "Only activities with completion tracking count. Add completion conditions to the activities, and make sure completion tracking is on for the course." },
    { q: "Why is a course at 100% but not Completed?", a: "The percentage counts activities. Completed means Moodle's course completion has been reached, which can need other criteria such as a date or a manual sign-off." },
    { q: "Trainers see an empty Dashboard where the block should be. Is that right?", a: "Yes. The block hides for anyone who is not a learner in any course. Trainers use My Students Progress to follow their classes." },
    { q: "Where does the expiry date come from?", a: "The course end date. If the course has none, the learner's enrolment end date. If neither is set, no expiry is shown." },
  ],
  compatibility: "Moodle 4.1 to 5.3 · PHP 8.0+",
  releaseNote: "Screens in this guide are from version 2.3.0 on Moodle 5.3.2. No AI credits are used.",
  marketplace: {
    shortDescription: "A learner's courses on their Dashboard, grouped by category, with progress rings, dates and a dot for every activity.",
    descriptionHtml: "<div><p><strong>My Progress</strong> gives each learner one place to see every course they take and how far through it they are.</p><h3>What learners see</h3><ul><li>Counters for completed, in progress and not started courses.</li><li>Courses grouped by category, with search, status filters and sorting by name, progress or end date.</li><li>For each course: a progress ring, enrolment, completion and expiry dates, and a dot for every tracked activity.</li></ul><h3>Safe on a shared Dashboard</h3><p>Only courses the person takes as a learner are listed. Trainers and managers do not see their teaching courses as \"Not started\", and the block hides for anyone with no learner courses.</p><h3>Privacy</h3><p>Reads Moodle's own completion data. Stores no personal data and makes no external calls.</p><p>Full illustrated guide: https://lms-labs.com/docs/my-progress</p></div>",
    screenshots: ["01-overview", "02-courses"],
  },
};
