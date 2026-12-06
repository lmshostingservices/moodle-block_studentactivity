import { VisualPluginGuide } from "@/components/docs/visual-guide/VisualPluginGuide";
import { groupCapGuide } from "./guides/groupCap.guide";

// Visual, screenshot-led guide (rebuilt 2026-12-06 from a live Moodle 5.3.2 site).
export default function GroupMembershipLimitDocs() {
  return <VisualPluginGuide data={groupCapGuide} />;
}
