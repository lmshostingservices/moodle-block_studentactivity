<?php
// This file is part of Moodle - https://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <https://www.gnu.org/licenses/>.

/**
 * CSV export for block_studentactivity.
 *
 * @package    block_studentactivity
 * @copyright  2026 LMS Hosting Services
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

require_once('../../config.php');
require_once($CFG->libdir . '/completionlib.php');
require_once($CFG->libdir . '/csvlib.class.php');

use block_studentactivity\local\evidence;

$courseid = required_param('courseid', PARAM_INT);
$view     = optional_param('view', 'detail', PARAM_ALPHA);
$userid   = optional_param('userid', 0, PARAM_INT);

$course  = $DB->get_record('course', ['id' => $courseid], '*', MUST_EXIST);
$context = context_course::instance($courseid);

require_login($course);
require_capability('block/studentactivity:view', $context);

if (!$userid || !has_capability('block/studentactivity:viewall', $context)) {
    $userid = (int)$USER->id;
}
if ($userid != $USER->id) {
    // Same rules as the report page: enrolled learners only, and only from the teacher's groups
    // when the course uses separate groups.
    $learners = evidence::learners($course);
    if (!isset($learners[$userid])) {
        throw new moodle_exception('notenrolled', 'block_studentactivity');
    }
}
$targetuser = $DB->get_record('user', ['id' => $userid], '*', MUST_EXIST);

$evidence = new evidence($course, $userid);
$detail = $evidence->detail_rows();
$minutes = function ($seconds) {
    return $seconds ? round($seconds / 60, 1) : '';
};

$csv = new csv_export_writer();
$csv->set_filename('studentactivity_' . $course->shortname . '_' . fullname($targetuser) . '_' . $view);
$csv->add_data(['Student: ' . fullname($targetuser), 'Course: ' . format_string($course->fullname),
    'Exported: ' . userdate(time(), '%Y-%m-%d %H:%M')]);

if ($view === 'summary') {
    $csv->add_data(['Unit', 'Completed activities', 'Tracked activities', 'Attempts', 'Time on task (min)', 'Status',
        'Average score (%)']);
    foreach ($evidence->summary_rows($detail) as $row) {
        $csv->add_data([$row->unit, $row->completed, $row->total, $row->attempts, $minutes($row->duration),
            evidence::status_label($row->status), $row->score ?? '']);
    }
} else {
    $csv->add_data(['Activity', 'Type', 'Start', 'Finish', 'Duration (min)', 'Status', 'Score (%)']);
    foreach ($detail as $row) {
        $csv->add_data([
            $row->activity,
            get_string('type_' . $row->type, 'block_studentactivity'),
            $row->start ? userdate($row->start, '%Y-%m-%d %H:%M') : '',
            $row->finish ? userdate($row->finish, '%Y-%m-%d %H:%M') : '',
            $minutes($row->duration),
            evidence::status_label($row->status),
            $row->score ?? '',
        ]);
    }
}
$csv->download_file();
