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
