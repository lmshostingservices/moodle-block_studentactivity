set -e
B=https://raw.githubusercontent.com/lmshostingservices/moodle-block_studentactivity/NEWSHA
curl -fsSL $B/client/src/pages/docs/guides/myStudentsProgress.guide.tsx -o client/src/pages/docs/guides/myStudentsProgress.guide.tsx
curl -fsSL $B/client/src/pages/docs/guides/myProgress.guide.tsx -o client/src/pages/docs/guides/myProgress.guide.tsx
curl -fsSL $B/SHA256SUMS -o /tmp/b4sums
grep -E 'myProgress.guide|myStudentsProgress.guide' /tmp/b4sums | sha256sum -c --quiet && echo B4b-OK
