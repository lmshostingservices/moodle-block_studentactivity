import { VisualPluginGuide } from "@/components/docs/visual-guide/VisualPluginGuide";
import { studentActivityGuide } from "./guides/studentActivity.guide";

// Visual, screenshot-led guide (rebuilt 2026-12-06 from a live Moodle 5.3.2 site).
export default function StudentActivityDocs() {
  return <VisualPluginGuide data={studentActivityGuide} />;
}
