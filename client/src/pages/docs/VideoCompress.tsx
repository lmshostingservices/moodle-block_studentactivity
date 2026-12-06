import MarketplaceTab from "@/components/docs/MarketplaceTab";
import { VisualPluginGuide, guideMarketplaceOverrides } from "@/components/docs/visual-guide/VisualPluginGuide";
import { useLivePlugin } from "@/hooks/useLivePlugin";
import { videoCompressGuide } from "./guides/videoCompress.guide";

// Visual, screenshot-led guide (rebuilt 2026-12-06 from a live Moodle 5.3.2 site).
export default function VideoCompressDocs() {
  useLivePlugin("videocompress");
  return (
    <VisualPluginGuide
      data={videoCompressGuide}
      marketplaceTab={<MarketplaceTab pluginIds={["videocompress"]} layout="submission" contentOverrides={guideMarketplaceOverrides(videoCompressGuide)} />}
    />
  );
}
