# Portfolio design

## Intent
Help recruiters assess Ricky's application development work quickly, with clear ownership and real application screenshots. Position the profile around React, full-stack development and AI integration.

## Visual direction
One cyan accent on deep blue-green neutrals, in dark and light themes. Type is Schibsted Grotesk (self-hosted, OFL) with system fallbacks for Chinese and Arabic. The oversized name and full-width project screenshots carry the emphasis; other sections use rules and spacing instead of cards. Avoid decorative counters and unsupported claims.

## Tokens and ownership
`src/styles/main.scss` owns fonts, colour tokens, the chat, the toast and the project dialog. `src/styles/sections.scss` owns page layout and sections. Use `--ink`, `--muted`, `--line`, `--brand`, `--brand-strong`, `--panel-solid` and `--soft` rather than creating a second palette.

## Layout and content
AugWork has no publishable screenshot, so `AugworkFlow` shows a simplified AI BDR flow and marks the steps Ricky contributed to.

Order: hero, featured projects, project list, mini game, experience, skills, about, education, certificates, contact. Feature Warga BNH (personal) and Hexa.Simulator (company); distinguish ownership in text. Every project opens the same details dialog. Experience runs newest first, with extra points behind a native disclosure. Store screenshots as WebP.

## Interaction and accessibility
The mini game (`Game.jsx`, rules in `src/lib/signalGame.js`) loads on demand, is silent and keeps the best score in localStorage only. Native links for navigation, buttons for dialogs. Preserve visible keyboard focus, Escape behavior and labelled controls. Motion is the hero entrance, the AugWork flow (plays once in view, with pause and replay), the experience rail, one-time scroll reveals (`src/lib/useReveal.js`) and small hover responses; a paper plane on contact submit (it returns when sending fails), a parachuting CV after a CV download, the burger menu reveal and its 0.9s section transition (tap to skip, burger menu only); all of it is off under reduced motion. Support Indonesian, English, Chinese and Arabic, including RTL layout.

## CV
Edit `scripts/cv-content.mjs`, then run `node scripts/generate-cv.mjs` to rebuild both PDFs and the cache keys in `src/lib/cv.js`. Keep the public filenames. The CV shares the site typeface and colours, uses a tinted rail plus one main column on two fixed A4 pages (check nothing overflows), keeps text selectable, and only lists merged or shipped work.

## Verification
Run build, lint and diff checks. Exercise both themes, four locales, desktop and phone layouts, featured project actions and CV menus in a browser. After changing the CV, check both PDFs visually and with `pdftotext`.
