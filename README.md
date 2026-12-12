# RightsRoute

**Know Your Rights. Find Your Way Forward.**
A privacy-first legal-awareness and support-navigation guide for women and girls in India (English and Hindi). Built for the InnovateHER – Girls Who Code Hackathon (Advocacy & Social Impact).

RightsRoute is **not** a law firm, an emergency service or a source of legal advice. Content is predefined; no AI is used.

## Run it
```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```
Deploy: import the repo in Vercel (framework: Vite). `vercel.json` handles page refreshes.

## Structure
- `src/data/content.js` – ALL content: UI text (EN/HI), laws, situations, helplines. Edit here when you verify something.
- `src/pages/` – Home, Navigator, Library, Support, Checklist, Privacy
- `src/components/` – ResourceCard, LawCard, SitPicker
- `src/lang.jsx` – language, saved resources, toast; `src/useLocal.js` – on-device storage

## Privacy
No accounts, no tracking, no server. Language, saved resources, checklist ticks and notes live in this browser's localStorage only. Browser history can still reveal a visit.

## Content status (be honest in your demo)
- Helplines verified 12 Dec 2026 against government pages (112, 181, 1930, 15100, 1098, NCW, SHe-Box).
- Verified 12 Dec 2026 against government or court sources, with section numbers shown in the app: Domestic Violence Act 2005, POSH Act 2013, Bharatiya Nyaya Sanhita 2023 (Chapter V), Code on Wages 2019 (s.3), Code on Social Security 2020 Chapter VI.
- **Important legal change handled:** since 21 Nov 2025 the Equal Remuneration Act 1976 and the Maternity Benefit Act 1961 are repealed and replaced by the Code on Wages and the Code on Social Security. The app says so.
- NOT yet verified (shown with a warning in the app): IT Act 2000, POCSO 2012, Prohibition of Child Marriage Act 2006, Legal Services Authorities Act 1987, Dowry Prohibition Act 1961, Hindu Succession Act, Constitution articles. Check sections on https://www.indiacode.nic.in/ before relying on them.
- Maternity: the 26-week figure comes from secondary sources; confirm in the Code text. A 2026 Supreme Court ruling struck down part of s.60(4) (adoptive mothers).
- Colour contrast checked by calculation (WCAG AA, 4.5:1) for both themes. Keyboard, screen reader and 360/768/1280 px checks are still manual.
- Hindi text needs review by a native speaker.

## Testing checklist
- [ ] Every nav link and button works; refresh on /library keeps the page
- [ ] Home search opens Library with the query; filter and search work together
- [ ] EN/HI switch changes all text, including the emergency bar and footer
- [ ] Save a resource, reload, it stays; Clear removes saved items, ticks and notes
- [ ] Copy number and Copy checklist work (needs https or localhost)
- [ ] Tab through the whole site: focus ring visible, skip to content works
- [ ] Check at 360, 768 and 1280 px widths; light and dark mode
- [ ] Contrast check (WebAIM) and a screen-reader pass
- [ ] Every helpline re-verified; no unverified section numbers shown
- [ ] No secrets in the repo (none are used)

## Features added in v0.3
- Guide me: 3 questions lead to the closest situation, helplines and laws (nothing stored or sent)
- Bhopal & MP page: MPSLSA details verified on 12 Dec 2026; Bhopal One Stop Centre from an undated list (call to confirm); Bhopal DLSA number deliberately not copied
- Offline: service worker (public/sw.js) caches visited pages; only works on the deployed https site
- Quick exit button (does not erase history; stated in the app)
- Listen (read aloud) on the Navigator

## Not done yet
Feedback form (needs a backend; a fake form would break the privacy and honesty rules).

Verified section numbers and dates, Madhya Pradesh local directory, About page, FAQ/trust block from the prototype, feedback form (needs a backend), offline support (PWA).
