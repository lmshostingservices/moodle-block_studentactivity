import MarketplaceTab from "@/components/docs/MarketplaceTab";
import { VisualPluginGuide, guideMarketplaceOverrides } from "@/components/docs/visual-guide/VisualPluginGuide";
import { useLivePlugin } from "@/hooks/useLivePlugin";
import { aigraderDashboardGuide } from "./guides/aigraderDashboard.guide";

// Visual, screenshot-led guide (rebuilt 2026-12-06 from a live Moodle 5.3.2 site).
export default function DashboardBlockDocs() {
  useLivePlugin("dashboard");
  return (
    <VisualPluginGuide
      data={aigraderDashboardGuide}
      marketplaceTab={<MarketplaceTab pluginIds={["dashboard"]} layout="submission" contentOverrides={guideMarketplaceOverrides(aigraderDashboardGuide)} />}
    />
  );
}
