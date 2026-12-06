<?php
// This file is part of Moodle - http://moodle.org/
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
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

namespace block_studentactivity\local;

/**
 * Builds participation evidence for one learner in one course from durable activity tables.
 *
 * Shared by the report page and the CSV export so both always show the same evidence.
 *
 * @package    block_studentactivity
 * @copyright  2026 LMS Hosting Services
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class evidence {
    /** Idle gaps longer than this (seconds) are not counted as engaged time. */
    const IDLE_CAP = 1800;

    /** @var \stdClass */
    protected $course;

    /** @var int */
    protected $userid;

    /**
     * Constructor.
     *
     * @param \stdClass $course
     * @param int $userid
     */
    public function __construct(\stdClass $course, int $userid) {
        $this->course = $course;
        $this->userid = $userid;
    }

    /**
     * Engaged seconds from a list of interaction timestamps, capping each idle gap.
     *
     * @param int[] $times
     * @return int
     */
    public static function engaged_seconds(array $times): int {
        $times = array_values(array_filter(array_map('intval', $times)));
        sort($times);
        $total = 0;
        for ($i = 1; $i < count($times); $i++) {
            $total += min($times[$i] - $times[$i - 1], self::IDLE_CAP);
        }
        return $total;
    }

    /**
     * Every evidence row for the learner, newest first.
     *
     * Each row: cmid, activity, type (quiz|assignment|forum|scorm|completion), start, finish,
     * duration (seconds or null), status (lang key suffix or raw), score (percent or null).
     *
     * @return \stdClass[]
     */
    public function detail_rows(): array {
        global $DB;
        $cid = $this->course->id;
        $uid = $this->userid;
        $rows = [];

        // Quiz attempts.
        $attempts = $DB->get_records_sql("
            SELECT qa.id, qa.quiz, qa.uniqueid, qa.state, qa.timestart, qa.timefinish, qa.sumgrades,
                   q.name, q.sumgrades AS quizsumgrades
              FROM {quiz_attempts} qa
              JOIN {quiz} q ON q.id = qa.quiz
             WHERE q.course = :cid AND qa.userid = :uid AND qa.preview = 0", ['cid' => $cid, 'uid' => $uid]);
        foreach ($attempts as $a) {
            $steps = $DB->get_fieldset_sql("
                SELECT qas.timecreated
                  FROM {question_attempt_steps} qas
                  JOIN {question_attempts} qat ON qat.id = qas.questionattemptid
                 WHERE qat.questionusageid = :usage", ['usage' => $a->uniqueid]);
            $times = array_merge([$a->timestart, $a->timefinish], $steps);
            $score = null;
            if ($a->state === 'finished' && $a->quizsumgrades > 0 && $a->sumgrades !== null) {
                $score = round($a->sumgrades / $a->quizsumgrades * 100, 1);
            }
            $rows[] = (object)[
                'cmid' => $this->cmid('quiz', $a->quiz),
                'activity' => $a->name, 'type' => 'quiz',
                'start' => (int)$a->timestart, 'finish' => (int)$a->timefinish,
                'duration' => self::engaged_seconds($times),
                'status' => $a->state === 'finished' ? 'complete' : 'inprogress',
                'score' => $score,
            ];
        }

        // Assignment submissions.
        $subs = $DB->get_records_sql("
            SELECT s.id, s.assignment, s.status, s.timecreated, s.timemodified, a.name
              FROM {assign_submission} s
              JOIN {assign} a ON a.id = s.assignment
             WHERE a.course = :cid AND s.userid = :uid AND s.status <> 'new'", ['cid' => $cid, 'uid' => $uid]);
        foreach ($subs as $s) {
            $grade = $DB->get_record_sql("
                SELECT g.grade, a.grade AS maxgrade
                  FROM {assign_grades} g JOIN {assign} a ON a.id = g.assignment
                 WHERE g.assignment = :aid AND g.userid = :uid AND g.grade >= 0
              ORDER BY g.attemptnumber DESC", ['aid' => $s->assignment, 'uid' => $uid], IGNORE_MULTIPLE);
            $rows[] = (object)[
                'cmid' => $this->cmid('assign', $s->assignment),
                'activity' => $s->name, 'type' => 'assignment',
                'start' => (int)$s->timecreated, 'finish' => (int)$s->timemodified, 'duration' => null,
                'status' => $s->status === 'submitted' ? 'submitted' : 'draft',
                'score' => ($grade && $grade->maxgrade > 0) ? round($grade->grade / $grade->maxgrade * 100, 1) : null,
            ];
        }

        // Forum posts.
        $posts = $DB->get_records_sql("
            SELECT p.id, f.id AS forumid, f.name, p.created, p.modified
              FROM {forum_posts} p
              JOIN {forum_discussions} d ON d.id = p.discussion
              JOIN {forum} f ON f.id = d.forum
             WHERE f.course = :cid AND p.userid = :uid", ['cid' => $cid, 'uid' => $uid]);
        foreach ($posts as $p) {
            $rows[] = (object)[
                'cmid' => $this->cmid('forum', $p->forumid),
                'activity' => $p->name, 'type' => 'forum',
                'start' => (int)$p->created, 'finish' => (int)$p->modified, 'duration' => null,
                'status' => 'posted', 'score' => null,
            ];
        }

        // SCORM sessions (one row per attempt), when SCORM is installed.
        $dbman = $DB->get_manager();
        if ($dbman->table_exists('scorm_attempt') && $dbman->table_exists('scorm_scoes_value')) {
            $scorm = $DB->get_records_sql("
                SELECT a.id, a.scormid, a.attempt, s.name, MIN(v.timemodified) AS firstseen, MAX(v.timemodified) AS lastseen
                  FROM {scorm_attempt} a
                  JOIN {scorm} s ON s.id = a.scormid
                  JOIN {scorm_scoes_value} v ON v.attemptid = a.id
                 WHERE s.course = :cid AND a.userid = :uid
              GROUP BY a.id, a.scormid, a.attempt, s.name", ['cid' => $cid, 'uid' => $uid]);
            foreach ($scorm as $sc) {
                $times = $DB->get_fieldset_select('scorm_scoes_value', 'timemodified', 'attemptid = ?', [$sc->id]);
                $rows[] = (object)[
                    'cmid' => $this->cmid('scorm', $sc->scormid),
                    'activity' => $sc->name . ' (' . get_string('attempt', 'block_studentactivity', $sc->attempt) . ')',
                    'type' => 'scorm', 'start' => (int)$sc->firstseen, 'finish' => (int)$sc->lastseen,
                    'duration' => self::engaged_seconds($times), 'status' => 'inprogress', 'score' => null,
                ];
            }
        }

        // Activity completion marks.
        $modinfo = get_fast_modinfo($this->course, $uid);
        $done = $DB->get_records_sql("
            SELECT cmc.id, cmc.coursemoduleid, cmc.timemodified
              FROM {course_modules_completion} cmc
              JOIN {course_modules} cm ON cm.id = cmc.coursemoduleid
             WHERE cm.course = :cid AND cmc.userid = :uid AND cmc.completionstate > 0", ['cid' => $cid, 'uid' => $uid]);
        foreach ($done as $d) {
            if (empty($modinfo->cms[$d->coursemoduleid])) {
                continue;
            }
            $rows[] = (object)[
                'cmid' => (int)$d->coursemoduleid,
                'activity' => $modinfo->cms[$d->coursemoduleid]->name, 'type' => 'completion',
                'start' => (int)$d->timemodified, 'finish' => (int)$d->timemodified, 'duration' => null,
                'status' => 'complete', 'score' => null,
            ];
        }

        usort($rows, function ($a, $b) {
            return $b->start <=> $a->start;
        });
        return $rows;
    }

    /**
     * One row per course section (unit) that holds activities.
     *
     * Each row: unit, completed, total (activities with completion tracking), attempts,
     * duration (engaged seconds), status (complete|inprogress|notstarted), score (average percent or null).
     *
     * @param \stdClass[]|null $detail Rows from detail_rows(), to avoid reading twice.
     * @return \stdClass[]
     */
    public function summary_rows(?array $detail = null): array {
        $detail = $detail ?? $this->detail_rows();
        $modinfo = get_fast_modinfo($this->course, $this->userid);
        $completion = new \completion_info($this->course);
        $format = \core_courseformat\base::instance($this->course);

        $bycm = [];
        foreach ($detail as $row) {
            $bycm[$row->cmid][] = $row;
        }

        $rows = [];
        foreach ($modinfo->get_section_info_all() as $section) {
            if (empty($modinfo->sections[$section->section])) {
                continue;
            }
            $total = 0;
            $completed = 0;
            $attempts = 0;
            $duration = 0;
            $scores = [];
            foreach ($modinfo->sections[$section->section] as $cmid) {
                $cm = $modinfo->cms[$cmid];
                if ($cm->deletioninprogress) {
                    continue;
                }
                if ($completion->is_enabled($cm) != COMPLETION_TRACKING_NONE) {
                    $total++;
                    $data = $completion->get_data($cm, false, $this->userid);
                    if (in_array($data->completionstate, [COMPLETION_COMPLETE, COMPLETION_COMPLETE_PASS])) {
                        $completed++;
                    }
                }
                foreach ($bycm[$cmid] ?? [] as $row) {
                    if ($row->type === 'completion') {
                        continue;
                    }
                    $attempts++;
                    $duration += (int)$row->duration;
                    if ($row->score !== null) {
                        $scores[] = $row->score;
                    }
                }
            }
            if ($total > 0 && $completed >= $total) {
                $status = 'complete';
            } else if ($completed > 0 || $attempts > 0) {
                $status = 'inprogress';
            } else {
                $status = 'notstarted';
            }
            $rows[] = (object)[
                'unit' => $format->get_section_name($section),
                'completed' => $completed, 'total' => $total, 'attempts' => $attempts,
                'duration' => $duration, 'status' => $status,
                'score' => $scores ? round(array_sum($scores) / count($scores), 1) : null,
            ];
        }
        return $rows;
    }

    /**
     * Human-readable status.
     *
     * @param string $status
     * @return string
     */
    public static function status_label(string $status): string {
        $sm = get_string_manager();
        return $sm->string_exists('status_' . $status, 'block_studentactivity')
            ? get_string('status_' . $status, 'block_studentactivity') : $status;
    }

    /**
     * Course module id for an activity instance, or 0.
     *
     * @param string $modname
     * @param int $instance
     * @return int
     */
    protected function cmid(string $modname, int $instance): int {
        $modinfo = get_fast_modinfo($this->course);
        foreach ($modinfo->get_instances_of($modname) as $cm) {
            if ((int)$cm->instance === $instance) {
                return (int)$cm->id;
            }
        }
        return 0;
    }
}
