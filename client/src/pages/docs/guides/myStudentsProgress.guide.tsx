import type { VisualGuideData } from "@/components/docs/visual-guide/VisualPluginGuide";
import { myStudentsProgressFigures } from "./myStudentsProgress.figures";

export const myStudentsProgressGuide: VisualGuideData = {
  pluginId: "mystudentsprogress",
  slug: "my-students-progress",
  component: "block_my_students_progress",
  name: "My Students Progress",
  kind: "Moodle block",
  heroTitle: <>Every class you teach, <em>every student's progress</em>, on your Dashboard.</>,
  lede: "My Students Progress shows trainers each course they teach with its average progress and how many students have completed, are in progress or have not started. Open a course to see every student with their own progress ring and activities, or search for one student across all your courses.",
  facts: ["Moodle 4.1 to 5.3", "No AI credits used", "Only courses you teach"],
  heroFigure: "01-overview",
  figures: myStudentsProgressFigures,
  sections: [
    {
      id: "install",
      nav: "Install and add the block",
      eyebrow: "Get started",
      title: "Install and add the block",
      steps: [
        { title: "Upload the ZIP", body: <>Go to Site administration › Plugins › Install plugins, upload the ZIP and finish the upgrade screen. The block has no site settings.</> },
        { title: "Turn on completion tracking", body: <>Progress comes from activity completion, so completion tracking must be on for the site and for each course, with completion conditions on the activities.</> },
        { title: "Add it to the Dashboard", body: <>Trainers add <b>My Students Progress</b> from Edit mode on their own Dashboard. To give it to everyone, add it to Site administration › Appearance › Default Dashboard page and reset Dashboards.</> },
      ],
      tip: "Learners never see the block or anyone's progress. It only lists courses where the person holds the View student progress capability, which teachers, non-editing teachers and managers have.",
    },
    {
      id: "overview",
      nav: "The overview",
      eyebrow: "Step 1",
      title: "Start from the overview",
      intro: <p>The block counts the courses you teach and the students in them (each student once, however many of your courses they are in). Courses are grouped by category.</p>,
      figures: ["01-overview"],
      steps: [
        { title: "Find a course", body: "Type in the course search box." },
        { title: "Find a student", body: <>Type a name in the student search box. In every course, only matching students stay in the list, so <b>Expand All</b> then shows where that person is up to in each class.</> },
        { title: "Filter and sort", body: <>Show only <b>Completed</b>, <b>In progress</b> or <b>Not started</b> courses, and sort by course name, progress or number of students.</> },
      ],
    },
    {
      id: "course",
      nav: "One course",
      eyebrow: "Step 2",
      title: "Open a course to see each student",
      intro: <p>Open a category, then a course. The course header sums up the class, and the list below has a row for every student.</p>,
      figures: ["02-course"],
      cards: [
        { title: "Class summary", body: "Number of students, average progress, and the course start and expiry dates." },
        { title: "Status counts", body: "Green: completed. Blue: in progress. Red: not started." },
        { title: "Student rows", body: "Each student's percentage, enrolment and completion dates, and a dot for every tracked activity." },
        { title: "Pages", body: "Show 20, 50 or 100 students at a time and page through larger classes." },
      ],
    },
    {
      id: "permissions",
      nav: "Permissions",
      eyebrow: "Reference",
      title: "Permissions",
      table: {
        head: ["Capability", "Allows", "Given to by default"],
        rows: [
          [<code>block/my_students_progress:viewstudentprogress</code>, "See a course and its students in the block", "Teacher, Editing teacher, Manager"],
          [<code>block/my_students_progress:myaddinstance</code>, "Add the block to your own Dashboard", "Editing teacher, Manager"],
          [<code>block/my_students_progress:addinstance</code>, "Add the block to a course or site page", "Editing teacher, Manager"],
        ],
      },
      note: "Version 1.0.11 fixed a privacy issue: earlier versions also counted Moodle's View participants capability, which students hold, so a learner shown the block could see classmates' progress. Update to 1.0.11 or later.",
    },
  ],
  faq: [
    { q: "Can students see this block?", a: "No. From version 1.0.11 the block hides for anyone who does not teach a course, and it never lists a course unless you hold View student progress in it." },
    { q: "Why is a student at 100% but not counted as completed?", a: "The percentage counts tracked activities. Completed means Moodle's course completion has been reached, which can need other criteria." },
    { q: "Are teachers listed as students?", a: "No. Only users Moodle tracks for completion in the course (learners) are listed. Before 1.0.11, non-editing teachers could appear as students." },
    { q: "Does it work for large classes?", a: "Yes. Completion is loaded in a few queries per course rather than per student, and the list pages at 20, 50 or 100 students." },
  ],
  compatibility: "Moodle 4.1 to 5.3 · PHP 8.0+",
  releaseNote: "Screens in this guide are from version 1.0.11 on Moodle 5.3.2. No AI credits are used.",
  marketplace: {
    shortDescription: "Every course you teach with its average progress, status counts and each student's progress and activities, on your Dashboard.",
    descriptionHtml: "<div><p><strong>My Students Progress</strong> gives trainers and assessors one view of every class they teach.</p><h3>For each course</h3><ul><li>Number of students, average progress, start and expiry dates.</li><li>How many students have completed, are in progress or have not started.</li><li>Every student with a progress ring, enrolment and completion dates, and a dot for each tracked activity, 20, 50 or 100 per page.</li></ul><h3>Find anyone fast</h3><p>Search for a course, or for a student across all your courses at once. Filter by status and sort by name, progress or class size.</p><h3>Privacy</h3><p>Only courses where you hold the View student progress capability are listed, and learners never see the block. Reads Moodle's own completion data; stores no personal data and makes no external calls.</p><p>Full illustrated guide: https://lms-labs.com/docs/my-students-progress</p></div>",
    screenshots: ["01-overview", "02-course"],
  },
};
