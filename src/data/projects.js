export const featured = [
    {
        id: 'sap-codepilot',
        name: 'SAPCodePilot',
        url: 'https://github.com/taha1243/sap-codepilot',
        metric: 'Multi-step manual process → single upload',
        summary:
            'LLM-powered SAP project code generation from multi-sheet BEP Excel files, with semantic validation and human-in-the-loop governance.',
        problem:
            'Creating SAP project codes from BEP (Budget Execution Plan) Excel files is manual, slow, and error-prone. Codes must follow strict business rules — a wrong mapping pollutes the ERP and downstream financial reporting.',
        solution:
            'FastAPI + GPT-4 service that ingests multi-sheet Excel, maps free-text descriptions to categories with semantic embeddings, and routes each match through two similarity thresholds: AUTO (high confidence), SUGGEST (human review), UNKNOWN (admin escalation). Approved decisions enrich the knowledge base, so accuracy compounds with usage.',
        stack: ['Python', 'FastAPI', 'Azure OpenAI', 'Embeddings', 'openpyxl'],
    },
    {
        id: 'bom-extract',
        name: 'BOMExtract',
        url: 'https://github.com/taha1243/bom-extract',
        metric: '≈ $0.01/page · hours of copy-paste → minutes',
        summary:
            'Batch pipeline turning ISO piping drawing PDFs into consolidated Bill-of-Materials Excel via Azure Document Intelligence.',
        problem:
            'Extracting Bills of Materials from ISO piping drawings is hours of copy-paste per batch, and transcription errors propagate straight into procurement.',
        solution:
            'Azure Document Intelligence (Layout) parses table structure; a JSON-driven ROI bounding-box config isolates BOM panels and title-block metadata from drawing noise. Post-processing merges split tables, tracks category headers by vertical position, joins wrapped descriptions, and applies OCR correction rules — output is one consolidated Excel per batch.',
        stack: ['Python', 'FastAPI', 'Azure Document Intelligence', 'pandas'],
    },
    {
        id: 'dedup-labse',
        name: 'DedupLaBSE',
        url: 'https://github.com/taha1243/dedup-labse',
        metric: 'F1 = 0.93 · Precision = 1.00 @ threshold 0.75',
        summary:
            'Cross-lingual duplicate complaint detection (Arabic + French) with LaBSE multilingual embeddings.',
        problem:
            'A public-sector e-complaint platform accumulates duplicates: the same issue reported in Arabic and French with completely different wording. Keyword matching fails entirely across languages.',
        solution:
            'LaBSE sentence embeddings score semantic similarity across languages — no keyword overlap needed. Decision threshold selected by a sweep on a labelled dataset, balancing recall against agent-facing false positives. Served via FastAPI for integration into the live platform.',
        stack: ['Python', 'LaBSE', 'sentence-transformers', 'FastAPI'],
    },
    {
        id: 'fabric-medallion-demo',
        name: 'Fabric Medallion Demo',
        url: 'https://github.com/taha1243/fabric-medallion-demo',
        metric: '14 DAX measures · Direct Lake model',
        summary:
            'Bronze → Silver → Gold lakehouse on Microsoft Fabric: synthetic tourism data to a Direct Lake Power BI model.',
        problem:
            'Raw heterogeneous tourism data — inconsistent regions, mixed date formats, multiple currencies — has to become trustworthy, decision-ready analytics.',
        solution:
            'Medallion pipeline on Microsoft Fabric: Bronze raw ingestion, Silver cleaning (region normalisation, multi-format date parsing, currency conversion), Gold star schema. 14 DAX measures (YTD, YoY%, occupancy proxy) wired to a Direct Lake Power BI semantic model.',
        stack: ['Microsoft Fabric', 'Medallion', 'DAX', 'Power BI', 'pyarrow'],
    },
    {
        id: 'sparkforge',
        name: 'SparkForge',
        url: 'https://github.com/taha1243/sparkforge',
        metric: '3.24× faster than pandas at 1M rows',
        summary:
            'The same BOM transformation benchmarked in pandas vs PySpark across 10k → 1M rows, with honest methodology.',
        problem:
            'A pandas document-processing pipeline works one file at a time — and hits a wall as batch sizes scale.',
        solution:
            'Identical BOM transformation implemented in pandas and PySpark, benchmarked at 10k / 100k / 1M rows with documented warmup and cold-start methodology. Crossover lands around 100k rows; Spark wins 3.24× at 1M. Numbers published as measured — no cherry-picking.',
        stack: ['PySpark', 'pandas', 'Delta Lake', 'Parquet'],
    },
]

export const wip = [
    {
        id: 'docagent-rag',
        name: 'DocAgent RAG',
        url: 'https://github.com/taha1243/docagent-rag',
        metric: 'Recall@3 = 1.00 · MRR = 0.975',
        summary:
            'RAG assistant for technical engineering documents with citation-grounded answers.',
        problem:
            'Teams answer questions by opening documents one by one. A RAG layer over the extraction pipeline lets them query the whole archive — but only if answers are grounded and verifiable.',
        solution:
            'Paragraph-aware chunker preserves document structure; chunks embedded into pgvector for retrieval; GPT-4 synthesises answers with inline citations back to source passages. Retrieval quality evaluated on 20 labelled questions across 6 synthetic technical documents.',
        stack: ['FastAPI', 'pgvector', 'sentence-transformers', 'Azure OpenAI'],
    },
    {
        id: 'flowops-ai',
        name: 'FlowOps AI',
        url: 'https://github.com/taha1243/flowops-ai',
        metric: '3-agent pipeline · AUTO / SUGGEST / UNKNOWN routing',
        flagship: true,
        summary:
            'Flagship: agentic document-to-ERP pipeline with confidence routing and a human-in-the-loop review queue.',
        problem:
            'Enterprises lose effort in the gap between documents arriving and systems being updated — extract, validate, classify, enter are all separate manual jobs.',
        solution:
            'ExtractionAgent → ValidationAgent → ActionAgent orchestrated with confidence-based routing (AUTO / SUGGEST / UNKNOWN), a HITL review queue for low-confidence decisions, and structured decision logging for observability. Every pattern is generalised from a prior production system — architectural ambition backed by shipped components.',
        stack: ['Python', 'FastAPI', 'Embeddings', 'Azure OpenAI', 'Azure Document Intelligence', 'Docker'],
    },
]

export const links = {
    github: 'https://github.com/taha1243',
    linkedin: 'https://www.linkedin.com/in/taha-elmarzouki-945b33282/',
    email: 'elmarzoukie@gmail.com',
}

// CV download buttons render only when a path is set (files in public/cv/).
export const cv = {
    en: './cv/TAHA_ELMARZOUKI_CV_EN.pdf',
    fr: './cv/TAHA_ELMARZOUKI_CV_FRANCAIS.pdf',
}

export const stackGroups = [
    { label: 'Core', items: ['Python', 'FastAPI', 'Pydantic'] },
    { label: 'Azure & AI', items: ['Azure', 'Azure OpenAI', 'Azure Document Intelligence'] },
    { label: 'Analytics', items: ['Microsoft Fabric', 'Medallion Architecture', 'DAX', 'Power BI'] },
    { label: 'Big Data', items: ['Apache Spark', 'Delta Lake', 'pandas'] },
    { label: 'LLM & Retrieval', items: ['LLMs', 'Embeddings', 'RAG', 'pgvector', 'sentence-transformers'] },
    { label: 'Infrastructure', items: ['Docker', 'PostgreSQL'] },
]
