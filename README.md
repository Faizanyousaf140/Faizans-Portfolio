# Faizan Yousaf — AI/ML Engineer & Full-Stack Developer

[Portfolio](https://faizanyousafs-portfolio.vercel.app) · [GitHub](https://github.com/Faizanyousaf140) · [LinkedIn](https://www.linkedin.com/in/faizan-yousaf1/) · [Hugging Face](https://huggingface.co/Faizan11112/spaces)

I build full-stack applications and AI/ML systems, from Next.js/TypeScript interfaces and Python/Node.js APIs to NLP, retrieval and model fine-tuning. I am a FAST-NUCES computer science graduate, interested in AI/ML engineering, full-stack development and applied AI roles. At Deaimer, my official title is Software Engineer — AI Evaluation; I contribute coding tasks, reference solutions and automated verifiers to training and evaluation workflows.

## Selected work

Deaimer's **Employee of the Month — November 2026** recognition appears in the Awards & Credentials section, with the original announcement artwork, a full-size image link and the [official LinkedIn announcement](https://www.linkedin.com/posts/deaimer_employeeofthemonth-teamdeaimer-employeerecognition-activity-7534147411213115392-8WQa). Employer recognition is presented separately from course certificates.

| Area | Projects |
| --- | --- |
| Full-stack AI | AI Knowledge OS: contextual RAG chat, semantic search, APIs and background embedding jobs |
| Multimodal fine-tuning | ScribeLens: document-to-Markdown extraction with Qwen2-VL-2B, QLoRA/PEFT and Gradio |
| Speech and NLP | VerbatimAI: Whisper transcription, summarization and semantic retrieval |
| NLP and retrieval | Urdu Transformer chatbot, BERT feedback classification, T5/BART summarization and Clinical Notes RAG |
| Generative AI | DDPM Face Generator, DCGAN/WGAN-GP and separate Pix2Pix/CycleGAN demos |
| Computer vision | Neural Storyteller image captioning and MAE/ViT |
| Applied ML | Loan Approval Predictor: data preparation, classifier comparison and prediction interfaces |
| Product and backend | RentEase PK, Fuel Route Optimizer, ELD Trip Planner, Craftopia.pk and authentication/CI automation |

The homepage shows six selected projects spanning full-stack AI, multimodal fine-tuning, speech/NLP, classical machine learning, web development and backend engineering. Loan Approval Predictor is included in this default selection; Clinical Notes RAG remains in the archive. The expandable archive retains all 20, with AI/ML and full-stack first among eight category filters. The Urdu-to-Roman-Urdu study is attributed as an adapted/forked academic project. AgentQA Cloud documents local verification across Phases 1–3 and links its public repository. Live-model, AWS and hosted CI verification remain pending. Cards without screenshots use text rather than decorative placeholders.

The VLM card links its repository-reported test ROUGE-L of 0.57 (validation: 0.63). The Fuel Route Optimizer links its documented 178-test run from 17 November 2026. These are repository-reported results, not benchmarks independently rerun during portfolio maintenance. Working ELD Trip Planner and Craftopia demos are linked. AI Knowledge OS is labeled as a starter frontend preview, separate from the API/RAG implementation in its source; its card uses a real browser capture. The VLM demo may need to wake before inference is available.

ScribeLens and DDPM use the owner's actual application screenshots, including extracted Markdown and intermediate denoising samples. Neural Storyteller includes its ResNet-50/LSTM Seq2Seq architecture, greedy/beam decoding, repository-reported BLEU-4/precision/recall/F1 results, Streamlit demo and Medium write-up. The Urdu chatbot describes training from scratch, multi-head attention, teacher forcing, right-to-left chat and all three decoding strategies, with the owner's reported evaluation and team credit. GANs link directly to the DCGAN/WGAN-GP, Pix2Pix and CycleGAN Spaces. Model demo links use canonical destinations instead of LinkedIn redirects.

All eight original Hugging Face Space pages now share three existing CPU workers: ScribeLens, a vision worker, and a language/Pix2Pix worker. Five lightweight entry pages embed the corresponding applications. Real inference and public-page uploads were tested, including captioning, retrieval, sentiment, image generation/translation and document extraction. Cold starts and CPU inference can still take several minutes. See [docs/hosting.md](docs/hosting.md) for routes, API changes and maintenance.

The MAE demo now uses the original architecture and the owner's epoch-28 checkpoint. Its Streamlit entry embeds the working reconstruction interface; source-patch statistics are used to reverse training normalization. Per-image PSNR/SSIM describe that visualization, rather than an independently reproduced dataset benchmark.

At Deaimer, I work on coding-task preparation, Docker/Linux harnesses, tool calling, reference solutions, automated verification and failure analysis. Models worked with include GPT-6 Astra, GPT-5.6 Sol, Claude Opus 5, Opus 5.5 and Sonnet 5.5; tools include Codex and Claude Code. The role describes contributions through training/evaluation tasks and harnesses. Four published Deaimer research perspectives are linked with their PDFs, including the 26 November 2026 article on cooperation with unseen teammates.

The writing section also links the five posts on the owner's primary Medium profile: masked autoencoders (10 March 2026), loan approval, customer segmentation, student performance and Superstore sales analysis (July 2025). The MAE and loan project cards link their corresponding write-ups. Deaimer perspectives and personal project tutorials are labeled separately.

## Stack and development

Next.js 16 App Router, React 19, TypeScript, Lucide, EmailJS and PostHog. The green design, animations, responsive images and reduced-motion support are preserved. Content lives in `data/portfolio.ts`, UI in `components/`, and styling in `app/globals.css`.

Light and dark themes share semantic color variables. The header switch works on desktop and mobile, follows the system preference initially, and remembers an explicit choice in browser storage. A small head script applies the preference before page content paints. The project archive button has an explicit background and readable text in both themes.

Use Node.js 22 or newer (minimum 20.9):

```bash
npm ci
# Create .env.local using .env.example as the field reference.
npm run dev
```

Open http://localhost:3000.

## Environment configuration

Set these in ignored `.env.local` for development and in Vercel for production:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL, including https:// |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | EmailJS service identifier |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | EmailJS template identifier |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS browser public key |
| `NEXT_PUBLIC_POSTHOG_KEY` | PostHog public ingestion key |
| `NEXT_PUBLIC_POSTHOG_HOST` | PostHog ingestion host |

These client identifiers are public by design and embedded at build time. Private API keys must never use `NEXT_PUBLIC_`. Environment files stay out of Git; `.env.example` contains placeholders only. Rebuild after changing production values.

The EmailJS form appears after hydration when all three EmailJS identifiers are configured. “Start a conversation” then scrolls to the form and focuses the name field; reduced-motion preferences are respected. Before hydration, with JavaScript disabled or if application scripts fail, the same action opens direct email, and the unavailable form/clipboard controls are omitted. The form supplies `from_name`, `from_email`, `subject`, `message` and `reply_to`, with validation, a honeypot, duplicate-send protection, local throttling and failure recovery. The identifiers are configured in Vercel production as encrypted variables. The owner's new Gmail service resolved an expired connection; a real submission from the deployed form returned HTTP 200 and the owner confirmed email receipt on 24 November 2026. Confirm the recipient, Reply-To and allowed domains in EmailJS when changing its template or connected email account.

PostHog runs only in production when configured. Its key and host are saved as encrypted Vercel production settings. Autocapture and session recordings are disabled, contact text is not captured, and analytics failures do not interrupt the site. Browser ingestion is checked separately from dashboard reporting; automated visitors remain filtered.

## Assets and repository hygiene

- `public/images/faizan-blue-portrait.webp`: the owner's supplied blue-background portrait, optimized to 52 KB and served responsively by Next.js, with metadata removed. The original photo is unchanged.
- `public/education/fast-nuces.webp`: official campus-hosted NUCES logo.
- `public/certificates/`: four Coursera certificates, two internship documents and the HEC result. The public Digital Genei letter has personal phone/email/address redacted; the HEC preview omits the CNIC. Both website and CV proof links use this redacted HEC image. Original local documents are unchanged; the external source document and its sharing settings were not modified.
- `public/projects/`: supplied application screenshots (including ScribeLens, DDPM, MAE/ViT, Neural Storyteller and the Urdu Gradio prototype), an actual AI Knowledge OS frontend preview, labeled overview illustrations from the old portfolio, a repository-sourced GAN training comparison and one labeled BERT concept illustration. Neural Storyteller includes an expandable owner-supplied caption example. Superseded VLM/DDPM concepts and the former Urdu illustration are retained in ignored local storage. Sources, prompts and output paths are in [docs/asset-provenance.json](docs/asset-provenance.json).

- `public/companies/` and `public/research/`: Deaimer logo and original article covers.
- `public/recognition/`: original Deaimer Employee of the Month announcement artwork, with responsive display and a full-size image link. Source and award-month attribution are recorded in the content audit and asset-provenance manifest.
- `public/Faizan_Yousaf_Software_Engineer.pdf`: reviewed one-page CV, reconciled with the site on 30 November 2026. It balances AI/ML and full-stack development with agentic AI, tool calling and coding-agent evaluation experience. It uses the confirmed Deaimer title and July 2026 joining date, certificate dates and concurrent part-time context, and retains the owner's approved phone number and all 18 hyperlinks. `/resume.pdf` is a compatibility URL with identical bytes.

Project and certificate images use `{ src, width, height }` in `data/portfolio.ts` to preserve their original proportions. Project images fill the card width, captions and artwork labels sit below them, and each image opens at full size. The project archive uses two columns on larger screens and one on phones. Certificate and HEC previews also use their natural proportions.

If an optimized project image fails, its original local asset is retried once. If that also fails, the card displays a readable fallback with its project-source link instead of a broken image or loading spinner. This recovery is covered by simulated optimizer and missing-file browser checks.

The reviewed editable source is `local-only/resume-reviewed.docx`, with local HTML/PDF export helpers. Original CV/source backups, the obsolete CV helper and unused assets remain in ignored `local-only/`, outside the published site. Dependencies, build output, local QA evidence and environment files are ignored. GitHub contains the current Next.js source, required assets and maintenance documentation. Old React/CRACO portfolio directories remain unchanged.

Research is labeled as perspectives published on the employer's research platform. The quantum migration article is categorized as Security & Cryptography. Person JSON-LD uses the same confirmed job title and profile links as the visible site.

## Validation and deployment

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

Browser QA covers desktop/tablet/mobile layouts, filters, implementation notes, images, certificates, navigation and CV downloads. Contact regression tests intercept responses; a real production delivery check is a separate explicit operation. See `DEPLOYMENT_CHECKLIST.md` for checks and outstanding settings; `CONTENT_AUDIT.md` records content provenance and corrections.

Push to `main` in `Faizanyousaf140/Faizans-Portfolio` to trigger the existing Vercel integration. `vercel.json` selects Next.js, `npm ci`, `npm run build` and `.next`. Keep Vercel Root Directory at the repository root.

Production: [faizanyousafs-portfolio.vercel.app](https://faizanyousafs-portfolio.vercel.app) and [faizans-portfolio-seven.vercel.app](https://faizans-portfolio-seven.vercel.app). The first is canonical. EmailJS and PostHog are configured in Vercel production; changes to their public build-time identifiers require a rebuild. Dashboard-only analytics inspection requires the owner's PostHog dashboard access.
