import MarketplaceTab from "@/components/docs/MarketplaceTab";
import { VisualPluginGuide, guideMarketplaceOverrides } from "@/components/docs/visual-guide/VisualPluginGuide";
import { useLivePlugin } from "@/hooks/useLivePlugin";
import { activityNavGuide } from "./guides/activityNav.guide";

// Visual, screenshot-led guide (rebuilt 2026-12-06 from a live Moodle 5.3.2 site).
export default function ActivityNavigationDocs() {
  useLivePlugin("activitynav");
  return (
    <VisualPluginGuide
      data={activityNavGuide}
      marketplaceTab={<MarketplaceTab pluginIds={["activitynav"]} layout="submission" contentOverrides={guideMarketplaceOverrides(activityNavGuide)} />}
    />
  );
}
