import MarketplaceTab from "@/components/docs/MarketplaceTab";
import { VisualPluginGuide, guideMarketplaceOverrides } from "@/components/docs/visual-guide/VisualPluginGuide";
import { useLivePlugin } from "@/hooks/useLivePlugin";
import { completionSuspendGuide } from "./guides/completionSuspend.guide";

// Visual, screenshot-led guide (rebuilt 2026-12-06 from a live Moodle 5.3.2 site).
export default function CompletionAutoSuspendDocs() {
  useLivePlugin("completionsuspend");
  return (
    <VisualPluginGuide
      data={completionSuspendGuide}
      marketplaceTab={<MarketplaceTab pluginIds={["completionsuspend"]} layout="submission" contentOverrides={guideMarketplaceOverrides(completionSuspendGuide)} />}
    />
  );
}
