import type { NavItem, GridItem, Project, Testimonial, Company, WorkExperience, SocialMedia } from '@/types';

export const navItems: NavItem[] = [
  { name: "About", link: "#about" },
  { name: "Skills", link: "#skills" },
  { name: "Projects", link: "#projects" },
  { name: "Experience", link: "#experience" },
  { name: "Contact", link: "#contact" },
];

export const gridItems: GridItem[] = [
  {
    id: 1,
    title: "Building Python backends, RAG pipelines, and AI voice agents.",
    description: "Entry-Level AI/ML Engineer",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/bento_grid_ml_pipeline.png",
    spareImg: "",
  },
  {
    id: 2,
    title: "Open to full-time AI/ML and Python backend roles",
    description: "Availability",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My Tech Stack",
    description: "Python, FastAPI, LangChain, FAISS, BM25, pytest",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Building Python backends with FastAPI and REST APIs.",
    description: "Backend Focus",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 5,
    title: "Testing and hardening AI-built systems, and improving AI voice agents.",
    description: "Current Technical Focus",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 6,
    title: "Let's connect for AI/ML and Python backend roles.",
    description: "Get in Touch",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

const rawProjects: Project[] = [
  {
    id: 1,
    title: "AI Knowledge Assistant (RAG)",
    des: "A research assistant that streams answers with clickable passage citations and says when the indexed sources lack evidence.",
    img: "/rag_architecture_system.png",
    iconLists: ["FastAPI", "React", "FAISS", "BM25"],
    link: "https://github.com/ISHANSHIRODE01/AI-Knowledge-Assistant-RAG",
    liveLink: "https://ai-knowledge-assistant-rag.onrender.com/",
    githubLink: "https://github.com/ISHANSHIRODE01/AI-Knowledge-Assistant-RAG",
    benchmarkLink: "https://github.com/ISHANSHIRODE01/AI-Knowledge-Assistant-RAG/blob/main/evaluation/SERVING_REPORT.md",
    metrics: [
      { label: "Benchmark queries", value: "48" },
      { label: "Hybrid Recall@6", value: "100%" },
    ],
    caseStudy: {
      overview: {
        summary: "I built a research assistant that combines FAISS and BM25 and streams answers with clickable evidence for each cited claim.",
        problem: "When a researcher asks about a paper, they need to be able to check the passage behind each claim and tell when the available sources fall short.",
        businessContext: "Researchers need to find relevant evidence across papers and check claims against their sources.",
        technicalContext: "I built a React and FastAPI app that links inline citations to exact indexed excerpts and their arXiv papers. It explicitly abstains when the indexed evidence is insufficient.",
      },
      architecture: {
        visualPipeline: "Paper notes and uploaded documents ? FAISS + BM25 ? Optional reranking ? Groq ? Cited stream",
        componentBreakdown: [
          "FAISS retrieves semantically similar passages and BM25 retrieves exact terms. Reciprocal rank fusion combines the rankings.",
          "The optional MiniLM cross-encoder reranks a bounded shortlist. The Render Free showcase runs the hybrid path.",
          "FastAPI checks cited passage IDs before emitting each claim. React opens the exact excerpt and paper link.",
        ],
        dataFlow: [
          "Ingestion splits papers into passages with stable IDs and publishes FAISS and BM25 together. Repeat ingestion of unchanged documents adds no duplicates.",
          "FAISS retrieves semantically similar passages, BM25 finds lexical matches, and the service fuses their ranks. An optional cross-encoder reranks the shortlist.",
          "Groq receives the labeled passages. FastAPI streams claims with valid inline citation IDs, and React links each marker to the exact excerpt and paper.",
          "When the available passages are insufficient, the assistant returns an explicit abstention.",
        ],
        infrastructure: {
          models: "MiniLM embeddings and optional cross-encoder, Groq-hosted GPT-OSS 120B",
          databases: "FAISS and in-memory BM25",
          caching: "Local Hugging Face model cache",
          apis: "FastAPI with server-sent events",
        },
      },
      challenges: [
        "Keep FAISS and BM25 consistent across new ingestion, retries, and process restarts.",
        "Make generated claims traceable to the specific passages that support them.",
      ],
      technicalDecisions: [
        {
          decision: "Verifiable citations",
          rationale: "Each passage has a stable ID. I validate that generated citation IDs resolve to the evidence supplied for that answer and expose the excerpt beside the original paper link.",
        },
        {
          decision: "Hybrid search for the hosted demo",
          rationale: "Dense and keyword search reached 100% Recall@6 at 14 ms p95 on the frozen fixture. Reranking improved nDCG@6 from 0.928 to 0.958 and took 446 ms p95, so I use hybrid retrieval on Render Free.",
        },
        {
          decision: "Atomic index publication",
          rationale: "I stage both indexes before activation. One atomic generation pointer commits the FAISS files, and the matching BM25 index becomes visible under the same lock.",
        },
      ],
      implementation: {
        backend: "Python, FastAPI",
        frontend: "React, Tailwind CSS",
        infrastructure: "Docker, Render, GitHub Actions",
        aiPipeline: "FAISS, BM25, MiniLM, optional cross-encoder, GPT-OSS 120B",
      },
      results: [
        {
          metric: "Serving benchmark",
          value: "48 labeled questions",
          context: "A frozen 19-passage corpus, including notes linked to eight arXiv papers. The suite covers terminology, paraphrases, comparisons, unanswerable questions, and a separate exact-title slice.",
        },
        {
          metric: "Hybrid retrieval",
          value: "100% Recall@6 at 14 ms p95",
          context: "Measured over 32 answerable non-title questions on the frozen showcase corpus. Recall@6 measures whether the six retrieved passages include the labeled evidence.",
        },
        {
          metric: "Generation verification",
          value: "71 completed streams",
          context: "Dense completed 39 of 40 generation cases and hybrid completed 32 of 40 before Groq quota limits. The hosted app passed separate browser checks for a cited comparison and an explicit abstention.",
        },
      ],
      lessonsLearned: [
        "Hybrid search recovered every labeled supporting passage on the fixture while keeping retrieval latency close to dense search alone.",
        "A valid citation ID makes evidence inspectable. Assessing whether the passage supports the whole claim requires a separate check.",
      ],
      futureImprovements: [
        "Expand the independently reviewed benchmark corpus and complete generation measurements for reranked retrieval.",
      ],
      recruiterTakeaways: {
        aiEngineer: "Builds citation-aware generation and evaluates it on the same paths used by the API.",
        mlEngineer: "Compares dense, hybrid, and reranked retrieval on a versioned benchmark.",
        startupFounder: "Ships a working research assistant with a browser demo and inspectable evidence.",
        softwareEngineer: "Handles atomic index publication, idempotent ingestion, and streamed API responses.",
      },
    },
  },
  {
    id: 2,
    title: "DriftGuard-ML",
    des: "I built a model monitoring dashboard and tested when to retrain a classifier on historical electricity data.",
    img: "/mlops_driftguard_system.png",
    iconLists: ["Python", "scikit-learn", "FastAPI", "PostgreSQL", "Streamlit"],
    link: "https://driftguard-ml.onrender.com/",
    liveLink: "https://driftguard-ml.onrender.com/",
    githubLink: "https://github.com/ISHANSHIRODE01/DriftGuard-ML",
    metrics: [
      { label: "Evaluation batches", value: "28" },
      { label: "Models promoted", value: "5 of 12" },
    ],
    caseStudy: {
      overview: {
        summary: "I deployed a model monitoring prototype on Render and compared three retraining strategies on the ELEC2 electricity dataset.",
        problem: "When the data changes, should a model keep running, retrain on a schedule, or wait for signs of drift? I tested all three approaches on the same 40,320 observations in chronological order.",
        businessContext: "Retraining costs time and can make performance worse. I wanted to measure when replacing the current model actually helped.",
        technicalContext: "ELEC2 asks whether the current New South Wales electricity price exceeds its previous 24-hour average. The model sees the current price. This is a classification benchmark, so these scores say nothing about forecasting future prices.",
      },
      architecture: {
        visualPipeline: "Historical batches → Drift checks → Candidate training → Two-batch comparison → Model registry",
        componentBreakdown: [
          "Streamlit dashboard and FastAPI prediction service on Render",
          "PostgreSQL model registry, signed artifacts, prediction IDs and delayed outcomes",
          "Python benchmark with scikit-learn random forests",
        ],
        dataFlow: [
          "I used the first three batches to initialize the model, then scored 28 batches of 1,440 records each. I compared five market inputs with their original and recent training distributions.",
          "The benchmark can train a candidate when at least half the inputs drift or accuracy falls more than five percentage points below validation accuracy. It uses up to six earlier batches for training.",
          "The candidate must match or beat the current model on each of two unseen batches. I also require a positive lower bound on the accuracy gain after resampling daily blocks. Five of twelve candidates passed.",
          "In the deployed app, users can preview predictions, save them and record outcomes later. FastAPI tracks accuracy by model version. Automatic retraining runs only in the historical benchmark.",
        ],
        infrastructure: {
          models: "Random forest classifiers",
          databases: "PostgreSQL",
          caching: "Verified model cached in memory",
          apis: "FastAPI",
        },
      },
      challenges: ["Recover an interrupted benchmark without losing predictions or duplicating completed batches."],
      technicalDecisions: [
        {
          decision: "Check the size of a shift",
          rationale: "A large sample can make a tiny change look statistically significant. For continuous inputs I combined a Kolmogorov–Smirnov test with a minimum population stability index of 0.10.",
        },
        {
          decision: "Recover from an interrupted deployment",
          rationale: "The first deployment stopped after 14 of 28 evaluation batches. Startup found a valid model and skipped the unfinished work. I changed it to check batch history, restore signed models from PostgreSQL and commit each batch in one transaction. The deployed run resumed at batch 17 and finished at batch 30 with model v13.",
        },
      ],
      implementation: {
        backend: "Python, FastAPI, SQLAlchemy, Alembic",
        frontend: "Streamlit",
        infrastructure: "Render and PostgreSQL",
        aiPipeline: "Random forests, drift detection and two-batch candidate evaluation",
      },
      results: [
        { metric: "Frozen model", accuracy: "69.91%", f1: "0.4527", value: "69.91% accuracy", context: "The original model stayed fixed across all 28 evaluation batches." },
        { metric: "DriftGuard", accuracy: "69.76%", f1: "0.5552", value: "69.76% accuracy", context: "Selective retraining improved positive-class F1 by 22.6% relative to the frozen model. Mean accuracy fell by 0.16 percentage points before rounding." },
        { metric: "Scheduled retraining", accuracy: "71.65%", f1: "0.6276", value: "71.65% accuracy", context: "In a follow-up run, I retrained at 12 evenly spaced points and immediately switched models. This simpler policy scored higher on both measures." },
        { metric: "Repeat the previous label", accuracy: "85.48%", f1: "0.8267", value: "85.48% accuracy", context: "This comparison assumes the previous outcome is already known. It shows how strongly adjacent labels are related." },
      ],
      lessonsLearned: [
        "Comparing the current price with the mean of the previous 48 readings reproduced every evaluated label. That rule uses price history the classifier does not receive. The experiment taught me to check how the target is defined before choosing a model.",
      ],
      futureImprovements: ["Evaluate a future target using only inputs available at prediction time."],
      recruiterTakeaways: {
        aiEngineer: "Compared simple baselines with a learned classifier.",
        mlEngineer: "Measured the trade-off between F1 and accuracy on a chronological benchmark.",
        startupFounder: "Deployed an interactive monitoring prototype with delayed outcome tracking.",
        softwareEngineer: "Recovered an interrupted run using PostgreSQL transactions and verified model archives.",
      },
    },
  },
  {
    id: 3,
    title: "AI-Powered Portfolio Platform",
    des: "Full-stack app that analyses GitHub repositories, with a RAG chatbot, JWT authentication and Redis caching; deployed on Vercel and Railway.",
    img: "/council_llm_system.png",
    iconLists: ["Next.js", "FastAPI", "LangChain", "FAISS", "Gemini", "Groq (Llama 3.1)"],
    link: "https://github.com/ISHANSHIRODE01/AI-powered-portfolio-platform",
    liveLink: "https://ishan-portfolio-web-y1w1.onrender.com/",
    githubLink: "https://github.com/ISHANSHIRODE01/AI-powered-portfolio-platform",
    metrics: [],
    caseStudy: {
      overview: {
        summary: "Full-stack app that analyses GitHub repositories, with a RAG chatbot, JWT authentication and Redis caching; deployed on Vercel and Railway.",
        problem: "A recruiter might want to know which projects use a particular tool. Reading every README to find out takes time.",
        businessContext: "A repository analyzer paired with a RAG chatbot makes technical project history easier to explore.",
        technicalContext: "I connected a Next.js dashboard to a FastAPI service that turns GitHub project data into searchable context for a chatbot.",
      },
      architecture: {
        visualPipeline: "GitHub Repositories → FastAPI + LangChain → FAISS → Gemini & Groq (Llama 3.1) → Next.js RAG Chatbot",
        componentBreakdown: [
          "Frontend: Next.js application deployed on Vercel.",
          "Backend: FastAPI service with JWT authentication and Redis caching, deployed on Railway.",
          "AI & Retrieval Layer: LangChain, FAISS, Gemini, and Groq (Llama 3.1) powering repository analysis and the RAG chatbot.",
        ],
        dataFlow: [
          "GitHub repository data is analysed and indexed into FAISS.",
          "Authenticated users (via JWT) interact with the Next.js frontend.",
          "Queries are routed through FastAPI with Redis caching and answered by the RAG chatbot using LangChain, Gemini, and Groq (Llama 3.1).",
        ],
        infrastructure: {
          models: "Gemini, Groq (Llama 3.1)",
          databases: "FAISS",
          caching: "Redis",
          apis: "FastAPI, GitHub repositories",
        },
      },
      challenges: [
        "Coordinating repository analysis, vector indexing, and RAG chat across separate frontend and backend deployments.",
        "Securing endpoints with JWT authentication and reducing repeated work with Redis caching.",
      ],
      technicalDecisions: [
        {
          decision: "Next.js + FastAPI Split",
          rationale: "I kept the retrieval code in Python and deployed the Next.js interface separately so changes to the dashboard could ship independently.",
        },
        {
          decision: "JWT Authentication & Redis Caching",
          rationale: "JWTs identify signed-in users. Redis stores repeated responses so the backend can skip redundant work.",
        },
      ],
      implementation: {
        backend: "Python, FastAPI, JWT authentication, Redis caching",
        frontend: "Next.js",
        infrastructure: "Deployed on Vercel (frontend) and Railway (backend)",
        aiPipeline: "LangChain, FAISS, Gemini, Groq (Llama 3.1)",
      },
      results: [],
      lessonsLearned: [
        "Adding Redis caching and JWT authentication alongside RAG pipelines keeps full-stack AI apps structured.",
      ],
      futureImprovements: [],
      recruiterTakeaways: {
        aiEngineer: "Demonstrates full-stack RAG chatbot integration using LangChain, FAISS, Gemini, and Groq (Llama 3.1).",
        mlEngineer: "Applies vector retrieval with FAISS inside a deployed application.",
        startupFounder: "End-to-end deployed full-stack product on Vercel and Railway.",
        softwareEngineer: "Combines Next.js, FastAPI, JWT authentication, and Redis caching.",
      },
    },
  },
];

export const projects: Project[] = rawProjects;

export const testimonials: Testimonial[] = [];

export const companies: Company[] = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
];

export const workExperience: WorkExperience[] = [
  {
    id: 1,
    title: "ConversAI Labs | AI Engineer Intern (Remote) | Sep 2026 – Oct 2026",
    desc: "• Built and tuned AI voice-agent flows (YAML configuration, prompts, Hindi/English conversation design), including a university admissions assistant and an e-commerce caller agent\n• Reviewed call transcripts to find repeated-question and flow failures, fixed agent behaviour and validated runs with inbound/outbound CSV test batches\n• Contributed PRs to an agent testing platform (FastAPI backend, React frontend), including a fix that fences cancelled improvement workers against stale sessions, covered by 15 pytest tests\n• Designed and tested an MCP server for the platform, verifying its health and authentication endpoints",
    className: "md:col-span-2",
    thumbnail: "",
  },
  {
    id: 2,
    title: "Blackhole Infiverse | Mumbai (Hybrid) | Oct 2025 – Present",
    desc: "Jr AI Engineer (Jun 2026 – Present) | AI/ML Intern (Oct 2025 – May 2026)\n\n• Worked on a rule-based task evaluation system that routes submissions through pass/fail checks, with human review before release\n• Built event-driven integrations between HR and ERP systems using REST APIs, automating alerts and cross-system workflows\n• Used AI-assisted development to build an append-only, hash-chained event journal for tamper-evident audit trails\n• Tested and hardened an AI-built evaluation platform against a 7-phase validation suite (data integrity, concurrency, deterministic replay)\n• Delivered 15+ tasks across multiple sprints",
    className: "md:col-span-2",
    thumbnail: "",
  },
  {
    id: 3,
    title: "Elfoxis Digital | SEO Intern | Apr 2025 – Jun 2025",
    desc: "• Built automated reporting dashboards to track keyword performance and website traffic trends\n• Executed data-driven SEO strategies to improve content ranking metrics\n• Generated analytics reports to support content and marketing decisions",
    className: "md:col-span-4",
    thumbnail: "",
  },
];

export const socialMedia: SocialMedia[] = [
  {
    id: 1,
    img: "/git.svg",
    link: "https://github.com/ISHANSHIRODE01",
    name: "GitHub",
  },
  {
    id: 2,
    img: "/link.svg",
    link: "https://www.linkedin.com/in/ishan-shirode-556534375/",
    name: "LinkedIn",
  },
];
