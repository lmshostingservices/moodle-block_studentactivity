// Generated from the Moodle 5.3 capture run: callout boxes are measured from the live page.
import type { GuideFigure } from "@/components/docs/visual-guide/VisualPluginGuide";

export const completionSuspendFigures: Record<string, GuideFigure> = {
  "01-settings": {
    "file": "cs-01-settings.jpg",
    "title": "Settings",
    "caption": "Six switches control how and when enrolments are suspended.",
    "alt": "Completion Auto-Suspend settings page with master switch, staff protection, re-activation, sub-categories, retroactive and simulation settings",
    "width": 2880,
    "height": 1738,
    "callouts": [
      {
        "label": "Master switch: nothing changes while this is off",
        "left": "3.819%",
        "top": "37.029%",
        "width": "92.361%",
        "height": "9.436%"
      },
      {
        "label": "Never suspend teachers, managers or admins",
        "left": "3.819%",
        "top": "45.544%",
        "width": "92.361%",
        "height": "9.436%"
      },
      {
        "label": "Re-activate if a completion is reset",
        "left": "3.819%",
        "top": "54.060%",
        "width": "92.361%",
        "height": "11.852%"
      },
      {
        "label": "Cover sub-categories too",
        "left": "3.819%",
        "top": "64.992%",
        "width": "92.361%",
        "height": "9.436%"
      },
      {
        "label": "Catch up learners who finished earlier",
        "left": "3.819%",
        "top": "73.508%",
        "width": "92.361%",
        "height": "9.436%"
      },
      {
        "label": "Simulation mode: log only, change nothing",
        "left": "3.819%",
        "top": "82.023%",
        "width": "92.361%",
        "height": "9.436%"
      }
    ]
  },
  "02-courses": {
    "file": "cs-02-courses.jpg",
    "title": "Courses tab",
    "caption": "Turn suspension on or off course by course, with live enrolled and completed counts.",
    "alt": "Completion Auto-Suspend dashboard Courses tab listing courses with Enable and Disable buttons",
    "width": 2880,
    "height": 1646,
    "callouts": [
      {
        "label": "Find a course",
        "left": "4.653%",
        "top": "41.164%",
        "width": "14.931%",
        "height": "5.589%"
      },
      {
        "label": "Ticked = suspends learners on completion",
        "left": "55.737%",
        "top": "67.349%",
        "width": "6.701%",
        "height": "7.776%"
      },
      {
        "label": "Turn it off for one course",
        "left": "62.751%",
        "top": "68.868%",
        "width": "11.997%",
        "height": "4.738%"
      },
      {
        "label": "Turn it on for one course",
        "left": "62.893%",
        "top": "55.259%",
        "width": "11.712%",
        "height": "4.738%"
      }
    ]
  },
  "03-categories": {
    "file": "cs-03-categories.jpg",
    "title": "Categories tab",
    "caption": "Turn it on for a whole category and every course in it is covered.",
    "alt": "Completion Auto-Suspend dashboard Categories tab with Short Courses enabled",
    "width": 2880,
    "height": 1430,
    "callouts": [
      {
        "label": "Short Courses is on: every course in it is covered",
        "left": "4.688%",
        "top": "69.970%",
        "width": "40.623%",
        "height": "8.951%"
      }
    ]
  },
  "04-activity": {
    "file": "cs-04-activity.jpg",
    "title": "Activity log",
    "caption": "Every suspension, simulation and re-activation, with who, where, why and when.",
    "alt": "Completion Auto-Suspend activity log with suspended and simulated rows",
    "width": 2880,
    "height": 1562,
    "callouts": [
      {
        "label": "Run the catch-up now instead of waiting for cron",
        "left": "4.653%",
        "top": "43.377%",
        "width": "14.233%",
        "height": "5.890%"
      },
      {
        "label": "A real suspension, written with its audit row",
        "left": "4.688%",
        "top": "56.630%",
        "width": "66.977%",
        "height": "7.298%"
      },
      {
        "label": "Simulation mode: logged, nothing changed",
        "left": "4.688%",
        "top": "81.726%",
        "width": "66.977%",
        "height": "7.322%"
      }
    ]
  },
  "05-participants": {
    "file": "cs-05-participants.jpg",
    "title": "The result in Participants",
    "caption": "Learners who completed First Aid are now Suspended; everyone still studying stays Active.",
    "alt": "Moodle participants page with several learners showing Suspended status and others Active",
    "width": 2644,
    "height": 1308,
    "callouts": [
      {
        "label": "Completed learners show as Suspended",
        "left": "80.378%",
        "top": "32.296%",
        "width": "6.726%",
        "height": "4.339%"
      },
      {
        "label": "Learners still studying stay Active",
        "left": "80.378%",
        "top": "92.847%",
        "width": "4.607%",
        "height": "4.339%"
      }
    ]
  }
};
