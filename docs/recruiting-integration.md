# Recruiting Integration

Applications go straight from the website into the membership platform's database. The platform
(separate repo, `supabase/recruiting.sql`, contract in `docs/recruiting/contracts.md` §2 and §5) owns
the cycles, the form definition and every check; the website reads the live cycle, renders the form
and calls three anon RPCs. Nothing on the website hard-codes recruiting dates.

## Data flow

| Step | Website | Platform (anon key, server-side only) |
| --- | --- | --- |
| Read the cycle | `src/service/recruiting.ts` → `fetchRecruitingCycle()` (60 s cache, tag `recruiting-cycle`) | view `recruiting_public_cycle`: the open cycle, else the next upcoming, else the last closed one, with `form_definition` |
| Pop-up on every page | `JoinDialogHost` (root layout) fetches `GET /api/recruiting/cycle` (route revalidates every 60 s) | same view |
| CV upload | `POST /api/apply/cv-upload-url` checks size/type and that the window is open (uncached read), signs `recruiting-cvs/incoming/<uuid>.<pdf or docx>`; the browser PUTs the file **directly** to Supabase Storage with upload progress (Vercel caps function bodies at 4.5 MB) | storage policy: private 5 MiB bucket, PDF and DOCX only under `incoming/`. E12 checks the MIME type and the platform worker stores only a processed PDF |
| Submit | `POST /api/apply` verifies Turnstile, computes the fingerprint, calls the RPC, maps errors to messages (`src/service/applyMessages.ts`) | `recruiting_submit_application(payload, cv_path, fingerprint, idempotency_key)` validates everything and queues the `application_received` email with the withdraw link |
| Withdraw | `/membership/withdraw?token=…` shows `recruiting_withdraw_preview` on GET (safe for email link scanners); only the button's POST (server action in `src/app/membership/withdraw/actions.ts`) calls `recruiting_withdraw_application` | |

Answers are never logged; route handlers log only error codes and HTTP statuses.

Published form definitions retain the original PDF-only constraints for historical fidelity.
The website uses `src/util/recruitingCv.ts` for current upload rules and keeps custom help text.
Run `pnpm exec node --experimental-strip-types --test scripts/recruiting-cv.test.mjs` for format tests.

Invisible Turnstile runs on the final application step. The footer and consent link point to
`/privacy-policy`, based on the [Drive policy](https://drive.google.com/file/d/1TcXdGF5jARyVKreqJ4ht3Q2ICGOEuyPt/view)
with additional recruiting and Turnstile disclosures. The page states legal bases, transfers outside
the EU, rights (including the Art. 21 objection and BayLDA), the absence of automated decisions, and
the required application fields. Keep that list in sync with the platform's `form-v2.json` (or the
published form) when required fields change. Applications have no fixed retention period and are
deleted on request; withdrawal does not delete. The Strapi section was removed because Strapi is
retired. Bump `LEGAL.privacyPolicyUpdated` in `src/content/site.ts` with every text change, and confirm
updates with Legal & Finance.

## How the dates drive the site

The platform's `opens_at` and `closes_at` decide everything. Server-rendered pages get the cycle
(cached for at most 60 s, so a date change on the platform shows within about a minute), and
`useRecruitingPhase` (`src/components/recruiting/`) recomputes the phase in the browser and sets a
timer for the next boundary, so open/closed switches at the exact moment without a reload. The
platform's `screening` phase counts as closed on the website.

| Element | File | upcoming | open | closed / no cycle |
| --- | --- | --- | --- | --- |
| Pop-up with countdown | `src/components/join_dialog/JoinDialogHost.tsx`, `JoinDialog.tsx` | hidden | shown on every page except `/membership/apply` and `/membership/withdraw`, counts down to `closes_at`, "Apply now" → `/membership/apply` | hidden |
| Apply block | `src/app/membership/ApplicationStatus.tsx` (Membership page and the end of the info section) | "Applications for the {name} open on {date}" + "Get notified" (footer newsletter) | "Apply now" + "close on {deadline}" | "Applications for the {name} are closed. The next intake is …" + "Get notified" |
| FAQ "When can I apply?" and process answer | `src/app/membership/faq/faq.tsx` | open and close dates | open until {deadline} | closed + next intake |
| Key dates cards | `src/app/membership/info/info.tsx` | shown | shown | hidden |
| Home hero CTA | `src/app/HomeView.tsx`, `CTA.apply` / `CTA.join` in `src/content/site.ts` | "Join us" → `/membership` | "Apply now" → `/membership/apply` | "Join us" |
| Form page | `src/app/membership/apply/page.tsx`, `src/components/application_form/` | opening date | the form | closed text; if the deadline passes while someone fills in the form, the form stays, a notice appears and the server refuses with "The deadline for the {name} intake has passed" |

The next intake after a closed cycle is derived from its id (`sose-2027` → winter semester
2027/28, `wise-2026-27` → summer semester 2027) with the usual opening month from
`RECRUITING_USUALLY_OPENS`. If Supabase is unreachable or has no cycle, everything falls back to the
`recruiting` object in `src/content/site.ts` (closed, next intake) and the build still succeeds.
The header "Join Us" button always goes to `/membership`.

## The form

`ApplicationForm` renders whatever definition the view returns: one step per `steps[]` entry,
fields by `type` (`short_text` with `suggestions` as a datalist, `long_text` with a character counter,
`email`, `url`, `select`, `yes_no`, `checkbox`, `number`, `rating_group` (0–5 per department),
`file`, `consent` with a link to `LINKS.privacyPolicy`), `showIf` conditions, and the same rules as the
database (`validation.ts` mirrors `recruiting_prepare_application`). Each step is validated before
"Next"; errors appear in a focused summary that links to the fields. Answers (not the file) are kept
in `localStorage` (`tbc-application-draft:<cycle>:v<version>`) with the idempotency key, so a retry
after a lost response returns the same reference; the draft is deleted after success. The success
view shows the reference number and says the confirmation email with the withdraw link is on its
way (the platform sends it within a minute).

Error codes from the RPC and their messages: `duplicate_email` ("You have already applied with this
email; write to recruiting@tum-blockchain.com …"), `deadline_passed`, `not_open`, `invalid_field`
(the form jumps to the field's step), `cv_missing` (choose the file again), `rate_limited`, plus the
website's `turnstile_failed`, `invalid_request` and `unavailable`.

## Environment variables

| Variable | Where | Purpose |
| --- | --- | --- |
| `SUPABASE_URL`, `SUPABASE_ANON_KEY` | server | existing; also used for the cycle, the RPCs and signed uploads. `SUPABASE_URL` reaches the browser only inside the signed upload URL; the key never does. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | browser (inlined at build) | Cloudflare Turnstile site key. Without it no widget is shown. |
| `TURNSTILE_SECRET_KEY` | server | Turnstile secret. Missing: `next dev` skips the check with a warning; production refuses applications. |
| `TURNSTILE_VERIFY_URL` | server, optional | siteverify endpoint (default `https://challenges.cloudflare.com/turnstile/v0/siteverify`); tests may point it at a fake. |
| `RECRUITING_FINGERPRINT_SALT` | server | secret salt: the fingerprint sent to the RPC is `sha256(client IP + salt)` (the RPC hashes it again and allows 5 attempts per 10 minutes). Falls back to `TURNSTILE_SECRET_KEY` with a warning. |
| `RECRUITING_DISPATCH_SECRET` | server | Match the platform secret for this environment. Use distinct values for Production and the recruiting branch Preview. |

After a successful submit or withdrawal, Next.js `after()` requests delivery of the
existing confirmation through the platform's `POST /api/recruiting/confirmations`.
Only the cycle and submission key or a SHA-256 hash of the withdrawal token leave
the website in this request. Production cron retries pending messages. Preview
tests use one designated real email recipient, the stable website branch alias for
withdrawal links and Cloudflare's always-pass keys.

Cloudflare test keys: site `1x00000000000000000000AA` / secret `1x0000000000000000000000000000000AA`
always pass; `2x00000000000000000000AB` / `2x0000000000000000000000000000000AA` always fail.

The withdraw link in the email uses the platform's `recruiting_settings.website_base_url`
(`https://tum-blockchain.com` in Production), so the page must stay at `/membership/withdraw`.

## Local testing with the platform's stand-in

```bash
# in the platform checkout
LOCAL_STACK_PORT_BASE=55100 LOCAL_STACK_DIR=/path/to/website-local-stack pnpm local:start
LOCAL_STACK_PORT_BASE=55100 LOCAL_STACK_DIR=/path/to/website-local-stack pnpm local:psql -c \
  "insert into recruiting_cycles (id, name, opens_at, closes_at, screening_due_at)
   values ('sose-2027', 'Summer semester 2027', now() - interval '1 day', now() + interval '7 days', now() + interval '21 days')"

# in this repo
set -a; . /path/to/website-local-stack/website.env; set +a
NEXT_PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA \
RECRUITING_FINGERPRINT_SALT=local pnpm dev -p 3101
```

Move the dates with `update recruiting_cycles set opens_at = …, closes_at = …` to see upcoming,
open and closed; pages pick the change up within 60 s (the browser switch at the boundary is
immediate). Submitted applications land in `recruiting_applications_<cycle id with _>`; the queued
email (with the withdraw token in `variables->>'withdraw_link'`) is in `recruiting_messages`.

### End-to-end script

`scripts/e2e/recruiting-apply.e2e.mjs` (Playwright via `require('playwright')`, Chromium, synthetic
`@example.invalid` data) runs against the dev server and the stand-in:

```bash
LOCAL_STACK_PORT_BASE=55100 LOCAL_STACK_DIR=/path/to/website-local-stack \
E2E_SCREENSHOT_DIR=/tmp/recruiting-e2e node scripts/e2e/recruiting-apply.e2e.mjs
```

Default scenarios: pop-up and countdown, full submission with a ~5 MB PDF (checks the partition row,
the stored CV and the queued `application_received` message; screenshots of every step on desktop
and mobile), duplicate email, withdraw (GET changes nothing, decided, POST withdraws, already
withdrawn, invalid), deadline passing while filling, upcoming texts and the exact-moment switch.
Two more need the site restarted: `turnstile-fail` (with
`TURNSTILE_SECRET_KEY=2x0000000000000000000000000000000AA`) and `fallback` (with an unreachable
`SUPABASE_URL`). The script moves the dates of `E2E_CYCLE_ID` (default `sose-2027`) and clears the
submission throttle in the stand-in; never point it at real data. Keep screenshots out of git.
