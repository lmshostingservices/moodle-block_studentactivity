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
 * Student Activity & Participation Evidence — report page.
 *
 * @package    block_studentactivity
 * @copyright  2026 LMS Hosting Services
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

require_once('../../config.php');
require_once($CFG->libdir . '/completionlib.php');

use block_studentactivity\local\evidence;

$courseid = required_param('courseid', PARAM_INT);
$view     = optional_param('view', 'summary', PARAM_ALPHA);
$userid   = optional_param('userid', 0, PARAM_INT);
$view     = $view === 'detail' ? 'detail' : 'summary';

$course  = $DB->get_record('course', ['id' => $courseid], '*', MUST_EXIST);
$context = context_course::instance($courseid);

require_login($course);
require_capability('block/studentactivity:view', $context);

$viewall = has_capability('block/studentactivity:viewall', $context);
$baseurl = new moodle_url('/blocks/studentactivity/report.php', ['courseid' => $courseid, 'view' => $view]);
$learners = [];
if ($viewall) {
    // Respect the course group mode: separate groups limit the list to the teacher's own groups.
    $groupid = (int)groups_get_course_group($course, true);
    $learners = evidence::learners($course, $groupid);
    if (!$userid || !isset($learners[$userid])) {
        $userid = $learners ? (int)array_key_first($learners) : (int)$USER->id;
    }
} else {
    $userid = (int)$USER->id;
}

$targetuser = $DB->get_record('user', ['id' => $userid], '*', MUST_EXIST);

$PAGE->set_url('/blocks/studentactivity/report.php', ['courseid' => $courseid, 'view' => $view, 'userid' => $userid]);
$PAGE->set_context($context);
$PAGE->set_title(get_string('pluginname', 'block_studentactivity'));
$PAGE->set_heading(format_string($course->fullname));
$PAGE->set_pagelayout('incourse');

echo $OUTPUT->header();
echo $OUTPUT->heading(get_string('pluginname', 'block_studentactivity'));

echo html_writer::start_div('block-studentactivity-report d-flex flex-wrap align-items-center gap-3 mb-3');
if ($viewall) {
    echo groups_print_course_menu($course, $baseurl, true);
}
if ($viewall && $learners) {
    $select = new single_select(
        $baseurl,
        'userid',
        $learners,
        $userid,
        null
    );
    $select->label = get_string('learner', 'block_studentactivity');
    echo $OUTPUT->render($select);
} else if ($viewall) {
    echo html_writer::tag('p', get_string('nolearners', 'block_studentactivity'), ['class' => 'mb-0']);
} else {
    echo html_writer::tag('p', get_string('evidencefor', 'block_studentactivity', fullname($targetuser)), ['class' => 'mb-0']);
}
if ($viewall && !$learners) {
    echo html_writer::end_div();
    echo $OUTPUT->footer();
    exit;
}
$exporturl = new moodle_url('/blocks/studentactivity/export.php', ['courseid' => $courseid, 'view' => $view, 'userid' => $userid]);
echo html_writer::link(
    $exporturl,
    get_string('exportcsv', 'block_studentactivity'),
    ['class' => 'btn btn-outline-secondary btn-sm ms-auto', 'id' => 'studentactivity-export']
);
echo html_writer::end_div();

// View tabs.
$tabs = [
    new tabobject(
        'summary',
        new moodle_url('/blocks/studentactivity/report.php', ['courseid' => $courseid, 'view' => 'summary', 'userid' => $userid]),
        get_string('summaryview', 'block_studentactivity')
    ),
    new tabobject(
        'detail',
        new moodle_url('/blocks/studentactivity/report.php', ['courseid' => $courseid, 'view' => 'detail', 'userid' => $userid]),
        get_string('detailview', 'block_studentactivity')
    ),
];
echo $OUTPUT->tabtree($tabs, $view);

$evidence = new evidence($course, $userid);
$detail = $evidence->detail_rows();
$fmtduration = function ($seconds) {
    return $seconds ? format_time((int)$seconds) : '—';
};
$fmtscore = function ($score) {
    return $score === null ? '—' : format_float($score, 1, true, true) . '%';
};

$table = new html_table();
$table->attributes['class'] = 'generaltable table-sm block-studentactivity-table';
if ($view === 'summary') {
    $table->head = [
        get_string('col_unit', 'block_studentactivity'),
        get_string('col_activitiescompleted', 'block_studentactivity'),
        get_string('col_attempts', 'block_studentactivity'),
        get_string('col_timeonline', 'block_studentactivity'),
        get_string('col_status', 'block_studentactivity'),
        get_string('col_score', 'block_studentactivity'),
    ];
    $table->align = ['left', 'center', 'center', 'center', 'center', 'center'];
    foreach ($evidence->summary_rows($detail) as $row) {
        $table->data[] = [
            s($row->unit),
            $row->total ? "{$row->completed}/{$row->total}" : '—',
            $row->attempts,
            $fmtduration($row->duration),
            evidence::status_label($row->status),
            $fmtscore($row->score),
        ];
    }
} else {
    $table->head = [
        get_string('col_activity', 'block_studentactivity'),
        get_string('col_type', 'block_studentactivity'),
        get_string('col_start', 'block_studentactivity'),
        get_string('col_finish', 'block_studentactivity'),
        get_string('col_duration', 'block_studentactivity'),
        get_string('col_status', 'block_studentactivity'),
        get_string('col_score', 'block_studentactivity'),
    ];
    $table->align = ['left', 'left', 'left', 'left', 'center', 'left', 'center'];
    $datefmt = get_string('strftimedatetimeshort', 'langconfig');
    foreach ($detail as $row) {
        $table->data[] = [
            s($row->activity),
            get_string('type_' . $row->type, 'block_studentactivity'),
            $row->start ? userdate($row->start, $datefmt) : '—',
            $row->finish ? userdate($row->finish, $datefmt) : '—',
            $fmtduration($row->duration),
            evidence::status_label($row->status),
            $fmtscore($row->score),
        ];
    }
}
if (empty($table->data)) {
    $cell = new html_table_cell(get_string('nodata', 'block_studentactivity'));
    $cell->colspan = count($table->head);
    $table->data[] = new html_table_row([$cell]);
}
echo html_writer::div(html_writer::table($table), 'table-responsive');
echo html_writer::tag('p', get_string('durationnote', 'block_studentactivity'), ['class' => 'text-muted small']);

echo $OUTPUT->footer();
