# Student Activity & Participation Evidence (`block_studentactivity`)

## Summary

A Moodle block that provides per-unit and per-attempt participation evidence for any course, exportable to CSV. Built for VET/RTO audits and ASQA compliance.

## Description

Evidence is read from durable Moodle activity tables — not from the standard log — so the report is complete across a learner's entire enrolment even on sites with a short log-retention window (e.g. 30 days).

## Evidence sources

| Table | What it captures |
|---|---|
| `mdl_quiz_attempts` | Every quiz attempt with start and finish times |
| `mdl_assign_submission` | Every assignment submission with timestamps |
| `mdl_scorm_attempt`, `mdl_scorm_scoes_value` | SCORM session interactions |
| `mdl_course_modules_completion` | Activity completion marks |
| `mdl_forum_posts` | Forum participation |

Scores are never read from activity grade tables. Assignment scores come from the gradebook API, and quiz attempt marks follow the quiz review options, so hidden grades, grades not yet released through marking workflow, and marks the quiz does not show yet stay hidden from learners (users with `moodle/grade:viewhidden` still see them).

## Key features

- **Summary view** — per-unit rollup: attempts, time on task, completion status, score
- **Detail view** — every quiz attempt, assignment submission, SCORM session and completion with exact Start/Finish timestamps, engaged duration, status, score
- **Engaged time-on-task** — reconstructed from interaction timestamps with idle gaps capped at 30 min (avoids inflated multi-day durations)
- **Search, sort & filter** — by student, unit, activity type and date range
- **CSV export** — one-click, ready for ASQA audits or supervisor review
- **Full-width / Fullscreen** — breakout mode for all-columns display
- **Role isolation** — teachers see their students; learners see only their own data
- **Groups aware** — in courses with separate groups, teachers without `moodle/site:accessallgroups` only see and export learners in their own groups
- No AI credits required; no external API calls; no personal data stored by the block itself

## Requirements

- Moodle 4.3 or later (tested on Moodle 4.5 and 5.3)
- PHP 8.1 or later
- No other plugins, external services or API keys are needed

## Installation

1. Download the ZIP from the Moodle plugins directory or lms-labs.com
2. Moodle → Site administration → Plugins → Install plugins → upload the ZIP, or unzip it into `blocks/studentactivity`
3. Add the block to any course page from the block drawer

## Permissions

| Capability | Default roles | Access |
|---|---|---|
| `block/studentactivity:view` | Student, Teacher, Editing teacher, Manager | Own report (summary, detail, CSV) |
| `block/studentactivity:viewall` | Teacher, Editing teacher, Manager | Every learner in the course, limited to the user's own groups when the course uses separate groups |

## Licence

GNU GPL v3 or later — see [COPYING](https://www.gnu.org/licenses/gpl-3.0.html)

## Support

support@lmshostingservices.com · https://lms-labs.com/docs/student-activity
