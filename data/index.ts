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
    des: "Built a hybrid-retrieval pipeline (FAISS + BM25 + Sentence Transformers) over 5,000+ research documents, with cross-encoder re-ranking behind a FastAPI service to reduce hallucinations and improve answer relevance.",
    img: "/rag_architecture_system.png",
    iconLists: ["FastAPI", "LangChain", "FAISS", "BM25"],
    link: "https://github.com/ISHANSHIRODE01/AI-Knowledge-Assistant-RAG-System-",
    liveLink: "https://ai-knowledge-assistant-rag.onrender.com/",
    githubLink: "https://github.com/ISHANSHIRODE01/AI-Knowledge-Assistant-RAG-System-",
    metrics: [
      { label: "Documents", value: "5,000+" },
      { label: "Retrieval", value: "Hybrid search" },
    ],
    caseStudy: {
      overview: {
        summary: "Built a hybrid-retrieval pipeline (FAISS + BM25 + Sentence Transformers) over 5,000+ research documents, with cross-encoder re-ranking behind a FastAPI service to reduce hallucinations and improve answer relevance.",
        problem: "When a researcher asks about a paper, a plausible answer is only useful if they can check it against the source.",
        businessContext: "Large research document collections are hard to search manually without missing relevant context.",
        technicalContext: "I built a FastAPI service that searches both exact terms and related concepts, then streams answers with references to the original papers.",
      },
      architecture: {
        visualPipeline: "Research Documents → Sentence Transformers → FAISS + BM25 → Cross-Encoder Re-Ranking → FastAPI",
        componentBreakdown: [
          "Retrieval Layer: Hybrid retrieval using FAISS, BM25, and Sentence Transformers over 5,000+ research documents.",
          "Re-Ranking Layer: Cross-encoder re-ranking to improve answer relevance and reduce hallucinations.",
          "API Layer: FastAPI service orchestrated with LangChain.",
        ],
        dataFlow: [
          "5,000+ research documents are indexed into FAISS and BM25.",
          "User queries retrieve candidate chunks from both FAISS and BM25.",
          "A cross-encoder scores the matches. The best passages go to Llama 3 and the API streams the answer with paper titles and IDs.",
        ],
        infrastructure: {
          models: "Sentence Transformers, Cross-Encoder",
          databases: "FAISS",
          caching: "None",
          apis: "FastAPI",
        },
      },
      challenges: [
        "Balancing semantic recall with exact keyword matching across 5,000+ research documents.",
        "Reducing hallucinations by filtering out low-relevance retrieved chunks before generation.",
      ],
      technicalDecisions: [
        {
          decision: "Hybrid Search (FAISS + BM25)",
          rationale: "Combining dense retrieval (FAISS + Sentence Transformers) with sparse keyword retrieval (BM25) captures both semantic meaning and exact terms.",
        },
        {
          decision: "Cross-Encoder Re-Ranking",
          rationale: "Scoring every passage against a question is costly. I run the cross-encoder only on the shortlist from the two indexes.",
        },
      ],
      implementation: {
        backend: "Python, FastAPI",
        frontend: "N/A",
        infrastructure: "FastAPI service",
        aiPipeline: "LangChain, FAISS, BM25, Sentence Transformers, Cross-Encoder re-ranking",
      },
      results: [
        {
          metric: "Corpus Size",
          value: "5,000+",
          context: "Research documents indexed in the hybrid pipeline.",
        },
        {
          metric: "Retrieval",
          value: "Hybrid",
          context: "FAISS + BM25 with cross-encoder re-ranking.",
        },
      ],
      lessonsLearned: [
        "Hybrid retrieval (FAISS + BM25) handles technical terminology better than dense vector search alone.",
        "Cross-encoder re-ranking improves answer relevance and helps reduce hallucinations.",
      ],
      futureImprovements: [],
      recruiterTakeaways: {
        aiEngineer: "Demonstrates hybrid RAG retrieval (FAISS + BM25 + Sentence Transformers) with cross-encoder re-ranking.",
        mlEngineer: "Applies dense/sparse retrieval and cross-encoder re-ranking to reduce hallucinations.",
        startupFounder: "Addresses document search and hallucination reduction over 5,000+ research documents.",
        softwareEngineer: "Exposes the retrieval and re-ranking pipeline behind a FastAPI service.",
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
