# Marhala

Portfolio and client site for Marhala — a two-developer full-stack studio.
Vite + React + TypeScript, GSAP interaction, a WebGL hero shader.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

| Script            | Purpose                                    |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Dev server with HMR                        |
| `npm run build`   | Typecheck + production build               |
| `npm run preview` | Serve the production build                 |
| `npm run shots`   | Capture project previews from their live URLs |

## Making the contact form send

The site is static, so it has no server to email from. The form posts to
Web3Forms, which relays submissions to `contact.email`.

1. Go to https://web3forms.com and enter **marhala2026@gmail.com**
2. They email you an access key — free, no account, 250 submissions a month
3. Paste it into `contact.accessKey` in `src/content.ts` and redeploy

**Until that key is set the form falls back to opening the visitor's mail
client** with everything they typed pre-filled. The site is never broken, but
a large share of people abandon a mailto handoff, so treat the key as a launch
blocker rather than a nice-to-have.

If you'd rather not depend on a third party, the alternative is a serverless
function — a single file at `api/contact.ts` on Vercel calling Resend or
Nodemailer, with `formEndpoint` pointed at `/api/contact`. The form component
needs no changes; it already posts JSON and reads `{ success: true }`.

## WhatsApp

`contact.whatsapp.number` must be **full international format, digits only** —
no `+`, no spaces, no leading zero. The local number `01001188448` is stored as
`201001188448` (20 = Egypt, leading zero dropped). A `wa.me` link with the
local form does not error; it just opens WhatsApp to nothing, which is why this
ships broken so often. `src/lib/whatsapp.ts` strips non-digits defensively, but
it cannot invent a country code — that part is on you.

`contact.whatsapp.floating` controls the persistent corner button. It is held
back until the visitor has scrolled past the hero, so it never covers the
opening headline.

## Adding a project

1. Add or edit the entry in `src/content.ts` — set `url` to the live site and
   write a one-sentence `blurb` (~110 characters).
2. Run `npm run shots`. It reads every `url`, screenshots each site, and writes
   the image to the `image` path on that same entry. Pass a slug to do one:
   `npm run shots studywise`. Projects still pointing at `example.com` are
   skipped with a warning rather than producing a broken image.
3. That's it — the hover preview, the address bar, the case-study hero image
   and the "View live" button all read from those same fields.

First run needs the browser once:

```bash
npm i -D playwright
npx playwright install chromium
```

### Why screenshots and not live iframes

The obvious implementation is an `<iframe src={url}>`. It does not work in
practice. Most production sites send `X-Frame-Options: DENY` or a
`frame-ancestors` CSP and render blank inside a frame — you cannot fix that
from this end, it is the other site's decision. On top of that the preview card
is GSAP-transformed and chasing the cursor at 60fps, and booting four real
websites inside it drops frames badly on anything but a fast desktop.

A screenshot in browser chrome reads as "the actual site" to a visitor, always
renders, and costs one image request. The trade is that previews go stale when
a client redesigns — rerun `npm run shots` and they are current again.

If you do want a genuinely live embed, the case-study page at `/work/:slug` is
the right home for it: the frame is static there, there is room for it, and a
site that refuses to be framed can fall back to the screenshot.

## Where to edit

**Almost everything you will want to change lives in `src/content.ts`.** Copy,
project data, services, bios, contact details — all of it. Search that file for
`TODO` to find every placeholder that still needs your real details.

The two things that are *not* in `content.ts`:

- **Brand colour** — `--brand-accent` at the top of `src/styles.css`. Change that
  one line and the CTA, section numerals and hover states all follow.
- **Hero colours** — the six `C_*` constants at the top of the shader in
  `src/components/HeroCanvas.tsx`. They are tuned to match `--brand-accent`; if
  you change the accent, change `C_SUN` and `C_SUN_GLOW` to match.

## Structure

```
src/
  content.ts              all copy and project data in one place
  styles.css              reset, design tokens, animation-critical classes
  App.tsx                 routing, smooth anchors, document metadata
  lib/
    whatsapp.ts           wa.me link building
  components/
    HeroCanvas.tsx        WebGL fragment shader (sky, sun, ridgeline, road)
    Hero.tsx              nav, headline, CTA
    Work.tsx              project rows, per-character flip, cursor-follow reveal
    Manifesto.tsx         typewriter heading and body — how we work
    Services.tsx          service cards and tech stack
    Studio.tsx            the two of us, and what the name means
    Contact.tsx           enquiry form, WhatsApp and email
    WhatsAppButton.tsx    persistent corner button
    Footer.tsx            location, links, oversized wordmark
    Detail.tsx            individual case study page
    Cursor.tsx            custom blend-mode cursor
public/
  images/                 project screenshots
  videos/                 manifesto footage
```

## Assets you still need

`public/images/` currently holds neutral grey placeholders so the hover card is
testable. Put real URLs in `content.ts` and run `npm run shots` to replace them
— you should not need to make these by hand.

`videos/manifesto.mp4` is still the template's original footage. Replace it, or
set `manifesto.videoPath` to `''` to run that section as text only.

## The design system

Tokens live at the top of `styles.css`:

- **Surfaces** — `#0a0a0a` primary, `#050505` behind the hero and services band,
  `#121212` for cards, hairlines at `#1f1f1f`.
- **Brand** — `--brand-accent` `#e9a13b` for CTAs, numerals and hover states.
- **Text** — `#e7e6e1` primary, `#9a9a94` secondary, pure white over the hero.
- **Type** — Inter for display and UI, Space Mono for the manifesto body and the
  name note. Headings are fluid via `clamp()`; small labels run uppercase at
  `0.15em`–`0.35em` tracking.
- **Rhythm** — sections are padded `4vw` horizontally; the native cursor is
  hidden site-wide and replaced by a blend-mode dot.

## Animation

**Hero intro** — one GSAP timeline, delayed `0.5s`: nav drops in, headline rises
`40px` on `power3.out`, subtitle follows, CTA last, each overlapping.

**Hero canvas** — a single full-screen triangle running a fragment shader. It
layers a vertical sky gradient, a low sun with a double exponential glow, a
two-octave value-noise ridgeline, a perspective ground grid scrolling toward the
viewer, a dashed centre line, a vignette, and per-pixel grain. The vanishing
point drifts with the pointer.

**Project rows** — each title is split into per-character spans inside
overflow-hidden word wrappers and rendered twice. On hover the base copy rotates
out on `rotationX` while the overlay copy rotates in, staggered `0.02s` per
character, while a 440×360 preview card fades up and chases the pointer with 15%
easing, tilting up to ±15° with horizontal velocity. The card carries a browser
chrome bar with the project's URL, the screenshot, and the one-line blurb.

If you change the card size, change it in **both** `.hover-reveal` in
`styles.css` and `CARD_W` / `CARD_H` in `Work.tsx` — the follow maths centres
the card on the pointer using those constants, so they must agree.

On touch devices there is no hover, so the card is hidden entirely and each
row's blurb renders inline underneath the title instead.

**Manifesto** — heading types at 60ms per character, then the body at 30ms,
triggered by an `IntersectionObserver` and guarded so it only runs once.

**Services and Studio** — fade up on GSAP `ScrollTrigger` at `top 85%`.

**Cursor** — a 12px dot easing toward the pointer at 15% per frame, expanding to
48px over interactive elements, using `mix-blend-mode: difference`.

## Routing

A project row pushes `/work/:slug` via the History API and renders the case
study; the back control and the browser back button both restore the home page.
Deep links to `/work/:slug` resolve on load. There is no router dependency —
which means your host must rewrite unknown paths to `index.html`, or deep links
will 404 in production.

## Mobile

Audited on 375, 390 and 360px viewports; all three are clean on horizontal
overflow, tap target size and input font size. Things worth not undoing:

- **`.word-wrap { white-space: nowrap }`** — the project titles split every
  character into its own `inline-block` so it can rotate, which lets the
  browser break a line *between letters*: "NEWHOME" rendered as "NEWHO / ME".
  This one rule is what prevents it, at every width.
- **`min-height: 44px` on standalone links** — nav links were 18px tall.
  min-height rather than padding, because these links have different font
  sizes and line boxes and padding gives inconsistent results.
- **`.field__input { font-size: 16px }` on phones** — under 16px, iOS zooms
  the whole page when a field is focused and does not zoom back out. 16px is a
  browser threshold, not a design preference.
- **`100dvh` on the hero**, with `100vh` above it as the fallback. Plain `vh`
  measures the viewport without browser chrome, so the CTA hid under the
  address bar until the user scrolled.
- **Work rows stack on mobile** — title, then meta, then blurb. Side by side,
  the meta floated in the middle of a two-line title and read like a bug.

Performance work, all of it aimed at phones:

- The hero shader renders at **1.5x pixel ratio on small screens** instead of
  the full device ratio. It is a heavy fragment shader and it is a background.
- It **stops entirely when the canvas scrolls off screen or the tab is
  hidden**, via `IntersectionObserver` plus `visibilitychange`. Before this it
  ran at 60fps while the visitor read the footer.
- The manifesto video is **`preload="none"`** so a phone on mobile data does
  not spend megabytes on a decorative loop before it is even in view.
- The floating WhatsApp button **hides over the contact section** — there is a
  full-width WhatsApp button there already, and on a phone the floating one
  landed on top of the message field.

## Notes

- Reduced-motion users get animations collapsed to near-zero duration.
- On coarse-pointer devices the custom cursor is hidden and the native one restored.
- Below 900px the manifesto, services, studio and detail grids collapse to one column.
