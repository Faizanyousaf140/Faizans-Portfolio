/** Portfolio content lives here so updates never require editing UI components. */
export type ProjectCategory = 'Full-stack' | 'LLMs / RAG' | 'NLP' | 'Generative AI' | 'Computer Vision' | 'AI / ML' | 'Backend' | 'Testing';
export type ProjectStatus = 'Completed' | 'In development';

export interface PortfolioImage {
  src: string;
  width: number;
  height: number;
  alt?: string;
}

export interface Project {
  slug: string;
  name: string;
  eyebrow: string;
  category: ProjectCategory;
  status: ProjectStatus;
  description: string;
  detail: string;
  stack: string[];
  github?: string;
  demo?: string;
  demoLabel?: string;
  demoNote?: string;
  additionalDemos?: { label: string; url: string }[];
  article?: string;
  sample?: { image: PortfolioImage; caption: string };
  image?: PortfolioImage;
  imageKind?: 'screenshot' | 'concept' | 'illustration' | 'training';
  attribution?: string;
  visual: 'knowledge' | 'rental' | 'document' | 'route' | 'clinical' | 'truck' | 'testing' | 'store' | 'meeting' | 'triage' | 'agent' | 'nlp' | 'generative' | 'vision';
  featured?: boolean;
  selected?: boolean;
  evaluation?: { value: string; detail: string; url: string };
}

export const profile = {
  fullName: 'Muhammad Faizan Yousaf',
  shortName: 'Faizan Yousaf',
  role: 'AI/ML Engineer · Full-Stack Developer',
  jobTitle: 'Software Engineer — AI Evaluation',
  location: 'Pakistan',
  email: 'faizanyousaf140@gmail.com',
  github: 'https://github.com/Faizanyousaf140',
  linkedin: 'https://www.linkedin.com/in/faizan-yousaf1/',
  huggingface: 'https://huggingface.co/Faizan11112/spaces',
  medium: 'https://medium.com/@faizanyousaf140',
  resume: '/Faizan_Yousaf_Software_Engineer.pdf',
  bio: 'I build full-stack applications and AI/ML systems, from Next.js interfaces and Python APIs to NLP, retrieval and model fine-tuning. At Deaimer, I also contribute coding tasks and evaluation harnesses for AI agents.',
};

export const projects: Project[] = [
  {
    slug: 'ai-knowledge-os', name: 'AI Knowledge OS', eyebrow: '01 / KNOWLEDGE & INTELLIGENCE',
    category: 'Full-stack', status: 'Completed', featured: true,
    description: 'A full-stack knowledge workspace with retrieval-grounded AI chat.',
    detail: 'Projects and notes, JWT-protected APIs, semantic search, source-aware LLM responses, and background embedding jobs with Redis/BullMQ.',
    stack: ['Next.js', 'Node.js', 'MongoDB', 'RAG', 'Redis'],
    github: 'https://github.com/Faizanyousaf140/AI-Knowledge-OS',
    demo: 'https://ai-knowledge-os.vercel.app/',
    demoLabel: 'Frontend preview',
    demoNote: 'The public preview exposes the starter interface. API and RAG implementation is available in the source repository.',
    image: { src: '/projects/ai-knowledge-os-preview.webp', width: 1440, height: 520 }, imageKind: 'screenshot', visual: 'knowledge',
  },
  {
    slug: 'rentease-pk', name: 'RentEase PK', eyebrow: 'PRODUCT ENGINEERING',
    category: 'Full-stack', status: 'Completed',
    description: 'A rental operations platform with separate web, API and PDF services.',
    detail: 'Landlord and tenant workflows for properties, payments and agreements, backed by Django REST, a Next.js dashboard, and a FastAPI document-generation service.',
    stack: ['Next.js', 'TypeScript', 'Django REST', 'FastAPI', 'JWT'],
    github: 'https://github.com/Faizanyousaf140/RentEase-PK', visual: 'rental',
  },
  {
    slug: 'doc2markdown', name: 'ScribeLens — Document-to-Markdown VLM', eyebrow: '02 / MULTIMODAL & LLM FINE-TUNING',
    category: 'LLMs / RAG', status: 'Completed', featured: true,
    description: 'Turn document images into structured Markdown with a fine-tuned vision-language model.',
    detail: 'Fine-tuned Qwen2-VL-2B with QLoRA/PEFT for document understanding. The ScribeLens Gradio interface presents the source page, extracted Markdown and developer-readable output side by side.',
    stack: ['PyTorch', 'Qwen2-VL', 'QLoRA', 'Hugging Face', 'Gradio'],
    github: 'https://github.com/Faizanyousaf140/VLM-qlora-doc2markdown',
    demo: 'https://huggingface.co/spaces/Faizan11112/doc2markdown-vlm',
    demoLabel: 'Open ScribeLens',
    demoNote: 'Document extraction runs on CPU and can take several minutes. After inactivity, allow the model to wake and finish loading before extracting a document.',
    evaluation: { value: 'Test ROUGE-L: 0.57', detail: 'Repository-reported result on its unseen test split; validation ROUGE-L is 0.63.', url: 'https://github.com/Faizanyousaf140/VLM-qlora-doc2markdown/blob/main/README.md' },
    image: { src: '/projects/scribelens-vlm.webp', width: 976, height: 583, alt: 'ScribeLens displaying a source document beside its extracted Markdown text' }, imageKind: 'screenshot', visual: 'document',
  },
  {
    slug: 'spotter-fuel-route-planner', name: 'Fuel Route Optimizer', eyebrow: 'ALGORITHMS / API DESIGN',
    category: 'Backend', status: 'Completed', selected: true,
    description: 'Cost-aware routing with optimal fuel stops and an interactive map.',
    detail: 'Django REST APIs combine OSRM routes with fuel-station data and cost constraints to find economical refueling stops. The repository documents 500-mile range and 10-mpg assumptions.',
    stack: ['Python', 'Django REST', 'OSRM', 'Optimization', 'Leaflet'],
    github: 'https://github.com/Faizanyousaf140/spotter-fuel-route-planner',
    evaluation: { value: '178 documented tests', detail: 'Repository reports 175 offline and 3 live tests passing on 17 November 2026.', url: 'https://github.com/Faizanyousaf140/spotter-fuel-route-planner/blob/main/README.md' },
    image: { src: '/projects/fuel-route-planner.webp', width: 1852, height: 616 }, visual: 'route',
  },
  {
    slug: 'clinical-notes-rag', name: 'Clinical Notes RAG', eyebrow: 'AI / RETRIEVAL',
    category: 'LLMs / RAG', status: 'Completed',
    description: 'Evidence-grounded question answering over clinical research notes.',
    detail: 'Retrieves relevant MIMIC-IV-Ext DiReCT passages with embeddings and FAISS, then provides supporting context alongside generated answers. Research prototype; not a medical device.',
    stack: ['Python', 'FAISS', 'Sentence Transformers', 'LLMs'],
    github: 'https://github.com/Faizanyousaf140/RAG-for-Diagnostic-Reasoning-in-Clinical-Notes-DiReCT-',
    demo: 'https://huggingface.co/spaces/Faizan11112/RAG-Direct',
    demoLabel: 'Synthetic-notes demo',
    demoNote: 'The public demo uses synthetic notes and a CPU-friendly language model. The source repository documents the clinical research setup.',
    image: { src: '/projects/clinical-rag.webp', width: 1200, height: 800 }, imageKind: 'illustration', visual: 'clinical',
  },
  {
    slug: 'eld-trip-planner', name: 'ELD Trip Planner', eyebrow: 'FULL-STACK / TRANSPORT',
    category: 'Full-stack', status: 'Completed', selected: true,
    description: 'Route planning and driver daily-log generation in one application.',
    detail: 'React and Leaflet interface with Django REST APIs and logic for generating drivers’ daily logs from hours-of-service constraints, including the 70-hour/8-day cycle.',
    stack: ['React', 'Django REST', 'PostgreSQL', 'Leaflet'],
    github: 'https://github.com/Faizanyousaf140/eld-trip-planner',
    demo: 'https://eld-trip-planner-gilt.vercel.app/',
    image: { src: '/projects/eld-trip-planner.webp', width: 1900, height: 823 }, visual: 'truck',
  },
  {
    slug: 'node-auth-tests', name: 'Authentication & CI Tests', eyebrow: 'TESTING / AUTOMATION',
    category: 'Testing', status: 'Completed',
    description: 'API authentication backed by automated tests and a Jenkins pipeline.',
    detail: 'Login and signup flows tested with Mocha, Chai and Supertest, including negative request cases and repeatable CI verification.',
    stack: ['Node.js', 'Mocha/Chai', 'Supertest', 'Jenkins'],
    github: 'https://github.com/Faizanyousaf140/nodejs-auth-mocha-jenkins', visual: 'testing',
  },
  {
    slug: 'craftopia', name: 'Craftopia.pk', eyebrow: 'WEB / COMMERCE',
    category: 'Full-stack', status: 'Completed',
    description: 'A responsive storefront for a handmade-products brand.',
    detail: 'A product catalog and shopping experience built with reusable Next.js and TypeScript components, responsive layouts and a consistent design system.',
    stack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS'],
    github: 'https://github.com/Faizanyousaf140/craftopia-pk',
    demo: 'https://craftopia-pk.vercel.app/',
    image: { src: '/projects/craftopia-pk.webp', width: 1581, height: 657 }, visual: 'store',
  },
  {
    slug: 'verbatim-ai', name: 'VerbatimAI', eyebrow: '03 / NLP & MEETING INTELLIGENCE',
    category: 'NLP', status: 'Completed', featured: true,
    description: 'A meeting assistant for transcription, summarization and search.',
    detail: 'Transcribes recordings with Whisper, extracts summaries and action points, and makes transcripts discoverable through semantic retrieval.',
    stack: ['Python', 'Whisper', 'NLP', 'Streamlit', 'FAISS'],
    github: 'https://github.com/Faizanyousaf140/Verbatim-AI-Project',
    image: { src: '/projects/verbatim-ai.webp', width: 1400, height: 933 }, imageKind: 'illustration', visual: 'meeting',
  },
  {
    slug: 'urdu-transformer-chatbot', name: 'Urdu Transformer Chatbot', eyebrow: 'NLP / CONVERSATIONAL AI',
    category: 'NLP', status: 'Completed',
    description: 'An Urdu conversational Transformer trained from scratch, with right-to-left interactive chat.',
    detail: 'Built a custom PyTorch encoder–decoder without pretrained language-model weights: multi-head attention, positional encoding, feed-forward layers and teacher forcing. SentencePiece preprocessing handles Urdu text; the interface compares greedy, beam-search and top-k responses.',
    stack: ['PyTorch', 'Multi-head Attention', 'SentencePiece', 'Streamlit', 'Seq2Seq'],
    github: 'https://github.com/Faizanyousaf140/Conversational-Chatbot-in-Urdu',
    demo: 'https://conversational-urdu-chatbot.streamlit.app/',
    demoLabel: 'Urdu chat demo',
    demoNote: 'The screenshot shows the Gradio prototype; the linked Streamlit demo may need waking after inactivity.',
    article: 'https://medium.com/@f223875/building-an-urdu-conversational-chatbot-from-scratch-transformer-with-multi-head-attention-e8dc686aacdd',
    attribution: 'Built with Muhammad Ahmad Nadeem · supervised by Muhammad Usama',
    evaluation: { value: 'Reported BLEU: 19.8 · ROUGE-L: 43.5', detail: 'Author-reported small-dataset evaluation: chrF 46.4, perplexity 27.8 and human evaluation 3.7/5. These are reported project results, not a new evaluation run.', url: 'https://medium.com/@f223875/building-an-urdu-conversational-chatbot-from-scratch-transformer-with-multi-head-attention-e8dc686aacdd' },
    image: { src: '/projects/urdu-transformer-demo.webp', width: 979, height: 317, alt: 'Urdu Transformer Gradio prototype showing right-to-left input and a generated Urdu reply' }, imageKind: 'screenshot', visual: 'nlp',
  },
  {
    slug: 'bert-feedback-classifier', name: 'BERT Feedback Classifier', eyebrow: 'NLP / MODEL FINE-TUNING',
    category: 'NLP', status: 'Completed',
    description: 'Fine-tuned BERT for positive, negative and neutral customer-feedback classification.',
    detail: 'Preprocessing and tokenization feed an encoder-only classification pipeline; evaluation includes precision, recall, F1 and a confusion matrix, with example inference scripts.',
    stack: ['BERT', 'Hugging Face', 'PyTorch', 'Scikit-learn'],
    github: 'https://github.com/Faizanyousaf140/NLP-BERT-Customer-Feedback-Classifier',
    image: { src: '/projects/bert-feedback-concept.webp', width: 1200, height: 800 }, imageKind: 'concept', visual: 'nlp',
  },
  {
    slug: 't5-bart-summarization', name: 'T5 / BART Summarization', eyebrow: 'NLP / TEXT GENERATION',
    category: 'NLP', status: 'Completed',
    description: 'Encoder–decoder fine-tuning for concise abstractive news summaries.',
    detail: 'Prepares CNN/DailyMail article–summary pairs, fine-tunes T5/BART with Hugging Face Transformers and compares generated summaries using ROUGE-1, ROUGE-2 and ROUGE-L.',
    stack: ['T5 / BART', 'Transformers', 'PyTorch', 'ROUGE'],
    github: 'https://github.com/Faizanyousaf140/abstractive-text-summarization-t5-bart', visual: 'nlp',
  },
  {
    slug: 'deep-generative-models', name: 'GANs & Image Translation', eyebrow: 'GENERATIVE AI / VISION',
    category: 'Generative AI', status: 'Completed',
    description: 'DCGAN, WGAN-GP, Pix2Pix and CycleGAN experiments in generation and image translation.',
    detail: 'Compares adversarial training and mode collapse, then explores paired sketch colorization and unpaired sketch–photo translation with interactive Streamlit and Gradio interfaces.',
    stack: ['PyTorch', 'WGAN-GP', 'Pix2Pix', 'CycleGAN', 'Gradio'],
    github: 'https://github.com/Faizanyousaf140/Deep-Generative-Models-GAN-Pix2Pix-CycleGan',
    demo: 'https://huggingface.co/spaces/Faizan11112/dcgan-wgan-anime-generation',
    demoLabel: 'DCGAN & WGAN-GP',
    additionalDemos: [
      { label: 'Pix2Pix', url: 'https://huggingface.co/spaces/Faizan11112/pix2pix-sketch-colorization' },
      { label: 'CycleGAN', url: 'https://huggingface.co/spaces/Faizan11112/cyclegan-sketch-photo' },
    ],
    demoNote: 'The demos may need to start after inactivity. CPU image generation can take a few minutes. Training samples and source remain available.',
    image: { src: '/projects/gan-comparison.webp', width: 895, height: 247 }, imageKind: 'training', visual: 'generative',
  },
  {
    slug: 'ddpm-image-generation', name: 'DDPM Face Generator', eyebrow: 'GENERATIVE AI / DIFFUSION',
    category: 'Generative AI', status: 'Completed',
    description: 'Generate 128 × 128 faces from random noise and inspect the reverse-diffusion process.',
    detail: 'An educational CelebA-HQ DDPM built in PyTorch with a U-Net, residual blocks, self-attention and sinusoidal time embeddings. The Gradio app displays a generated face alongside five intermediate denoising stages.',
    stack: ['PyTorch', 'DDPM', 'U-Net', 'Gradio'],
    github: 'https://github.com/Faizanyousaf140/Denoising-Diffusion-Probabilistic-Model-DDPM-for-Image-Generation',
    demo: 'https://huggingface.co/spaces/Faizan11112/ddpm-face-generator',
    demoLabel: 'Face generation demo',
    demoNote: 'Face generation can take a few minutes on CPU. Let sampling finish before starting another request. The Space may need to wake after inactivity.',
    image: { src: '/projects/ddpm-face-generator.webp', width: 1420, height: 688, alt: 'DDPM Face Generator displaying a generated face and five denoising stages from noise to face' }, imageKind: 'screenshot', visual: 'generative',
  },
  {
    slug: 'neural-storyteller', name: 'Neural Storyteller', eyebrow: 'MULTIMODAL / IMAGE CAPTIONING',
    category: 'Computer Vision', status: 'Completed',
    description: 'A multimodal image-captioning system with ResNet-50 features and an LSTM Seq2Seq decoder.',
    detail: 'Built a Flickr30k image-to-text pipeline with visual feature extraction, greedy search and beam search (k=3). Evaluates captions with BLEU-4, precision, recall and F1, and serves interactive inference through Streamlit.',
    stack: ['PyTorch', 'ResNet-50', 'LSTM / Seq2Seq', 'BLEU-4', 'Streamlit'],
    github: 'https://github.com/Faizanyousaf140/neural-storyteller-image-captioning-seq2seq',
    demo: 'https://neural-storyteller-image-captioning-seq2seq.streamlit.app/',
    demoLabel: 'Captioning demo',
    demoNote: 'Streamlit may show an inactivity screen. Select “Yes, get this app back up!” and allow the model to load.',
    article: 'https://medium.com/@f223875/neural-storyteller-image-captioning-with-seq2seq-resnet50-lstm-bfd486146d8d',
    evaluation: { value: 'Beam BLEU-4: 0.1648', detail: 'Repository-reported Flickr30k results: greedy BLEU-4 0.1493; beam search (k=3) precision 0.5859, recall 0.1546 and F1 0.2446.', url: 'https://github.com/Faizanyousaf140/neural-storyteller-image-captioning-seq2seq/blob/main/README.md' },
    image: { src: '/projects/neural-storyteller.webp', width: 1600, height: 620, alt: 'Neural Storyteller Streamlit interface with image upload, greedy and beam decoding controls, and its loaded model status' }, imageKind: 'screenshot',
    sample: { image: { src: '/projects/neural-storyteller-example.webp', width: 617, height: 519, alt: 'Owner-supplied beam-search caption example for a brown and white dog running through a field' }, caption: 'Owner-supplied beam-search (k=3) example from the project write-up.' },
    visual: 'vision',
  },
  {
    slug: 'masked-autoencoder', name: 'Masked Autoencoder / ViT', eyebrow: 'SELF-SUPERVISED / VISION',
    category: 'Computer Vision', status: 'Completed',
    description: 'Self-supervised visual representation learning by reconstructing masked image patches.',
    detail: 'A PyTorch MAE on TinyImageNet with an asymmetric ViT encoder–decoder, 16 × 16 patches and 75% masking. Trains with masked-patch MSE and mixed precision; the interface compares the original, masked input and reconstruction, with per-image PSNR/SSIM.',
    stack: ['PyTorch', 'Vision Transformers', 'MAE', 'TinyImageNet'],
    github: 'https://github.com/Faizanyousaf140/mae-vit-self-supervised-image-representation',
    demo: 'https://faizan11112-ddpm-face-generator.hf.space/mae/',
    demoLabel: 'MAE reconstruction demo',
    demoNote: 'Uses the supplied epoch-28 checkpoint. PSNR and SSIM describe a single image visualization, not a dataset benchmark.',
    article: 'https://medium.com/@faizanyousaf140/seeing-the-unseen-learning-image-representations-with-masked-autoencoders-90c458ae155f',
    image: { src: '/projects/mae-vit-reconstruction.webp', width: 1600, height: 694, alt: 'MAE and ViT application displaying an original cricket photograph, 75 percent masked patches, reconstructed image and per-image metrics' }, imageKind: 'screenshot', visual: 'vision',
  },
  {
    slug: 'urdu-roman-translation', name: 'Urdu → Roman Urdu Translation', eyebrow: 'NLP / SEQUENCE MODELING',
    category: 'NLP', status: 'Completed', attribution: 'Adapted academic study · forked repository',
    description: 'A poetry-focused translation study with a BiLSTM encoder–decoder and attention.',
    detail: 'An adapted/forked project exploring Bahdanau attention, character-level tokenization and a Streamlit translation interface using the Rekhta poetry dataset. Original repository attribution is retained on GitHub.',
    stack: ['PyTorch', 'BiLSTM', 'Bahdanau Attention', 'Streamlit'],
    github: 'https://github.com/Faizanyousaf140/Neural-Machine-Translation-Urdu-to-Roman-Urdu',
    image: { src: '/projects/urdu-translation.webp', width: 1200, height: 800 }, imageKind: 'illustration', visual: 'nlp',
  },
  {
    slug: 'loan-approval-predictor', name: 'Loan Approval Predictor', eyebrow: 'APPLIED ML / CLASSIFICATION',
    category: 'AI / ML', status: 'Completed', selected: true,
    description: 'A tabular ML workflow from data preparation to an interactive prediction interface.',
    detail: 'Handles missing values, encodes features and compares scikit-learn classifiers with cross-validation and hyperparameter search; includes Streamlit and CLI prediction interfaces.',
    stack: ['Python', 'Pandas', 'Scikit-learn', 'Streamlit'],
    github: 'https://github.com/Faizanyousaf140/Loan-Approval-Predictor-App',
    article: 'https://medium.com/@faizanyousaf140/from-data-to-decisions-building-a-loan-approval-predictor-with-machine-learning-streamlit-dcc9f1d0d4a6',
    image: { src: '/projects/loan-approval.webp', width: 1400, height: 933 }, imageKind: 'illustration', visual: 'triage',
  },
  {
    slug: 'matacs', name: 'MATACS Proposal Triage', eyebrow: 'DECISION SUPPORT',
    category: 'AI / ML', status: 'Completed',
    description: 'An explainable prototype for criteria-based proposal review.',
    detail: 'Configurable scoring, traceable reasons and human-review checkpoints, with a tested Python prototype for a defined triage challenge.',
    stack: ['Python', 'Rule-based Scoring', 'Testing'],
    github: 'https://github.com/Faizanyousaf140/matacs-th-2026-02', visual: 'triage',
  },
  {
    slug: 'agentqa-cloud', name: 'AgentQA Cloud', eyebrow: 'QA / TEST AUTOMATION',
    category: 'Testing', status: 'In development',
    description: 'Extracts requirements from documents, drafts test cases and runs approved checks against a bundled demo application.',
    detail: 'Phases 1, 2A–2C and 3 run locally in Docker Compose. Reviewers can trace requirements to source passages, approve a pytest or Playwright check, and inspect logs and screenshots. Local verification passed 181 backend and 11 browser tests. Live-model evaluation, AWS validation and a hosted CI run are pending.',
    stack: ['Django REST', 'Next.js', 'TypeScript', 'PostgreSQL', 'pytest'],
    github: 'https://github.com/Faizanyousaf140/agentqa-cloud', visual: 'agent',
  },
];

export interface Experience {
  position: string; organization: string; when: string; kind: string; summary: string; details: string[];
  focus?: string;
  organizationDescription?: string;
  logo?: string;
  organizationUrl?: string;
  authorUrl?: string;
  models?: string[];
  certificate?: { label: string; image: string };
}

export const deaimerAuthorUrl = 'https://www.deaimer.com/research/authors/R4hfwaXF3QV1o3Lc7g1n';

export const experience: Experience[] = [
  {
    position: profile.jobTitle, organization: 'Deaimer', when: 'Jul 2026 — Present', kind: 'Full-time · On-site',
    focus: 'LLM Evaluation & Agent Harnesses',
    organizationDescription: 'AI research lab building reinforcement-learning environments, coding-agent benchmarks and evaluation datasets.',
    logo: '/companies/deaimer.png', organizationUrl: 'https://www.deaimer.com/', authorUrl: deaimerAuthorUrl,
    summary: 'Contribute coding tasks and evaluation harnesses to frontier LLM training and evaluation workflows, working across autonomous agents, benchmarks and reliable task environments.',
    models: ['GPT-6 Astra', 'GPT-5.6 Sol', 'Claude Opus 5', 'Claude Opus 5.5', 'Claude Sonnet 5.5'],
    details: [
      'Design coding-agent tasks and acceptance criteria across Python, JavaScript and SQL.',
      'Build Docker/Linux test harnesses, reference solutions and automated verifiers.',
      'Work with GPT and Claude models, Codex and Claude Code on agent workflows, tool calling, debugging and failure analysis.',
      'Investigate model-generated defects, edge cases and regressions with reproducible evidence.',
      'Write research perspectives on AI oversight, multi-agent coordination, world-model reliability and post-quantum cryptography.',
    ],
  },
  {
    position: 'Teaching Assistant', organization: 'FAST-NUCES', when: 'Jan 2025 — Jun 2026', kind: 'Part-time',
    summary: 'Supported four courses part-time across algorithms, networks and web development, including during the 2025 internships.',
    details: [
      'Helped students debug assignments and understand data structures, algorithms and web programming.',
      'Supported Computer Networks and Computer Networks Lab activities and assessment.',
    ],
  },
  {
    position: 'AI / Software Engineering Intern', organization: 'Digital Genei', when: 'Jul — Aug 2025', kind: 'On-site',
    summary: 'Built components for a searchable meeting intelligence application. Skillify Zone and teaching assistant work ran concurrently on a part-time basis.',
    details: ['Integrated Whisper transcription, NLP summarization and FAISS-based semantic retrieval with Python REST endpoints.'],
    certificate: { label: 'View experience letter · 1 Jul–10 Aug 2025', image: '/certificates/digital-genei-internship.webp' },
  },
  {
    position: 'Machine Learning Intern', organization: 'Skillify Zone', when: 'Jul — Aug 2025', kind: 'Remote · Part-time',
    summary: 'Developed and evaluated a loan-approval prediction workflow during a part-time internship, concurrent with Digital Genei and teaching assistant work.',
    details: ['Prepared tabular data, trained scikit-learn classifiers and presented results with a Streamlit interface.'],
    certificate: { label: 'View internship certificate · 10 Jul–10 Aug 2025', image: '/certificates/skillify-zone-internship.webp' },
  },
];

export const research = [
  {
    slug: 'beyond-self-play',
    title: 'Beyond Self-Play: Can Reinforcement-Learning Agents Coordinate with Teammates They Have Never Met?',
    topic: 'Cooperative Multi-Agent RL', date: '2026-11-26',
    description: 'Partner generalization, changing team composition and coordination conventions, with a proposed Partner-Shift Stress Test for cooperative multi-agent RL.',
    url: 'https://www.deaimer.com/research/beyond-self-play-can-reinforcement-learning-agents-coordinat-3b925580',
    image: '/research/beyond-self-play.webp',
  },
  {
    slug: 'quantum-migration',
    title: 'The Quantum Migration Problem: Can the World Replace Its Cryptography Before It Becomes Obsolete?',
    topic: 'Security & Cryptography', date: '2026-11-03',
    description: 'Post-quantum migration, cryptographic agility and hybrid protocols, with a proposed framework for assessing readiness.',
    url: 'https://www.deaimer.com/research/the-quantum-migration-problem-can-the-world-replace-its-cryp-41fc3427',
    image: '/research/quantum-migration.webp',
  },
  {
    slug: 'physics-gap',
    title: 'The Physics Gap: Can Generative World Models Become Trustworthy Training Environments for AI Agents?',
    topic: 'RL Environments', date: '2026-11-02',
    description: 'Failure fidelity, action-conditioned world models and sim-to-real transfer, with a proposed evaluation framework for RL environments.',
    url: 'https://www.deaimer.com/research/the-physics-gap-can-generative-world-models-become-trustwort-66e4da63',
    image: '/research/physics-gap.webp',
  },
  {
    slug: 'agi-oversight',
    title: 'The Race Toward AGI: Can Human Oversight Keep Pace with Autonomous AI?',
    topic: 'AI Safety & Ethics', date: '2026-10-21',
    description: 'The gap between growing AI autonomy, effective human oversight and accountability for real-world decisions.',
    url: 'https://www.deaimer.com/research/the-race-with-no-finish-line-f6364920',
    image: '/research/agi-oversight.webp',
  },
];

export const mediumWriting = [
  {
    slug: 'seeing-the-unseen',
    title: 'Seeing the Unseen: Learning Image Representations with Masked Autoencoders',
    topic: 'Self-supervised learning', date: '2026-03-10',
    description: 'Masked image reconstruction with an asymmetric Vision Transformer encoder–decoder, patch masking and a visual comparison interface.',
    url: 'https://medium.com/@faizanyousaf140/seeing-the-unseen-learning-image-representations-with-masked-autoencoders-90c458ae155f',
  },
  {
    slug: 'loan-approval-writeup',
    title: 'From Data to Decisions: Building a Loan Approval Predictor with Machine Learning & Streamlit',
    topic: 'Applied machine learning', date: '2025-07-18',
    description: 'Data preparation, classifier comparison and deployment through Streamlit and command-line prediction interfaces.',
    url: 'https://medium.com/@faizanyousaf140/from-data-to-decisions-building-a-loan-approval-predictor-with-machine-learning-streamlit-dcc9f1d0d4a6',
  },
  {
    slug: 'mall-customer-segmentation',
    title: 'Mall Customer Segmentation using K-Means Clustering — A Complete Hands-On Guide with Business Insights',
    topic: 'Unsupervised learning', date: '2025-07-17',
    description: 'Feature scaling, cluster selection with elbow and silhouette scores, PCA visualization and interpretation of customer segments.',
    url: 'https://medium.com/@faizanyousaf140/%EF%B8%8F-mall-customer-segmentation-using-k-means-clustering-a-complete-hands-on-guide-with-business-7ceaa0e2908b',
  },
  {
    slug: 'student-performance',
    title: 'Predicting Student Performance Using Machine Learning: A Visual & Interactive Approach',
    topic: 'Classification & interpretation', date: '2025-07-15',
    description: 'Logistic-regression and decision-tree baselines, exploratory visuals and interpretable evaluation on a student-performance dataset.',
    url: 'https://medium.com/@faizanyousaf140/predicting-student-performance-using-machine-learning-a-visual-interactive-approach-aac8ef785b16',
  },
  {
    slug: 'superstore-sales',
    title: 'What I Learned from Analyzing Superstore Sales Data',
    topic: 'Exploratory data analysis', date: '2025-07-13',
    description: 'Lessons from exploring retail sales data and communicating business patterns through visual summaries.',
    url: 'https://medium.com/@faizanyousaf140/%EF%B8%8F-what-i-learned-from-analyzing-superstore-sales-data-0d1696d5f794',
  },
];

export const skills = [
  { title: 'Frontend engineering', tags: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS'] },
  { title: 'Backend & systems', tags: ['Python', 'Django REST', 'FastAPI', 'Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'MongoDB'] },
  { title: 'AI/ML & NLP', tags: ['PyTorch', 'Scikit-learn', 'Transformers', 'BERT', 'T5 / BART', 'Whisper', 'GANs', 'Diffusion'] },
  { title: 'GenAI & LLM engineering', tags: ['RAG', 'FAISS', 'Hugging Face', 'Qwen2-VL', 'QLoRA / PEFT', 'Tool Calling'] },
  { title: 'Agent tools & evaluation', tags: ['GPT', 'Claude', 'Codex', 'Claude Code', 'Evaluation Harnesses', 'Tool Calling', 'Coding-task Design'] },
  { title: 'Testing & delivery', tags: ['Docker', 'Linux', 'pytest', 'Git', 'Jenkins', 'API Testing'] },
];

export interface Recognition {
  slug: string;
  title: string;
  organization: string;
  month: string;
  dateLabel: string;
  description: string;
  image: PortfolioImage;
  sourceUrl: string;
  repostUrl?: string;
}

export const recognitions: Recognition[] = [
  {
    slug: 'deaimer-employee-of-the-month-november-2026',
    title: 'Employee of the Month',
    organization: 'Deaimer',
    month: '2026-11',
    dateLabel: 'November 2026',
    description: 'Recognized for engineering quality, consistent delivery, and contributions to software engineering and AI evaluation at Deaimer.',
    image: { src: '/recognition/deaimer-employee-of-the-month-november-2026.webp', width: 800, height: 800, alt: 'Deaimer Employee of the Month announcement featuring Faizan Yousaf and recognizing his software engineering and AI evaluation contributions' },
    sourceUrl: 'https://www.linkedin.com/posts/deaimer_employeeofthemonth-teamdeaimer-employeerecognition-activity-7534147411213115392-8WQa',
  },
];

export interface Credential {
  name: string; provider: string; date: string; label: string; image: PortfolioImage; url?: string;
}

export const credentials: Credential[] = [
  { name: 'Machine Learning Specialization', provider: 'DeepLearning.AI · Stanford Online', date: 'Jul 2025', label: '3-course specialization', image: { src: '/certificates/machine-learning.webp', width: 1600, height: 1237 }, url: 'https://www.coursera.org/account/accomplishments/specialization/Q4A7R6RWXYD3' },
  { name: 'NLP with Classification and Vector Spaces', provider: 'DeepLearning.AI', date: 'Jul 2025', label: 'Course certificate', image: { src: '/certificates/nlp.webp', width: 1600, height: 1237 }, url: 'https://www.coursera.org/account/accomplishments/verify/HUZ8D8TG6S7S' },
  { name: 'AI / ML Internship Experience', provider: 'Digital Genei', date: 'Jul–Aug 2025', label: 'Experience letter · 1 Jul–10 Aug 2025', image: { src: '/certificates/digital-genei-internship.webp', width: 800, height: 1131 } },
  { name: 'Machine Learning Internship', provider: 'Skillify Zone', date: 'Jul–Aug 2025', label: 'Completion certificate · 10 Jul–10 Aug 2025', image: { src: '/certificates/skillify-zone-internship.webp', width: 800, height: 1131 } },
  { name: 'Google Prompting Essentials', provider: 'Google', date: 'Aug 2026', label: 'Certificate', image: { src: '/certificates/google-prompting.webp', width: 1600, height: 1237 }, url: 'https://www.coursera.org/account/accomplishments/specialization/Y67VK3EUY21D' },
  { name: 'Google Network Security', provider: 'Google', date: 'Aug 2026', label: 'Certificate', image: { src: '/certificates/google-network-security.webp', width: 1600, height: 1237 }, url: 'https://www.coursera.org/account/accomplishments/specialization/7G3G47ELAMCH' },
];

export const facts = [
  { value: '2026', label: 'FAST-NUCES CS graduate' },
  { value: '4', label: 'Courses as teaching assistant' },
  { value: '97.7th', label: 'HEC National Skills Competency Test percentile' },
];
