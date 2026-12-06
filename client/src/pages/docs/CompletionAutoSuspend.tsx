import { VisualPluginGuide } from "@/components/docs/visual-guide/VisualPluginGuide";
import { completionSuspendGuide } from "./guides/completionSuspend.guide";

// Visual, screenshot-led guide (rebuilt 2026-12-06 from a live Moodle 5.3.2 site).
export default function CompletionAutoSuspendDocs() {
  return <VisualPluginGuide data={completionSuspendGuide} />;
}
