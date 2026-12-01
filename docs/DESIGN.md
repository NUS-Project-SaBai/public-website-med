# Website design and content handover

This implementation is a frontend-only React site. It replaces the Vite demo;
there is no database, form submission service, or payment processing. Changes are
submitted through a feature branch and PR. No hosting deployment is configured.

Preview screenshots: [desktop](previews/desktop.png) · [mobile](previews/mobile.png).

## Design decisions and where to change them

| Decision                                                                      | Why                                                                                                                                                                              | Where to change it                                                                                                                                                   |
| ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| One continuous page with anchor navigation                                    | Visitors can understand the project and reach the support section without navigating several pages.                                                                              | Section order in `src/App.tsx`; navigation links in `src/components/Header.tsx`; section IDs in the components.                                                      |
| Warm cream, supplied yellow `#ffc90c`, soft blue, and deep blue text          | Keeps the requested sunshine identity while giving dense content a calm, readable backdrop.                                                                                      | All color variables at the top of `src/index.css`.                                                                                                                   |
| Large sans serif headings with italic Georgia accents                         | Gives the site an editorial, personal feel without a font download or third-party font requests.                                                                                 | `--font-body` and `--font-editorial` in `src/index.css`; heading sizing and letter spacing there and in `src/App.css`.                                               |
| Scrapbook photo frames, tape, handwritten-style notes, and small sun drawings | Interprets the visual references while retaining a professional structure.                                                                                                       | `Hero.tsx`, `About.tsx`, `Shared.tsx`, and their labelled CSS sections in `src/App.css`.                                                                             |
| Decorative SVG sun and text wordmark                                          | An editable, lightweight motif while the official logo and mascot source files are unavailable. It is not the official mascot.                                                   | `Sun` in `src/components/Shared.tsx`; brand markup in `Header.tsx` and `Footer.tsx`; favicon in `public/sun.svg`. Replace with approved brand artwork when supplied. |
| Still artwork rather than continuous sun rotation or a walking mascot         | Keeps reading comfortable and avoids animation distracting from the content. Hover transitions and smooth anchor scrolling respect reduced-motion preferences.                   | `src/index.css` contains the reduced-motion rule; `src/App.css` contains hover/scroll styling.                                                                       |
| A prominent yellow support CTA in the header and support section              | Makes contributing easy to find on desktop and mobile.                                                                                                                           | `Header.tsx` and `Support.tsx`; contact email in `site.ts`.                                                                                                          |
| Clickable programme cards, phase buttons, and team selectors                  | Makes the longer material approachable without auto-advancing carousels or hover-only content.                                                                                   | `Work.tsx`, `Journey.tsx`, and `Team.tsx`; their text arrays in `src/content/site.ts`.                                                                               |
| Native disclosure panels for detailed content                                 | Keeps initiatives, committees, sponsorship, budgets, and contacts available without making every section long by default.                                                        | `<details>` elements in `About.tsx`, `Initiatives.tsx`, `Team.tsx`, and `Support.tsx`. Add or remove `open` to set defaults.                                         |
| Two photos extracted from the supplied material                               | Uses actual project imagery, not invented or stock documentary photos. Source quality limits how large these can be shown.                                                       | `public/images/`; `site.photos` in `src/content/site.ts`. Supply higher-resolution originals for the best result.                                                    |
| Supplied sponsor logo strip near the bottom                                   | Acknowledges the provided supporters without inventing missing logos or links. It is labelled as appearing in the 2026 materials, rather than asserting current agreements.      | `site.supporters` in `site.ts`; partners section in `Support.tsx`. Replace the strip with approved individual logos later.                                           |
| Sponsorship tier names                                                        | “Community supporter”, “Impact partner”, and “Journey partner” are editorial labels for the supplied pricing bands, not official programme names.                                | `sponsorshipTiers` in `site.ts`.                                                                                                                                     |
| Direct email as the contribution route                                        | No donation QR, payment recipient, or live payment URL was provided. The website does not collect or process payments.                                                           | `site.email` and `site.donation` in `site.ts`; rendering in `Support.tsx`.                                                                                           |
| Link to the supplied executive summary instead of an iframe                   | The provided URL is a Canva editor/share link. It may require permission and is not assumed to be a public embed. The book graphic is decorative, not the report's actual cover. | `site.executiveSummary` and its label in `site.ts`; summary section and decorative cover in `Support.tsx`. Replace with an approved public viewer link or local PDF. |
| Separate section components with one shared copy file                         | Lets the five-person team divide sections while keeping shared facts easy to find.                                                                                               | `src/components/` and `src/content/site.ts`.                                                                                                                         |

## Quick editing guide

Run `npm ci` once after cloning, then `npm run dev`. Open the local URL printed
in the terminal. Save changes to see the preview update.

- **Copy and facts:** edit the named arrays in `src/content/site.ts`. The hero,
  story, section introductions, and supporting labels are in the corresponding
  component files.
- **Colors and fonts:** edit the tokens in `src/index.css`.
- **Spacing, layout, and photo framing:** edit the labelled sections in
  `src/App.css`. Tablet rules start at `1100px`; mobile navigation and major
  stacking start at `800px`; compact phone refinements start at `480px`.
- **Photos:** add an approved file to `public/images/`, then update the `src`
  and descriptive `alt` in `site.photos`. Use paths such as
  `/images/new-community-photo.jpg`. The hero uses `object-fit: cover`; adjust
  `.hero-photo img` and its `object-position` to change the crop.
- **Sponsor logos:** replace `public/images/supporters.png` or point
  `site.supporters` to a replacement. Keep readable proportions and update the
  partners image dimensions/alternative text if changing the artwork.
- **Links and contact details:** edit `site` and `contacts` in `site.ts`.
- **Page title, description, and browser theme color:** edit `index.html`.
- **Statistics:** edit `impact` in `site.ts` and the date label in `Hero.tsx`
  together. Do not mix cumulative totals with trip-specific statistics.
- **Anniversary:** the “20 years” sticker is for 2026. Update it in `Hero.tsx`
  when the reporting year changes.

### Add or replace the donation QR

Add an approved current image under `public/images/`, then set all three values
in `src/content/site.ts`:

```ts
donation: {
  qrImage: '/images/donation-qr.png',
  expiresOn: '2026-12-31', // Example only: use the actual validity date.
  recipient: 'APPROVED RECIPIENT NAME', // Use the verified payment recipient.
},
```

The QR appears only when the image path, recipient, and a valid unexpired
`YYYY-MM-DD` date are supplied. It disappears after the final millisecond of that
date in Singapore time; email remains available. The check uses the visitor's
clock. Confirm the recipient, amount behaviour, and validity against the actual
QR before publishing. Do not invent a QR or reuse an expired one.

### Add a project video

Add an approved MP4 to `public/videos/`, set `site.video.src` to its path, and
update `site.video.caption`. Add English WebVTT captions at
`public/videos/sabai-en.vtt` (or update the track path in `Team.tsx`). The video
section is hidden until a source is set and uses native playback controls. It
does not autoplay or load a third-party player.

## Content sources and editorial handling

Source documents provided for this task:

- `SA'BEST WEBSITE EVER ☀️🩵💓-2.pdf` (15 pages): primary detailed content.
- `SA'BEST WEBSITE EVER ☀️🩵💓.pdf` (7 pages): visual direction and embedded
  executive-summary pages, including text not present in the text extraction.

The documents are reference material. Internal notes such as asking named people
for videos were not treated as instructions to contact anyone. The PDFs are not
copied into the repository; only the relevant photo regions and supplied sponsor
strip are included.

| Source                                     | Implemented content                                                                                                  | Notes                                                                                                                                                                                                       |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Detailed PDF pp. 2–4; visual PDF pp. 1–3   | Origin story, vision, communities, and phase journey                                                                 | Mission wording in the embedded graphic was read visually. Vision uses Improve / Integrate / Inspire. Clinics, referrals, education, compassion, and local ownership are reflected throughout the sections. |
| Detailed PDF pp. 5–6                       | Clinics, basic and advanced screening, dental collaboration, education, follow-ups, Sa’Bai Card, ground chit-chats   | Rendered as selectable programme cards and detailed lists.                                                                                                                                                  |
| Detailed PDF pp. 7–8; visual PDF pp. 3–4   | Singapore and Cambodian Wings, volunteer doctors, four committees, NUS Computing                                     | Conflicting current headcounts omitted. Video not supplied, so playback UI is hidden.                                                                                                                       |
| Detailed PDF pp. 9–11                      | Current initiatives, future education, welfare, partnerships, community libraries, exit plan                         | BS2 is described as a project awareness campaign, not a statement of current eligibility rules or medical/financial advice.                                                                                 |
| Detailed PDF pp. 12–14; visual PDF pp. 5–6 | Sponsor strip, three sponsorship bands and benefits, budget, email, directors and secretary contacts, social handles | Historic budget labelled as estimated 2025 figures; contact details transcribed from the source. Verify currency before public launch.                                                                      |
| Detailed PDF p. 15; visual PDF p. 6        | Executive summary link                                                                                               | Original Canva link retained. A verified public viewer URL is still needed for frictionless access or embedding.                                                                                            |
| Visual PDF p. 7                            | Yellow/blue palette, warmth, scrapbook styling, sun motif                                                            | Interpreted as design references rather than requirements to add a specific animation or copy reference artwork.                                                                                            |

### Conflicts and outstanding assets

1. **Team size:** sources state 36 students, but 19 first-years plus 18
   second-years totals 37; December 2025 separately refers to a 44-person
   committee. Current team totals and year-group breakdowns are omitted pending
   confirmation. The volunteer-doctor count is also left out to avoid implying a
   current roster.
2. **Phases:** the document calls this the Five Phase Plan but explicitly lists
   Phase 0 through Phase 5. The site preserves all six labels and identifies
   Phase 0 as preparation, followed by the five phases.
3. **Locations:** the introductory village/school counts do not match all listed
   names. The site lists named communities without asserting a current total.
   “Smong”, “Smoang”, and “Smaong” are normalised to “Smaong”; “Tuol Kork” is
   normalised to “Tuol Kouk”. Confirm preferred official spellings.
4. **Reporting periods:** the displayed 6 clinics, 1,081 patients, 728 students,
   and 460 referrals come from the December 2025 beneficiary graphic. The 84
   referrals in the initiatives narrative are explicitly December 2024. The
   3,000+ locals / 100+ Cambodian volunteers story figures describe the wider
   journey and are kept separate.
5. **Missing media:** no QR, video, standalone official logo/mascot, or original
   full-resolution photo folder was attached. Replace the extracted imagery and
   decorative motif when originals are available. No fake QR, video button,
   payment form, or invented documentary imagery has been added.
6. **Supporters and sponsorships:** the source strip and pricing are from the
   provided 2026 materials. Confirm approved logos, active sponsors, and offers
   before public launch. No named sponsor links were guessed.
7. **Executive summary:** the Canva destination may require access. Replace it
   with a public viewer URL or approved PDF before a public launch.
8. **Contacts:** project email, individual phone/email contacts, and social
   handles are exactly from the supplied content; verify they remain current.

## Checks before merging or publishing

```sh
npm test
npm run lint
npm run build
npm run preview
```

Check at least a phone and desktop width. Try every programme, phase, and team
selector; expand all disclosures; test keyboard focus and the mobile menu; open
contact/social/report links; and check a newly supplied donation QR separately.
There is no server-side processing to configure.
