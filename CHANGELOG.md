## [v1.0.9] - 2026-12-09

### Fixed
- Learners could see hidden or unreleased grades. Assignment scores now come from the gradebook API, and quiz attempt marks follow the quiz review options and gradebook hidden flags. The CSV export uses the same rules.
- Separate groups were ignored. Teachers without "Access all groups" now only see and export learners in their own groups, and the report has a group selector.
- Only the latest assignment attempt is listed.
- README now states the requirements, evidence sources and capabilities.

## [v1.0.8] - 2026-12-06

### Fixed
- Summary view crashed on Moodle 5.x (undefined function get_course_and_contact_cache).
- Install failed on Moodle 5.3 because of an empty db/install.xml (removed; the block has no tables).
- Summary skipped every section without a custom name, so most courses showed an empty table.
- "No data" message filled every column; it is now one row.
- Teachers opened the report on their own (empty) record; it now opens on the first learner.

### Added
- Detail view now includes forum posts, SCORM sessions and activity completion marks, as well as quiz attempts and assignment submissions.
- Engaged time on task for quizzes and SCORM, rebuilt from interaction timestamps with idle gaps over 30 minutes left out.
- Summary shows activities completed, attempts, time on task, status and average score for each section.
- CSV export uses the same evidence as the screen (Moodle CSV writer).

# Changelog - block_studentactivity
