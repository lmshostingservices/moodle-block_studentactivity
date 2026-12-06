// Generated from the Moodle 5.3 capture run: callout boxes are measured from the live page.
import type { GuideFigure } from "@/components/docs/visual-guide/VisualPluginGuide";

export const videoCompressFigures: Record<string, GuideFigure> = {
  "01-dashboard": {
    "file": "vc-01-dashboard.jpg",
    "title": "Video Compress dashboard",
    "caption": "Health checks, the queue and every compressed video with its size before and after.",
    "alt": "Video Compress dashboard with system checks, queue statistics and three videos compressed by about 96 percent",
    "width": 2880,
    "height": 2785,
    "callouts": [
      {
        "label": "Checks: FFmpeg found, cron running",
        "left": "4.653%",
        "top": "22.633%",
        "width": "47.717%",
        "height": "26.080%"
      },
      {
        "label": "Queue: pending, processing, done, failed",
        "left": "4.653%",
        "top": "50.953%",
        "width": "13.873%",
        "height": "18.813%"
      },
      {
        "label": "Every video with its size before and after",
        "left": "4.653%",
        "top": "72.005%",
        "width": "61.854%",
        "height": "15.180%"
      },
      {
        "label": "Total space saved",
        "left": "4.653%",
        "top": "89.424%",
        "width": "90.694%",
        "height": "2.413%"
      }
    ]
  }
};
