import MarketplaceTab from "@/components/docs/MarketplaceTab";
import { VisualPluginGuide, guideMarketplaceOverrides } from "@/components/docs/visual-guide/VisualPluginGuide";
import { useLivePlugin } from "@/hooks/useLivePlugin";
import { recertifyGuide } from "./guides/recertify.guide";

// Visual, screenshot-led guide (rebuilt 2026-12-06 from a live Moodle 5.3.2 site).
export default function CourseRecertificationDocs() {
  useLivePlugin("recertify");
  return (
    <VisualPluginGuide
      data={recertifyGuide}
      marketplaceTab={<MarketplaceTab pluginIds={["recertify"]} layout="submission" contentOverrides={guideMarketplaceOverrides(recertifyGuide)} />}
    />
  );
}
