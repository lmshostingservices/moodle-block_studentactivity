import MarketplaceTab from "@/components/docs/MarketplaceTab";
import { VisualPluginGuide, guideMarketplaceOverrides } from "@/components/docs/visual-guide/VisualPluginGuide";
import { useLivePlugin } from "@/hooks/useLivePlugin";
import { studentActivityGuide } from "./guides/studentActivity.guide";

// Visual, screenshot-led guide (rebuilt 2026-12-06 from a live Moodle 5.3.2 site).
export default function StudentActivityDocs() {
  useLivePlugin("studentactivity");
  return (
    <VisualPluginGuide
      data={studentActivityGuide}
      marketplaceTab={<MarketplaceTab pluginIds={["studentactivity"]} layout="submission" contentOverrides={guideMarketplaceOverrides(studentActivityGuide)} />}
    />
  );
}
