# Decision log

| Date | Decision | Decided by | Why |
|---|---|---|---|
| 2026-11-28 | Built only on facts Liyani provided. No metrics, URLs, dates, per-project tech stacks or contact details were invented. Empty fields are hidden. | Brief ("Never invent project metrics, achievements or URLs") | Honesty requirement |
| 2026-11-28 | Replaced the first light "editorial" hero with the dark cinematic design from the second brief. The light version is kept in `_archive/light-hero-v1/`. | Liyani (second brief: "recreate the reference") | New direction from the requester |
| 2026-11-28 | Particles use a small hand-written WebGL renderer, not Three.js. Intro timing uses Framer Motion (already installed), not GSAP. | Developer (Claude), on the brief's "only if justified" rule | Points need one draw call and ~40 lines of GLSL. Three.js would add ~150 KB gzipped for no visual gain, and a second animation library would duplicate Framer. |
| 2026-11-28 | The 3D metallic name is built from CSS 3D transforms on real text, not WebGL text geometry. | Developer (Claude) | The brief allows "carefully engineered CSS" if quality holds. Real text stays selectable and crisp and needs no font-geometry file. |
| 2026-11-28 | The reference reel could not be viewed (Instagram login wall). Built from the written phase-by-phase breakdown in the brief. | n/a | Tool limit, recorded so fidelity claims are not overstated |
| 2026-11-28 | Hero portrait switched to Liyani's particle-styled image (`liyani-portrait.jpg`) as the reference look. Particles still form it; then the image fades in underneath. | Liyani ("add this photo as a reference and replace this") | Particles alone cannot reach the face detail of the reference; layering the image keeps the formation effect and the likeness |
| 2026-11-28 | Projects are now Learning Management System and Store Vision AI. LaxmiPath and Salary Desk were removed from the page. Added GitHub, LinkedIn, B.Tech (Ganpat University) and three certificates. LMS details come from the project's own README on GitHub. | Liyani ("project me learning management system rakhna, store vision ai rakhna") | Requester's choice; read as "these two are the projects". |

## 2026-11-28 — New portrait reference and CGPA
- **Decided:** replaced `src/assets/liyani-portrait.jpg` with the new particle-styled photo Liyani supplied (same 1672×941 size, so the layout is unchanged). Added `result: 'CGPA 8.76'` to the Ganpat University B.Tech entry, shown as a badge beside the institution name (it wraps below on phones).
- **By:** Liyani Patel (request in chat).

## 2026-11-28 — Real LMS screenshots
- **Decided:** the LMS card shows three real screenshots Liyani supplied (admin dashboard, AI performance analyzer, student course view), shown whole (not cropped) with thumbnails to switch between them. The drawn cover stays as the fallback for projects without screenshots (Store Vision AI).
- **Privacy:** the logged-in user's name and avatar were blurred in the admin and student screenshots before adding them, so no individual's name appears on the public site. Aggregate counts (17 students, 2 teachers, 3 courses) and the sample announcement were left as they are.
- **By:** Liyani Patel (request in chat).

## 2026-11-28 — LMS screenshots replaced
- **Decided:** replaced the three earlier LMS screenshots with four new ones Liyani supplied: sign in, student course view, AI performance analyzer, live class. The old admin-dashboard image was deleted. Thumbnails sit in 2 columns on phones and 4 on wider screens.
- **Privacy:** the participant name in the live-class meeting panel was blurred. Liyani's own name in the student screenshot was left as it is.
- **By:** Liyani Patel (request in chat).

## 2026-11-28 — New project: Task Management & Meeting Scheduler System
- **Decided:** added it as project 02 (between the LMS and Store Vision AI), using Liyani's description for the text, scope, stack and key challenges. Four screenshots (dashboard, tasks, meetings, training hub) were cropped to remove the Windows taskbar and resized to 1600px WebP. No live or GitHub link, because none was given and no matching public repo exists on github.com/Liyanipatel27 (checked 2026-11-28).
- `cover` on `Project` is now optional; projects with screenshots don't need a drawn cover.
- **By:** Liyani Patel (request in chat).

## 2026-11-28 — Store Vision AI removed
- **Decided:** removed the Store Vision AI project from the site at Liyani's request. Projects are now the Learning Management System (01) and the Task Management & Meeting Scheduler System (02). Its drawn "vision" cover was removed from the code because no project uses it now.
- **By:** Liyani Patel (request in chat).

## 2026-11-28 — Email and TMS repository link
- **Decided:** added patelliyani@gmail.com as the contact email (Email button in Contact) and the GitHub link https://github.com/Liyanipatel27/Task-management-system on the Task Management project.
- **Known issue:** on 2026-11-28 that repository returned 404 from the GitHub API (private or not yet created), so the button shows a 404 to visitors until the repo is public. Liyani was advised.
- **By:** Liyani Patel (request in chat).

## 2026-11-28 — Certificate images
- **Decided:** certificate cards can show the certificate image as a preview that opens full size in a native `<dialog>` (Escape, close button or a click outside closes it), plus an optional Verify link. Added the TCS iON "YUVA AI For All" and Infosys Springboard "Java Concepts" certificates, rendered from Liyani's PDFs in her OneDrive (page 1, 1600px WebP). Neither shows contact details or ID numbers, so nothing was blurred.
- Verify link only for Infosys (https://verify.onwingspan.com, printed on the certificate). TCS iON has only a QR code, so it has no link.
- Ganpat University "Code Connection" stays text-only until an image is supplied.
- **By:** Liyani Patel (request in chat).
- 2026-11-28 follow-up: added the Ganpat University "Code Connection" certificate image (from Liyani's photo, dark border trimmed, 896×615 WebP). No verify link, since the certificate has none. All three certificates now have images, and card text is aligned to the top so the dates line up.

## 2026-11-28 — LMS live link removed
- **Decided:** removed the LMS "Live project" button. A check on 2026-11-28 found the live site's backend can't reach MongoDB (every database request times out after 10s), so login fails for visitors. Add `liveUrl` back in `src/content.ts` once the backend works.
- **By:** Liyani Patel (request in chat).
