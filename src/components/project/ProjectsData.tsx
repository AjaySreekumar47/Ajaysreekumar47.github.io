import { Project } from "./ProjectCard";

export const projects: Project[] = [
  {
    title: "Library Contents Claim Agent",
    description: "Built a voice-and-camera prototype that turns shelf footage into a reviewable, evidence-linked inventory for a library contents claim.",
    tags: ["Multimodal AI", "Inventory", "Evidence Capture"],
    achievements: [
      "Captures shelf images and accepts spoken corrections",
      "Links inventory entries to supporting evidence",
      "Exports a structured claim packet for review",
    ],
    githubUrl: "https://github.com/AjaySreekumar47/library-claim",
    technologies: ["Gemini Live", "Python", "FastAPI", "SQLite"],
    featured: true,
  },
  {
    title: "🚀 AI-Driven Co-Pilot for OML: Revolutionizing Systems Engineering at NASA JPL",
    description: "Developed an AI-driven coding Copilot using open-source LLMs and the LangChain framework, improving code generation accuracy by 90% and reducing inference latency by 80%.",
    shortDescription: "Developed an AI-driven coding Copilot using open-source LLMs and the LangChain framework, improving code generation accuracy by 90% and reducing inference latency by 80%. Leveraged advanced NLP techniques, retrieval-augmented generation (RAG), and custom VS Code tooling to enhance developer productivity and model performance.",
    fullDescription: `As a Machine Learning Researcher at the University of Arizona in collaboration with NASA Jet Propulsion Laboratory and BAE Systems, I spearheaded the development of an AI-powered coding Copilot that significantly enhances developer productivity and code quality using open-source large language models.

Key Contributions:

• AI-Driven Code Generation Copilot: Designed and deployed a domain-specific coding assistant using open-source LLMs (7B–13B parameters) orchestrated via the LangChain framework. Achieved a 90% increase in code generation accuracy through context-aware prompting and dynamic model chaining.

• Retrieval-Augmented Generation (RAG) Pipeline: Architected a custom RAG system leveraging Tiktoken BPE tokenization and L5-large Sentence Transformers (768-dimensional). Introduced cosine similarity thresholding for high-precision retrieval, boosting domain-specific relevance by 60%.

• Inference Optimization: Applied advanced data preprocessing techniques such as token normalization, dynamic chunking, and n-gram extraction. These optimizations reduced model inference latency from 3.8s to 0.74s, enabling near real-time performance.

• Syntactic and Semantic Validation: Developed a custom validation framework using Pydantic schemas and EBNF-based grammar rules compiled with Lark parsers, ensuring 100% syntactic compliance for generated code snippets.

• Developer Tooling: Built a VS Code plugin that integrates the Copilot as an inline assistant for developers. This tool enhances developer productivity by over 30 hours per month through intelligent code suggestions and auto-corrections.

• Few-Shot Fine-Tuning: Conducted low-resource fine-tuning of LLMs using curated domain-specific examples, improving grammar adherence and code reliability under limited annotated data conditions.

Impact:
This project demonstrates how tailored LLM architectures and optimized pipelines can be integrated into developer workflows, significantly advancing productivity, accuracy, and real-time usability in mission-critical environments like aerospace and defense.`,
    imageUrl: "/lovable-uploads/7f3a93c9-f007-4606-a745-d2c2dbebd44b.png",
    tags: ["Machine Learning", "LLM", "RAG", "NLP"],
    achievements: ["90% increase in code generation accuracy", "80% reduction in inference latency", "30+ hours saved per month"],
    githubUrl: "https://github.com/AjaySreekumar47/OML-Copilot",
    demoUrl: "https://colab.research.google.com/drive/1yEh3t6-C3XvQSfJzBXCoco59BYSHuAZo",
    technologies: ["LangChain", "PyTorch", "Sentence Transformers", "VS Code Extension API", "Pydantic", "Lark"],
    featured: true,
    organization: "NASA Jet Propulsion Laboratory",
    period: "Jan 2025 – May 2025",
  },
  {
    title: "🔬 From LLMs to Vision Transformers: Enhancing Code Generation and Multi-Modal Time Series Predictions with Advanced Models",
    description: "Built uncertainty quantification techniques and multi-modal foundation models to enhance code translation and scientific data processing.",
    shortDescription: "Built uncertainty quantification techniques and multi-modal foundation models to enhance code translation and scientific data processing. Improved Fortran-to-C++ translation accuracy by 30–42% and boosted time-series forecasting by 20% using Vision Transformers and ML evaluation frameworks.",
    fullDescription: `As a Data Science Research Intern at Los Alamos National Laboratory, I contributed to advancing large language model operations (LLMOps) and scientific data understanding by designing high-precision modeling tools and evaluation frameworks.

Key Contributions:

• Uncertainty Quantification (UQ) for LLMs: Developed statistical modeling and parameter tuning techniques for LLM-assisted Fortran-to-C++ translation, improving translation accuracy by 30% through rigorous UQ strategies.

• ML Evaluation Framework: Designed a comprehensive benchmarking suite for 12 open-source LLMs (7B–34B) using stratified sampling and CodeBLEU metrics, enabling detailed performance comparison across models.

• Reinforcement Learning with Feedback Loop: Engineered an agentic feedback system integrating compiler diagnostics with semantic similarity scores, which implemented a reinforcement learning loop, achieving 42% performance uplift over baseline translation systems.

• Multi-Modal Scientific Modeling: Developed foundation models combining computer vision and predictive ML for scientific datasets. Fine-tuned Vision Transformers (ViT) in PyTorch and TensorFlow, improving time-series image forecasting accuracy by 20%.

• Large-Scale Data Handling: Managed and processed 500+ datasets using Python (pandas, NumPy) and SQL, implementing scalable feature engineering and cleaning workflows for downstream model readiness.

• Research Publication: Co-authored a paper titled "LLM-Assisted Translation of Legacy FORTRAN Code to C++" presented at AISD NAACL 2025, recognized for innovation in LLM application to scientific codebases.

• Visualization Suite: Created interactive, multi-dimensional plots using t-SNE and UMAP to map error patterns across 5,000+ code samples, helping identify key performance bottlenecks and trends.

Impact:
This internship showcased how domain-aligned LLMs, reinforcement learning, and visual analytics can be combined to enhance scientific computation and legacy code translation at scale.`,
    imageUrl: "https://uala-agent.github.io/static/images/uala_framework.png",
    tags: ["LLMOps", "Scientific Computing", "Uncertainty Quantification", "Computer Vision"],
    achievements: ["30-42% improved code translation", "20% better time-series forecasting", "Published paper at AISD NAACL 2025"],
    githubUrl: "https://github.com/AjaySreekumar47/uncertainty-quantification-for-code-translation",
    technologies: ["Python", "PyTorch", "TensorFlow", "Vision Transformers", "Reinforcement Learning", "SQL"],
    featured: true,
    organization: "Los Alamos National Laboratory",
    period: "May 2024 – Aug 2024",
  },
  {
    title: "CPU LLM Inference Engine",
    description: "Built a standalone C++17 GPT-2 Small inference runtime from checkpoint loading through autoregressive decoding, with numerical parity checks and KV-cached generation.",
    shortDescription: "A from-scratch C++17 inference runtime for GPT-2 Small with native byte-level BPE, Safetensors loading, transformer forward pass, greedy decoding, KV caching, and reproducible performance benchmarks.",
    fullDescription: `Built and published a standalone CPU inference runtime for GPT-2 Small (124M parameters) that runs without Python or PyTorch after build and local asset setup.

Key Contributions:

• Implemented a validated FP32 Safetensors loader, native GPT-2 byte-level BPE tokenizer, embeddings, packed QKV projections, causal attention, residual connections, GELU feed-forward layers, normalization, and vocabulary projection.

• Added deterministic greedy autoregressive generation with request-local per-layer KV caching, prompt prefill, and incremental single-token decode.

• Verified tokenizer IDs against Hugging Face Transformers and compared all 50,257 logits with PyTorch FP32 across six cases; maximum absolute error was 0.000267029 with matching top-five token IDs.

• Benchmarked cached and uncached generation across 16, 64, and 256-token prompts. At 256 input tokens, cached generation reduced median latency from 34.476s to 2.675s, a 12.9× improvement.

• Optimized dense projection work while preserving FP32 accumulation order, reducing median latency by 37.9–41.4% uncached and 16.3–34.2% cached versus pre-optimization baselines.

Impact:
Demonstrates systems-level understanding of transformer inference, numerical validation, performance engineering, memory behavior, and reproducible benchmarking rather than treating LLMs as black-box APIs.`,
    tags: ["LLM Systems", "Inference", "Performance Engineering", "C++"],
    achievements: [
      "PyTorch parity across all 50,257 logits with 0.000267 max absolute error",
      "12.9× cached-vs-uncached generation speedup at 256 input tokens",
      "Up to 41.4% median latency reduction from CPU projection optimization",
    ],
    githubUrl: "https://github.com/AjaySreekumar47/CPU-LLM-Inference-Engine",
    technologies: ["C++17", "CMake", "GPT-2", "Safetensors", "KV Cache", "PyTorch", "Hugging Face"],
    organization: "Independent Engineering Project",
  },
  {
    title: "Sandboxed Code Runner",
    description: "Built a Linux/Docker execution sandbox for agent-generated Python with filesystem and network isolation, cgroup v2 limits, bounded output, recovery, and reproducible benchmarking.",
    shortDescription: "A production-minded execution layer for running agent-generated Python under explicit filesystem, network, CPU, memory, process, timeout, output, cleanup, and recovery policies.",
    fullDescription: `Built and published a Linux Docker runner for executing agent-generated Python under a fixed, testable security and resource policy.

Key Contributions:

• Pinned Python 3.12-slim by image digest and enforced a read-only root filesystem, private input copies, bounded tmpfs scratch, no external networking, non-root execution, dropped capabilities, no-new-privileges, and Docker's default seccomp filter.

• Applied cgroup v2 limits of 0.5 CPU, 128 MiB memory, no container swap, and a 64-task ceiling.

• Implemented monotonic execution deadlines, bounded stdout/stderr capture, cleanup grace periods, durable job records, exact container ownership labels, advisory locking, and interrupted-job recovery.

• Verified the system on a fresh Ubuntu Server 24.04.4 QEMU/WHPX VM with Docker Engine 29.10.2 and cgroup v2. Passed 31 local tests, repeated preflights, live isolation checks, resource-limit checks, interruption tests, and recovery validation.

• Benchmarked the normal CLI on both QEMU/WHPX and WSL 2 with warmups and 30 timed serial runs per workload/backend, recording startup, execution, cleanup, and end-to-end latency.

Impact:
Provides the kind of guarded execution boundary needed when AI agents generate code that must run predictably, observably, and with constrained access to host resources.`,
    tags: ["Agent Infrastructure", "Sandboxing", "Linux", "Reliability"],
    achievements: [
      "Validated filesystem, network, PID, seccomp, CPU, memory, and task isolation",
      "31 local tests plus repeated live preflight and recovery checks",
      "Cross-environment latency benchmarks on QEMU/WHPX and WSL 2",
    ],
    githubUrl: "https://github.com/AjaySreekumar47/Sandboxed-Code-Runner",
    technologies: ["Python 3.12", "Docker", "Linux", "cgroup v2", "seccomp", "QEMU", "WSL 2"],
    organization: "Independent Engineering Project",
  },
  {
    title: "Agent Evaluation and Replay Harness",
    description: "Built a Python harness that independently grades coding agents, replays recorded model responses while rerunning local tools, and compares prompt changes across matched tasks.",
    tags: ["Agent Evaluation", "Deterministic Replay", "Regression Testing"],
    achievements: [
      "Verified 25 benchmark tasks against 100 reference grades and passed 84 offline tests",
      "Matched all 19 stable replay events and reproduced a shipping regression",
      "Ran six live Ollama attempts across three paired tasks. Both prompts passed all three tasks",
    ],
    githubUrl: "https://github.com/AjaySreekumar47/Agent-Evaluation-and-Replay-Harness",
    technologies: ["Python 3.12", "JSONL", "Ollama", "Qwen3"],
    organization: "Independent Engineering Project",
    period: "December 2026",
  },
  {
    title: "Framework-Free Coding Agent",
    description: "Built a Python coding agent that reproduces pricing bugs in disposable fixtures, applies scoped patches, and verifies each fix against the final source.",
    tags: ["Coding Agents", "Tool Calling", "Verification"],
    achievements: [
      "Verified two live Ollama repairs and passed 24 deterministic tests from a clean checkout",
      "Used direct model HTTP with scoped file tools and allowlisted test commands",
      "Recorded tool calls, the code diff, and test results tied to the final source snapshot",
    ],
    githubUrl: "https://github.com/AjaySreekumar47/framework-free-coding-agent",
    technologies: ["Python 3.12", "Ollama", "Qwen3", "Responses API", "unittest"],
    organization: "Independent Engineering Project",
    period: "December 2026",
  },
  {
    title: "Scientific Document AI + Knowledge Graph",
    description: "Built an end-to-end scientific document intelligence pipeline that converts PDFs into provenance-linked structured data and RDF knowledge graphs exposed through FastAPI and SPARQL.",
    shortDescription: "Layout-aware PDF extraction, schema-validated structured data, figure/table asset preservation, RDF graph construction, GraphDB ingestion, SPARQL querying, and API-based serving in one reproducible pipeline.",
    fullDescription: `Built an end-to-end scientific document intelligence system that turns unstructured research PDFs into structured, queryable knowledge graphs while preserving page-level provenance.

Key Contributions:

• Implemented layout-aware extraction for text blocks, headings, captions, figures, and tables using PyMuPDF geometric parsing, OCR fallback, and table extraction.

• Normalized extracted content into schema-validated JSON with page indexes, normalized bounding boxes, extraction metadata, and deterministic identifiers.

• Converted structured documents into RDF with RDFLib and ingested each document as a named graph in GraphDB for entity-centric SPARQL querying.

• Preserved cropped figure and table assets and linked graph entities back to exact document regions, enabling graph-to-source traceability and explainable retrieval.

• Exposed extraction, RDF generation, ingestion, SPARQL, figure, and table endpoints through FastAPI; containerized GraphDB with Docker Compose and added CI validation with GitHub Actions and Ruff.

Impact:
Shows end-to-end applied AI/data-product engineering across document ingestion, structured extraction, provenance, APIs, graph infrastructure, containerization, and deployment-oriented project design.`,
    tags: ["Document AI", "Knowledge Graphs", "RAG Infrastructure", "APIs"],
    achievements: [
      "End-to-end PDF → structured JSON → RDF → GraphDB pipeline",
      "Region-level provenance linking graph entities back to source pages and assets",
      "FastAPI serving, Dockerized GraphDB, and CI-validated project structure",
    ],
    githubUrl: "https://github.com/AjaySreekumar47/scientific-doc-ai-kg",
    technologies: ["Python", "FastAPI", "PyMuPDF", "RDFLib", "GraphDB", "SPARQL", "Docker", "GitHub Actions"],
    organization: "Independent Engineering Project",
  },
];
