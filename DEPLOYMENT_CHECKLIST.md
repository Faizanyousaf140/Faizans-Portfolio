# Verification and deployment — 30 November 2026

Historical migration and review details are retained in `CONTENT_AUDIT.md`. This checklist supersedes earlier outstanding-configuration notes.

## Portfolio and CV

- [x] Preserve the Next.js 16 + TypeScript project, existing design, animations and light/dark themes.
- [x] Confirm Deaimer joining date with the owner: **July 2026**. Reconcile the site, reviewed editable CV and both public PDF URLs.
- [x] Keep the CV at one page, preserve the approved phone number and all 18 hyperlinks; verify that its only text change is the joining month.
- [x] Keep 20 projects, six initially visible, four Deaimer perspectives, five Medium write-ups, authentic screenshots, NUCES logo and certificate previews.
- [x] Add the verified trained MAE demo; retain clear scope for per-image visualization metrics.
- [x] Check all 22 unique linked GitHub project/evidence URLs: HTTP 200.

## Functional verification

- [x] `npm audit`: zero reported vulnerabilities. Dependency inputs are unchanged from the existing successful clean installation.
- [x] `npm run lint`, `npm run typecheck` and `npm run build`: pass.
- [x] Production-server Chromium at 1440, 768, 390 and 320 pixels in both themes: images, full-size tabs, project filters/archive, keyboard-operated sample, navigation and PDF bytes pass; no horizontal overflow or runtime errors.
- [x] Automated WCAG A/AA checks on desktop/mobile in both themes: zero reported violations. Automated checks do not replace manual accessibility review.
- [x] Contact validation, honeypot, duplicate protection, success/reset, failure recovery and focus tests pass with intercepted transport; no new real email sent.
- [x] Keep the new Gmail service and existing template/public key. A real production message returned HTTP 200 and the owner confirmed receipt on 24 November 2026.
- [x] Contact form uses POST as its HTML fallback; private form values are not put into a query string if JavaScript is unavailable.
- [x] Validate the existing PostHog ingestion key; save its key/host as encrypted Vercel production settings. Autocapture and session recording remain disabled.

## Model demos

- [x] All eight original Hugging Face Space pages report running, with exactly three CPU allocations and five static entry pages.
- [x] Verify real sentiment prediction, greedy/beam captions, RAG default/uploaded answers, both GAN generators, both CycleGAN directions, Pix2Pix translation, full DDPM sampling and document extraction.
- [x] Verify public embedded-page uploads, not only direct app URLs. Keep XSRF/CORS enabled and reject missing-token uploads.
- [x] Restore actual trained MAE reconstruction from the original notebook architecture and epoch-28 checkpoint; verify three 224-pixel outputs and finite per-image metrics.
- [x] Update the MAE source repository and verify its original Streamlit entry with a real image reconstruction.
- [x] Preserve original files/history and source snapshots. No paid hardware, additional CPU allocation or changes to the old React portfolio.

See [docs/hosting.md](docs/hosting.md) for routes, API changes, model/data scope and maintenance instructions.

## Publication follow-up

- [x] Publish implementation commits `c2ff10e` and `4221bb7`; Vercel reports successful production deployments.
- [x] Verify live pageview ingestion (HTTP 200, accepted), July joining date, MAE demo, POST fallback, both CV URLs and metadata on the canonical domain. Confirm both PDF URLs on the secondary domain match the reviewed local file.
- [x] Repeat desktop/mobile checks in both themes on production: all 20 projects, supplied images, research/writing links, navigation and simulated image-failure recovery pass without horizontal overflow or runtime errors.

## Final review follow-up

- [x] Review all seven sections, expanded project/certificate content, 32 rendered images and 93 unique link destinations. No duplicate IDs, broken section anchors or unsafe new-tab links.
- [x] Fix the desktop Google certificate grid and add the working synthetic-notes RAG demonstration.
- [x] Test all nine contact-readiness cases on production: normal scripts, disabled JavaScript and failed script downloads at 1440/390/320 pixels. A direct-email fallback remains usable before hydration.
- [x] Replace the unredacted external HEC destination on the site and both CVs with the public redacted image. Confirm one page, 18 hyperlinks, unchanged visible text and identical rendered PDF pixels; reconcile editable sources.
- [x] Verify real Urdu and image-captioning Streamlit inference inside nested app frames; all eight Hugging Face pages remain running on the same three CPU allocations.
- [x] Check linked app subpages: ten AI Knowledge OS routes and 108 Craftopia URLs respond successfully; six product-detail pages/images pass browser checks. ELD generates a sample route and daily log.
- [x] Record the verification limits: eight Medium destinations and LinkedIn restrict automation; account creation, purchases and business messages were not performed. Original external Drive sharing settings remain unchanged.

Environment files, credentials, local helpers, original documents and QA evidence remain ignored. Dashboard-only analytics inspection requires the owner's PostHog dashboard access; browser ingestion verification is recorded separately.
