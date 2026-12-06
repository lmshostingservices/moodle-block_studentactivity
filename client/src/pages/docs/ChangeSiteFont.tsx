import MarketplaceTab from "@/components/docs/MarketplaceTab";
import { VisualPluginGuide, guideMarketplaceOverrides } from "@/components/docs/visual-guide/VisualPluginGuide";
import { useLivePlugin } from "@/hooks/useLivePlugin";
import { siteFontGuide } from "./guides/siteFont.guide";

// Visual, screenshot-led guide (rebuilt 2026-12-06 from a live Moodle 5.3.2 site).
export default function ChangeSiteFontDocs() {
  useLivePlugin("sitefont");
  return (
    <VisualPluginGuide
      data={siteFontGuide}
      marketplaceTab={<MarketplaceTab pluginIds={["sitefont"]} layout="submission" contentOverrides={guideMarketplaceOverrides(siteFontGuide)} />}
    />
  );
}
