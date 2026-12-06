import type { VisualGuideData } from "@/components/docs/visual-guide/VisualPluginGuide";
import { videoCompressFigures } from "./videoCompress.figures";

export const videoCompressGuide: VisualGuideData = {
  pluginId: "videocompress",
  slug: "video-compress",
  component: "local_videocompress",
  name: "Video Compress",
  kind: "Moodle local plugin",
  heroTitle: <>Learner videos, <em>96% smaller.</em></>,
  lede: "When learners upload video evidence to an assignment, forum or workshop, it is compressed to 720p in the background. Nothing to configure: install it, make sure ffmpeg and cron are there, and storage stops filling up with phone videos.",
  facts: ["Moodle 4.0 to 5.3", "Zero configuration", "Runs in the background"],
  heroFigure: "01-dashboard",
  figures: videoCompressFigures,
  sections: [
    {
      id: "install",
      nav: "Install",
      eyebrow: "Get started",
      title: "Install and check the dashboard",
      steps: [
        { title: "Upload the ZIP", body: "Site administration › Plugins › Install plugins, then finish the upgrade screen." },
        { title: "Check ffmpeg", body: "Open Site administration › Plugins › Local plugins › Video Compress › Video Compression Logs. FFmpeg Installed should show a path. If ffmpeg is somewhere unusual, enter its path in the settings." },
        { title: "Check cron", body: "Cron Last Run should be a few minutes ago. Compression runs as a background task." },
        { title: "That's it", body: "The next video a learner submits is compressed automatically." },
      ],
    },
    {
      id: "dashboard",
      nav: "Dashboard",
      eyebrow: "What you see",
      title: "Everything on one dashboard",
      intro: <p>The dashboard has four parts: system checks, queue totals, recent videos with their size before and after, and the total space saved. In this example three learner videos totalling 68 MB came down to 2.4 MB.</p>,
      figures: ["01-dashboard"],
      cards: [
        { title: "System diagnostics", body: "Green ticks for the plugin, ffmpeg, cron and the queue. A red cross tells you exactly what to fix." },
        { title: "Queue statistics", body: "How many videos are pending, processing, completed or failed." },
        { title: "Total space saved", body: "How many videos were compressed and how much storage you got back." },
      ],
    },
    {
      id: "how",
      nav: "How it works",
      eyebrow: "Reference",
      title: "How it works",
      table: {
        head: ["Rule", "Value"],
        rows: [
          ["What is compressed", "Videos learners upload as assignment submissions, forum posts or workshop submissions"],
          ["Smallest video compressed", "1 MB"],
          ["Output", "720p, H.264 at CRF 30, 96 kbps audio"],
          ["When", "In the background, through Moodle's task queue"],
          ["Duplicates", "The same file is only compressed once"],
        ],
      },
      note: "The compressed video replaces the original upload, which is not kept. If you need the full-quality original, ask learners to keep their own copy.",
    },
  ],
  faq: [
    { q: "Does it compress videos teachers add to courses?", a: "No. It only handles videos learners submit as assessment evidence (assignments, forums and workshops)." },
    { q: "Can I change the quality?", a: "Not in this version. It always targets 720p, which is enough to assess practical evidence and saves the most space." },
    { q: "What does the teacher see?", a: "The same submission, now a much smaller file that plays straight away." },
    { q: "Which Moodle versions?", a: "The release declares Moodle 4.0 to 4.5. We built this guide on Moodle 5.3.2, where it installed and worked without changes." },
  ],
  compatibility: "Declared Moodle 4.0 to 4.5, checked on 5.3.2 · ffmpeg required · Moodle cron",
  releaseNote: "Screens in this guide are from version 1.2.6 on Moodle 5.3.2. No AI credits are used.",
  marketplace: {
    shortDescription: "Automatically compress the videos learners submit as assessment evidence to 720p, saving storage with no setup.",
    descriptionHtml: "<div><p><strong>Video Compress</strong> shrinks the videos learners upload to assignments, forums and workshops.</p><ul><li>Zero configuration: install it and it works</li><li>720p H.264 output, enough to assess practical evidence</li><li>Runs in the background through Moodle's task queue</li><li>Each file is compressed only once</li></ul><h3>Dashboard</h3><p>System checks, queue totals, every video with its size before and after, and the total space saved.</p><p>Full illustrated guide: https://lms-labs.com/docs/video-compress</p></div>",
    screenshots: ["01-dashboard"],
  },
};
