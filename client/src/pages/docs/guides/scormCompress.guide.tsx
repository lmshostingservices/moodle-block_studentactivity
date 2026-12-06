import type { VisualGuideData } from "@/components/docs/visual-guide/VisualPluginGuide";
import { scormCompressFigures } from "./scormCompress.figures";

export const scormCompressGuide: VisualGuideData = {
  pluginId: "scormcompress",
  slug: "scorm-compress",
  component: "local_scormcompress",
  name: "SCORM Compress",
  kind: "Moodle local plugin",
  heroTitle: <>Half the size. <em>Same SCORM.</em></>,
  lede: "Every SCORM package uploaded to Moodle has its images, video and audio re-encoded in the background, so it takes far less storage and loads faster for learners. File names and folders stay the same, so the package works exactly as before.",
  facts: ["Moodle 4.1 to 5.3", "Images, video and audio", "Runs in the background"],
  heroFigure: "02-report",
  figures: scormCompressFigures,
  sections: [
    {
      id: "install",
      nav: "Install",
      eyebrow: "Get started",
      title: "Install and check the tools",
      steps: [
        { title: "Upload the ZIP", body: "Site administration › Plugins › Install plugins, then finish the upgrade screen." },
        { title: "Open the settings", body: "Site administration › Plugins › Local plugins › SCORM Compress. The tool status shows whether ffmpeg and ImageMagick were found." },
        { title: "Make sure cron runs", body: "Compression runs as a background task, so Moodle's cron must be running (it should be on every live site)." },
        { title: "Upload SCORM as usual", body: "Add or update a SCORM activity. A few minutes later the package is smaller." },
      ],
      table: {
        head: ["Needs", "Used for"],
        rows: [
          ["ffmpeg and ffprobe", "Video (H.264/AAC, WebM to VP9/Opus) and audio"],
          ["ImageMagick (or PHP GD)", "JPEG, PNG and WebP images. GD is used automatically if ImageMagick isn't installed."],
          ["Moodle cron", "Runs the compression task in the background"],
        ],
      },
    },
    {
      id: "settings",
      nav: "Settings",
      eyebrow: "Step 1",
      title: "Choose how hard to compress",
      intro: <p>The defaults suit most courses: image quality 82, images no wider than 1600 px, video CRF 23 at up to 720p, and audio at 128 kbps. Change them if you need sharper video or even smaller packages.</p>,
      figures: ["01-settings"],
      table: {
        head: ["Setting", "What it does", "Default"],
        rows: [
          ["Enable", "Compress new SCORM packages.", "On"],
          ["Compress on update", "Also compress when an activity gets a new package.", "On"],
          ["Keep a backup", "Keeps the original package as well. Roughly doubles storage, so leave it off unless you need it.", "Off"],
          ["Image quality / max size", "JPEG and WebP quality, and the longest side in pixels.", "82 / 1600 px"],
          ["Video CRF / max height", "Lower CRF means better quality and bigger files.", "23 / 720p"],
          ["Audio bitrate", "128 kbps is transparent for speech.", "128 kbps"],
          ["Skip media under / packages over", "Leaves tiny files alone and protects the server from huge uploads.", "50 KB / no limit"],
        ],
      },
    },
    {
      id: "report",
      nav: "Report",
      eyebrow: "Step 2",
      title: "See what you saved",
      intro: <p>Open <b>Site administration › Plugins › Local plugins › SCORM Compress › Compression report</b>. The line at the top totals every package, and each row shows the course, activity, how many media files were re-encoded and the space saved.</p>,
      figures: ["02-report"],
      tip: "In this example two video-heavy packages went from 112 MB to 52 MB, a 53.5% saving.",
    },
    {
      id: "how",
      nav: "How it works",
      eyebrow: "Reference",
      title: "Safe by design",
      cards: [
        { title: "Only if smaller", body: "Each media file is only replaced when the new version is actually smaller, and the package is only replaced if the whole ZIP got smaller." },
        { title: "Nothing breaks", body: "File names and folders are kept, so the manifest, HTML and JavaScript still find every file. SCORM re-extracts the package so learners get the new version." },
        { title: "Once per package", body: "The plugin remembers its own output and never compresses the same package twice." },
      ],
      table: {
        head: ["Capability", "Allows", "Given to by default"],
        rows: [[<code>local/scormcompress:viewreport</code>, "View the compression report", "Manager"]],
      },
    },
  ],
  faq: [
    { q: "Will learners lose their progress?", a: "No. Tracking data is stored separately from the package, so attempts and scores stay." },
    { q: "Does it compress packages that are already in my courses?", a: "Only when they are uploaded again (with Compress on update on). New uploads are compressed automatically." },
    { q: "What if the server has no ffmpeg?", a: "Images are still compressed with PHP GD. Video and audio are left as they are, and the settings page shows what's missing." },
    { q: "Which Moodle versions?", a: "Moodle 4.1 to 5.3. We built this guide on Moodle 5.3.2." },
  ],
  compatibility: "Moodle 4.1 to 5.3 · ffmpeg for video and audio · ImageMagick or GD for images",
  releaseNote: "Screens in this guide are from version 1.0.4 on Moodle 5.3.2. No AI credits are used.",
  marketplace: {
    shortDescription: "Automatically compress the images, video and audio inside SCORM packages as they are uploaded, so they take less storage and load faster.",
    descriptionHtml: "<div><p><strong>SCORM Compress</strong> re-encodes the media inside every SCORM package uploaded to Moodle, in the background.</p><ul><li>Images with ImageMagick or PHP GD</li><li>Video to H.264/AAC (WebM to VP9/Opus) with ffmpeg</li><li>Audio to your chosen bitrate</li></ul><h3>Safe by design</h3><p>Files are only replaced when the new version is smaller. File names and folders are kept, so the package works exactly as before, and learner tracking is untouched.</p><h3>See the savings</h3><p>A compression report lists every package with its size before and after.</p><p>Full illustrated guide: https://lms-labs.com/docs/scorm-compress</p></div>",
    screenshots: ["02-report", "01-settings"],
  },
};
