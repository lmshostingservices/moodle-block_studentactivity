import MarketplaceTab from "@/components/docs/MarketplaceTab";
import { VisualPluginGuide, guideMarketplaceOverrides } from "@/components/docs/visual-guide/VisualPluginGuide";
import { useLivePlugin } from "@/hooks/useLivePlugin";
import { groupCapGuide } from "./guides/groupCap.guide";

// Visual, screenshot-led guide (rebuilt 2026-12-06 from a live Moodle 5.3.2 site).
export default function GroupMembershipLimitDocs() {
  useLivePlugin("groupcap");
  return (
    <VisualPluginGuide
      data={groupCapGuide}
      marketplaceTab={<MarketplaceTab pluginIds={["groupcap"]} layout="submission" contentOverrides={guideMarketplaceOverrides(groupCapGuide)} />}
    />
  );
}
