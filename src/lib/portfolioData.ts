export const personalDetails = {
  name: "Sankalp Mishra",
  profile_picture: {
    imgix_url: "/pfp.jpg"
  },
  roles: [
    { role: "Backend & Systems Engineer" },
    { role: "Full-Stack Developer" },
    { role: "AI & GenAI Engineer" }
  ],
  highlights: [
    { image: { url: "/highlights/high1.svg" } },
    { image: { url: "/highlights/high2.svg" } },
    { image: { url: "/highlights/high3.svg" } }
  ]
}

export const aboutData = {
  name: "Sankalp Mishra",
  picture: {
    url: "/pfp.jpg"
  },
  role: "Backend & AI Systems Developer",
  location: "Bhilai, India",
  resume: "/Sankalp_Mishra_Resume.pdf",
  description: `I'm a final-year CSE (AI & ML) student based in India with hands-on experience building backend services, event-driven systems, deployment infrastructure, and LLM-powered applications.

I enjoy architecting reliable systems where clean software engineering meets practical AI — separating event ingestion, real-time streaming, and analytical storage while keeping developer and user workflows fast and intuitive.

From building **DevDeploy**, a 5-service distributed deployment platform powered by Kafka, ClickHouse, Docker, and AWS ECS Fargate, to **ReviewPulse**, an event-driven AI GitHub PR reviewer, and **HYRD**, a real-time Gemini Live API voice interviewer with an ATS scoring engine, I love turning complex infrastructure and AI ideas into shipped products.

At Steel Authority of India Limited (SAIL), I owned the normalized 8-table Oracle database architecture and Chart.js reporting dashboards for plant operations across 3 BSP units, earning an **Excellent** rating.`,
  signature: {
    url: "/signature.svg"
  },
  experiences: [
    {
      start_at: "2026-06-01",
      end_at: "2026-08-31",
      company: "Steel Authority of India Limited (SAIL), Bhilai Steel Plant",
      role: "Project Trainee Intern · Database & Frontend (Rated Excellent)",
      job_description: `* Collaborated on a delay and operational reporting system supporting **3 BSP units**: Plate Mill, Steel Melting Shop (SMS), and CO CCD.
* Owned database architecture: designed a normalized **8-table Oracle schema**, defined relational constraints, added **3 indexes**, and created **SQL views** for on-read plant KPI calculations.
* Built **JavaScript** and **Chart.js** dashboards consuming teammates' **Java 17 / Spring Boot REST APIs** to visualize shift-wise delays and support daily, monthly, financial-year, and custom reports with **PDF / Excel exports**.`,
      company_logo: {
        url: "/companies/sail.png"
      }
    }
  ],
  education: [
    {
      start_at: "2023-08-01",
      end_at: "2027-05-30",
      institution: "Vellore Institute of Technology",
      course: "B.Tech. in Computer Science and Engineering (AI & ML Specialization) · CGPA: 7.8/10",
      institution_logo: {
        url: "/education/vit.png"
      }
    }
  ],
  services: [
    {
      title: "Backend & Distributed Systems",
      description: "Architecting event-driven services, REST APIs, and real-time WebSocket pipelines using Node.js, Express, Kafka, and Docker.",
      icon: "FiServer"
    },
    {
      title: "AI & GenAI Applications",
      description: "Building real-time voice agents and automated developer tools with Gemini API, Gemini Live API, and Scikit-learn.",
      icon: "FiCpu"
    },
    {
      title: "Database Architecture",
      description: "Designing normalized schemas, indexes, and analytical pipelines across PostgreSQL, Oracle Database, ClickHouse, and SQLite.",
      icon: "FiDatabase"
    },
    {
      title: "Full-Stack Web Engineering",
      description: "Shipping responsive dashboards and production web apps with React, Next.js, TypeScript, Prisma, and Tailwind CSS.",
      icon: "FiCode"
    }
  ]
}

export const socialsData = [
  {
    slug: "mail",
    title: "Mail",
    metadata: {
      url: "mailto:mishrasankalp2005@gmail.com",
      iconfamily: "Fi",
      iconstyle: { value: "" }
    }
  },
  {
    slug: "github",
    title: "Github",
    metadata: {
      url: "https://github.com/sankalp-mishra2005",
      iconfamily: "Fi",
      iconstyle: { value: "" }
    }
  },
  {
    slug: "linkedin",
    title: "Linkedin",
    metadata: {
      url: "https://www.linkedin.com/in/sankalp-mishra-b09328216/",
      iconfamily: "Fi",
      iconstyle: { value: "" }
    }
  },
  {
    slug: "leetcode",
    title: "Leetcode",
    metadata: {
      url: "https://leetcode.com/u/Sankalp_mishra2005/",
      iconfamily: "Si",
      iconstyle: { value: "" }
    }
  }
]

export const skillsData = [
  { slug: "typescript", title: "TypeScript", metadata: { logo: { url: "/skills/typescript.svg" } } },
  { slug: "nodejs", title: "Node.js", metadata: { logo: { url: "/skills/nodejs.svg" } } },
  { slug: "nextjs", title: "Next.js", metadata: { logo: { url: "/skills/nextjs.svg" } } },
  { slug: "react", title: "React.js", metadata: { logo: { url: "/skills/react.svg" } } },
  { slug: "express", title: "Express.js", metadata: { logo: { url: "/skills/express.svg" } } },
  { slug: "kafka", title: "Kafka", metadata: { logo: { url: "/skills/kafka.svg" } } },
  { slug: "clickhouse", title: "ClickHouse", metadata: { logo: { url: "/skills/clickhouse.svg" } } },
  { slug: "postgresql", title: "PostgreSQL", metadata: { logo: { url: "/skills/postgresql.svg" } } },
  { slug: "prisma", title: "Prisma", metadata: { logo: { url: "/skills/prisma.svg" } } },
  { slug: "gemini", title: "Gemini API", metadata: { logo: { url: "/skills/gemini.svg" } } },
  { slug: "sqlite", title: "SQLite", metadata: { logo: { url: "/skills/sqlite.svg" } } },
  { slug: "docker", title: "Docker", metadata: { logo: { url: "/skills/docker.svg" } } },
  { slug: "aws", title: "AWS", metadata: { logo: { url: "/skills/aws.svg" } } },
  { slug: "python", title: "Python", metadata: { logo: { url: "/skills/python.svg" } } },
  { slug: "cpp", title: "C++", metadata: { logo: { url: "/skills/cpp.svg" } } },
  { slug: "sql", title: "SQL", metadata: { logo: { url: "/skills/sql.svg" } } },
  { slug: "git", title: "Git", metadata: { logo: { url: "/skills/git.svg" } } }
]

export const projectsData = [
  {
    title: "DevDeploy",
    slug: "devdeploy",
    metadata: {
      type: "Personal",
      overview: "A 5-service distributed deployment platform that turns Git repositories into live wildcard-subdomain deployments with Kafka telemetry and real-time logs.",
      description: "Built a 5-service platform that turns Git repositories into live subdomain deployments through an API, build worker, WebSocket log streamer, reverse proxy, and dashboard. Streamed build telemetry through Kafka / Redpanda to ClickHouse and Socket.IO, separating event ingestion, historical analytics, and real-time client logs. Implemented 3 build execution modes (local process, Docker, AWS ECS Fargate) and wildcard subdomain routing for project asset delivery.",
      thumbnail: { url: "/projects/devdeploy.svg" },
      primary_color: "#6366f1",
      tech_stack: [
        { title: "Node.js", metadata: { logo: { url: "/skills/nodejs.svg" } } },
        { title: "Next.js", metadata: { logo: { url: "/skills/nextjs.svg" } } },
        { title: "TypeScript", metadata: { logo: { url: "/skills/typescript.svg" } } },
        { title: "Kafka / Redpanda", metadata: { logo: { url: "/skills/kafka.svg" } } },
        { title: "ClickHouse", metadata: { logo: { url: "/skills/clickhouse.svg" } } },
        { title: "PostgreSQL", metadata: { logo: { url: "/skills/postgresql.svg" } } },
        { title: "Docker", metadata: { logo: { url: "/skills/docker.svg" } } },
        { title: "AWS", metadata: { logo: { url: "/skills/aws.svg" } } }
      ],
      live_link: "https://devdeploy-production.up.railway.app/",
      github_repo: "https://github.com/sankalp-mishra2005/DevDeploy",
      features_new: `* **5-Service Distributed Platform**: Independent API server, build worker, WebSocket log streamer, reverse proxy, and dashboard turning Git repos into live deployments.
* **Kafka & ClickHouse Telemetry**: Streamed build telemetry through Kafka / Redpanda to ClickHouse and Socket.IO, separating event ingestion, historical analytics, and real-time client logs.
* **3 Build Execution Modes**: Supports isolated build pipelines via local process execution, Docker containers, and AWS ECS Fargate tasks.
* **Wildcard Subdomain Routing**: Custom reverse proxy handling wildcard subdomain resolution and asset delivery for deployed applications.`,
      challenges_new: `* **Decoupled Telemetry & Live Streaming**: Separated durable event ingestion from historical analytics and low-latency UI streaming by fanning Kafka / Redpanda events into both ClickHouse and Socket.IO.
* **Multi-Target Build Orchestration**: Unified cloning, building, status transitions, and log capture across local processes, Docker containers, and AWS ECS Fargate.`,
      started_on: "2026-07-01",
      ended_on: "2026-10-15",
      highlights: [
        { url: "/projects/devdeploy.svg", metadata: { data: "DevDeploy 5-Service Architecture" }, type: "image/svg+xml" }
      ],
      next_project: {
        slug: "reviewpulse",
        title: "ReviewPulse",
        metadata: {
          overview: "An event-driven AI GitHub Pull Request reviewer with HMAC-SHA256 webhook verification, 4-model Gemini cascade, and analytics dashboard.",
          thumbnail: { url: "/projects/reviewpulse.svg" },
          primary_color: "#06b6d4"
        }
      }
    }
  },
  {
    title: "ReviewPulse",
    slug: "reviewpulse",
    metadata: {
      type: "Personal",
      overview: "An event-driven AI GitHub App that posts line-accurate Gemini PR reviews with HMAC verification, 4-model fallback, and a latency dashboard.",
      description: "Built an event-driven GitHub App with HMAC-SHA256 webhook verification and context-bounded PR diff chunks (under 30K characters) to generate line-accurate Gemini review comments. Added a 4-model fallback cascade and atomic SQLite deduplication keyed by repository, PR, and commit SHA to prevent duplicate LLM jobs. A live demo PR surfaced 4 inline findings in approximately 20 seconds, paired with a dashboard tracking review latency, defect severity, and outcomes.",
      thumbnail: { url: "/projects/reviewpulse.svg" },
      primary_color: "#06b6d4",
      tech_stack: [
        { title: "TypeScript", metadata: { logo: { url: "/skills/typescript.svg" } } },
        { title: "Node.js", metadata: { logo: { url: "/skills/nodejs.svg" } } },
        { title: "Express.js", metadata: { logo: { url: "/skills/express.svg" } } },
        { title: "Gemini API", metadata: { logo: { url: "/skills/gemini.svg" } } },
        { title: "Octokit", metadata: { logo: { url: "/skills/git.svg" } } },
        { title: "SQLite", metadata: { logo: { url: "/skills/sqlite.svg" } } }
      ],
      live_link: "https://pr-reviewer-bot-production-6dc7eae2.up.railway.app/dashboard",
      github_repo: "https://github.com/sankalp-mishra2005/PR-Reviewer-Bot",
      features_new: `* **Event-Driven GitHub App**: Verifies webhook signatures via HMAC-SHA256 and splits PR diffs into context-bounded chunks (<30K characters) for line-accurate Gemini review comments.
* **4-Model Fallback Cascade**: Automatic model fallback chain ensuring uninterrupted reviews under rate limits or transient model errors.
* **Atomic SQLite Deduplication**: Keyed by repository, PR, and commit SHA to strictly prevent duplicate LLM jobs across webhook redeliveries.
* **Review Analytics Dashboard**: Surfaced 4 inline findings in ~20s on a live demo PR while tracking review latency, defect severity, and outcomes.`,
      challenges_new: `* **Context-Bounded Line Accuracy**: Kept diff chunks under 30K characters while preserving exact hunk line offsets so generated findings map cleanly to GitHub inline review positions via Octokit.
* **Idempotent Webhook Execution**: Prevented duplicate LLM calls under concurrent or retried GitHub webhook deliveries using atomic SQLite constraints on \`(repo, pr, sha)\`.`,
      started_on: "2026-08-15",
      ended_on: "2026-10-28",
      highlights: [
        { url: "/projects/reviewpulse.svg", metadata: { data: "ReviewPulse Webhook & Inline Review Flow" }, type: "image/svg+xml" }
      ],
      next_project: {
        slug: "hyrd",
        title: "HYRD",
        metadata: {
          overview: "A real-time voice AI interviewer and career intelligence platform streaming 24-kHz PCM audio via Gemini Live API with an ATS scoring engine.",
          thumbnail: { url: "/projects/hyrd.svg" },
          primary_color: "#10b981"
        }
      }
    }
  },
  {
    title: "HYRD",
    slug: "hyrd",
    metadata: {
      type: "Personal",
      overview: "A real-time voice AI interviewer streaming bidirectional 24-kHz PCM audio via Gemini Live API, fused with candidate profiles and an ATS scoring engine.",
      description: "Built a real-time voice interviewer using Gemini Live API, streaming bidirectional 24-kHz PCM audio over WebSockets with synchronized transcripts. Fused resume, LinkedIn, and GitHub profile data into candidate context, persisted interview conversations, and generated structured feedback. Built an Applicant Tracking System (ATS) scoring engine with 6 weighted dimensions (100 points) and 9 resume compatibility checks, secured with Better Auth.",
      thumbnail: { url: "/projects/hyrd.svg" },
      primary_color: "#10b981",
      tech_stack: [
        { title: "React.js", metadata: { logo: { url: "/skills/react.svg" } } },
        { title: "TypeScript", metadata: { logo: { url: "/skills/typescript.svg" } } },
        { title: "Express.js", metadata: { logo: { url: "/skills/express.svg" } } },
        { title: "PostgreSQL", metadata: { logo: { url: "/skills/postgresql.svg" } } },
        { title: "Prisma", metadata: { logo: { url: "/skills/prisma.svg" } } },
        { title: "Gemini Live API", metadata: { logo: { url: "/skills/gemini.svg" } } }
      ],
      live_link: "https://hyrd-frontend-production.up.railway.app/login",
      github_repo: "https://github.com/sankalp-mishra2005/HYRD",
      features_new: `* **Real-Time Voice Interviewer**: Streams bidirectional 24-kHz PCM audio over WebSockets via Gemini Live API with synchronized transcripts.
* **Multi-Source Candidate Context**: Fuses resume, LinkedIn, and GitHub profile data into adaptive interview prompts and structured post-interview feedback.
* **6-Dimension ATS Scoring Engine**: Evaluates resumes across 6 weighted dimensions (100-point scale) and 9 automated compatibility checks.
* **Persisted Sessions & Auth**: Stores full interview history and evaluation metrics in PostgreSQL via Prisma with Better Auth.`,
      challenges_new: `* **Bidirectional 24-kHz Audio Streaming**: Coordinated real-time browser PCM audio capture, WebSocket framing, and Gemini Live API audio playback alongside synchronized live transcripts.
* **Structured ATS & Profile Fusion**: Unified heterogeneous resume, LinkedIn, and GitHub signals into consistent interview context and deterministic 100-point ATS scoring.`,
      started_on: "2026-09-01",
      ended_on: "2026-11-15",
      highlights: [
        { url: "/projects/hyrd.svg", metadata: { data: "HYRD Voice Interview & ATS Engine" }, type: "image/svg+xml" }
      ],
      next_project: {
        slug: "virtual-canvas",
        title: "Virtual Canvas",
        metadata: {
          overview: "A touchless virtual drawing platform utilizing advanced hand gesture recognition and computer vision to interact with canvas in real-time.",
          thumbnail: { url: "/projects/virtual-canvas.svg" },
          primary_color: "#1d4ed8"
        }
      }
    }
  },
  {
    title: "Virtual Canvas",
    slug: "virtual-canvas",
    metadata: {
      type: "Personal",
      overview: "A touchless virtual drawing platform utilizing advanced hand gesture recognition and computer vision to interact with canvas in real-time.",
      description: "Engineered a touchless virtual drawing platform utilizing advanced hand gesture recognition and computer vision. Deployed real-time tracking algorithms to enable color selection and canvas interaction without physical peripherals. Optimized gesture detection latency by integrating OpenCV and MediaPipe for high-performance frame processing. Enhanced interactive capabilities through the implementation of dynamic brush controls and diverse drawing modes.",
      thumbnail: { url: "/projects/virtual-canvas.svg" },
      primary_color: "#1d4ed8",
      tech_stack: [
        { title: "Python", metadata: { logo: { url: "/skills/python.svg" } } },
        { title: "OpenCV", metadata: { logo: { url: "/skills/opencv.svg" } } },
        { title: "NumPy", metadata: { logo: { url: "/skills/numpy.svg" } } },
        { title: "MediaPipe", metadata: { logo: { url: "/skills/python.svg" } } }
      ],
      live_link: "https://github.com/sankalp-mishra2005",
      github_repo: "https://github.com/sankalp-mishra2005",
      features_new: `* **Touchless Gestures**: Leverage MediaPipe for high-accuracy hand landmark estimation.
* **Dynamic Palette**: Real-time color selection and canvas tools controlled by gestures.
* **Optimized Latency**: Render canvas elements smoothly utilizing NumPy arrays and OpenCV pipeline.
* **Custom Brush Controls**: Dynamic adjustment of drawing parameters and brush size.`,
      challenges_new: `* **Latency & Performance**: Real-time frame processing was optimized by parallelizing OpenCV frame reads and processing matrices with NumPy vectorization.
* **Noisy Detection**: Hand landmark vibrations were smoothed out using a moving average window filter.`,
      started_on: "2026-01-01",
      ended_on: "2026-03-15",
      highlights: [
        { url: "/projects/virtual-canvas.svg", metadata: { data: "Virtual Drawing Demo" }, type: "image/svg+xml" }
      ],
      next_project: {
        slug: "devdeploy",
        title: "DevDeploy",
        metadata: {
          overview: "A 5-service distributed deployment platform that turns Git repositories into live wildcard-subdomain deployments with Kafka telemetry and real-time logs.",
          thumbnail: { url: "/projects/devdeploy.svg" },
          primary_color: "#6366f1"
        }
      }
    }
  }
]
