set -e
B=https://raw.githubusercontent.com/lmshostingservices/moodle-block_studentactivity/407ba0082d943f95e68705f1c13a976243e86b0a
mkdir -p $(dirname client/public/docs-assets/dashboard-block/dg-01-block.jpg) && curl -fsSL $B/client/public/docs-assets/dashboard-block/dg-01-block.jpg -o client/public/docs-assets/dashboard-block/dg-01-block.jpg
mkdir -p $(dirname client/public/docs-assets/dashboard-block/dg-02-viewall.jpg) && curl -fsSL $B/client/public/docs-assets/dashboard-block/dg-02-viewall.jpg -o client/public/docs-assets/dashboard-block/dg-02-viewall.jpg
mkdir -p $(dirname client/public/docs-assets/dashboard-block/dg-03-settings.jpg) && curl -fsSL $B/client/public/docs-assets/dashboard-block/dg-03-settings.jpg -o client/public/docs-assets/dashboard-block/dg-03-settings.jpg
mkdir -p $(dirname client/public/docs-assets/my-progress/mp-01-overview.jpg) && curl -fsSL $B/client/public/docs-assets/my-progress/mp-01-overview.jpg -o client/public/docs-assets/my-progress/mp-01-overview.jpg
mkdir -p $(dirname client/public/docs-assets/my-progress/mp-02-courses.jpg) && curl -fsSL $B/client/public/docs-assets/my-progress/mp-02-courses.jpg -o client/public/docs-assets/my-progress/mp-02-courses.jpg
mkdir -p $(dirname client/public/docs-assets/my-students-progress/msp-01-overview.jpg) && curl -fsSL $B/client/public/docs-assets/my-students-progress/msp-01-overview.jpg -o client/public/docs-assets/my-students-progress/msp-01-overview.jpg
mkdir -p $(dirname client/public/docs-assets/my-students-progress/msp-02-course.jpg) && curl -fsSL $B/client/public/docs-assets/my-students-progress/msp-02-course.jpg -o client/public/docs-assets/my-students-progress/msp-02-course.jpg
mkdir -p $(dirname client/src/pages/docs/DashboardBlock.tsx) && curl -fsSL $B/client/src/pages/docs/DashboardBlock.tsx -o client/src/pages/docs/DashboardBlock.tsx
mkdir -p $(dirname client/src/pages/docs/MyProgress.tsx) && curl -fsSL $B/client/src/pages/docs/MyProgress.tsx -o client/src/pages/docs/MyProgress.tsx
mkdir -p $(dirname client/src/pages/docs/MyStudentsProgress.tsx) && curl -fsSL $B/client/src/pages/docs/MyStudentsProgress.tsx -o client/src/pages/docs/MyStudentsProgress.tsx
mkdir -p $(dirname client/src/pages/docs/guides/aigraderDashboard.figures.ts) && curl -fsSL $B/client/src/pages/docs/guides/aigraderDashboard.figures.ts -o client/src/pages/docs/guides/aigraderDashboard.figures.ts
mkdir -p $(dirname client/src/pages/docs/guides/aigraderDashboard.guide.tsx) && curl -fsSL $B/client/src/pages/docs/guides/aigraderDashboard.guide.tsx -o client/src/pages/docs/guides/aigraderDashboard.guide.tsx
mkdir -p $(dirname client/src/pages/docs/guides/myProgress.figures.ts) && curl -fsSL $B/client/src/pages/docs/guides/myProgress.figures.ts -o client/src/pages/docs/guides/myProgress.figures.ts
mkdir -p $(dirname client/src/pages/docs/guides/myProgress.guide.tsx) && curl -fsSL $B/client/src/pages/docs/guides/myProgress.guide.tsx -o client/src/pages/docs/guides/myProgress.guide.tsx
mkdir -p $(dirname client/src/pages/docs/guides/myStudentsProgress.figures.ts) && curl -fsSL $B/client/src/pages/docs/guides/myStudentsProgress.figures.ts -o client/src/pages/docs/guides/myStudentsProgress.figures.ts
mkdir -p $(dirname client/src/pages/docs/guides/myStudentsProgress.guide.tsx) && curl -fsSL $B/client/src/pages/docs/guides/myStudentsProgress.guide.tsx -o client/src/pages/docs/guides/myStudentsProgress.guide.tsx
curl -fsSL $B/SHA256SUMS -o /tmp/b4sums
grep -E 'my-progress|my-students-progress|dashboard-block|MyProgress|MyStudentsProgress|DashboardBlock|myProgress|myStudentsProgress|aigraderDashboard' /tmp/b4sums | sha256sum -c --quiet && echo B4-OK
