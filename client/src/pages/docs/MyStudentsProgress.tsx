import MarketplaceTab from "@/components/docs/MarketplaceTab";
import { VisualPluginGuide, guideMarketplaceOverrides } from "@/components/docs/visual-guide/VisualPluginGuide";
import { useLivePlugin } from "@/hooks/useLivePlugin";
import { myStudentsProgressGuide } from "./guides/myStudentsProgress.guide";

// Visual, screenshot-led guide (rebuilt 2026-12-06 from a live Moodle 5.3.2 site).
export default function MyStudentsProgressDocs() {
  useLivePlugin("mystudentsprogress");
  return (
    <VisualPluginGuide
      data={myStudentsProgressGuide}
      marketplaceTab={<MarketplaceTab pluginIds={["mystudentsprogress"]} layout="submission" contentOverrides={guideMarketplaceOverrides(myStudentsProgressGuide)} />}
    />
  );
}
