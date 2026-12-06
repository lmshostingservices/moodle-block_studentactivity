import MarketplaceTab from "@/components/docs/MarketplaceTab";
import { VisualPluginGuide, guideMarketplaceOverrides } from "@/components/docs/visual-guide/VisualPluginGuide";
import { useLivePlugin } from "@/hooks/useLivePlugin";
import { customPagesGuide } from "./guides/customPages.guide";

// Visual, screenshot-led guide (rebuilt 2026-12-06 from a live Moodle 5.3.2 site).
export default function CustomPagesDocs() {
  useLivePlugin("custompage");
  return (
    <VisualPluginGuide
      data={customPagesGuide}
      marketplaceTab={<MarketplaceTab pluginIds={["custompage"]} layout="submission" contentOverrides={guideMarketplaceOverrides(customPagesGuide)} />}
    />
  );
}
