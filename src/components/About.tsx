const experience = [
  {
    role: "Founder & Lead Engineer",
    company: "Ekly.ai",
    location: "Bangalore, India",
    period: "2026 — Present",
    highlights: [
      "Architected a multi-tenant AI video platform serving 80+ image, video and audio models, used by 20+ studios",
      "Engineered video generation as a durable state machine that resumes after crashes without double-charging",
      "Built automatic failover between AI providers, with on-call alerts when a provider or model starts failing",
      "Built a creative agent on Claude Managed Agents and MCP, with approval before paid renders and private memory",
      "Launched a versioned public API, plus the credit ledger and usage-based billing on Stripe and Razorpay",
    ],
    tech: "FastAPI · Next.js · PostgreSQL · Celery · Redis · Claude · MCP · AWS · GCP",
  },
  {
    role: "Engineering Lead",
    company: "Canvas Plus",
    location: "Dubai, UAE",
    period: "2025",
    highlights: [
      "Led a CRM and cloud dialer from an empty repo to production, running 8 call centers with 1,000+ concurrent users",
      "Hired and mentored the engineering team, then handed over a platform it could run without me",
      "Replaced landline calling by integrating Yeastar and Avaya PBX systems",
      "Architected a backend with 12+ integrated services, holding p99 latency under 400 ms",
      "Shipped an AI assistant that helps agents answer customer objections during live calls",
    ],
    tech: "FastAPI · PostgreSQL · AWS · React · SQLAlchemy · OpenTelemetry",
  },
  {
    role: "Software Engineer 2",
    company: "Rippling",
    location: "Bangalore, India",
    period: "2022 — 2025",
    highlights: [
      "Core engineer on the payments team behind payroll, moving billions of dollars a month for thousands of companies",
      "Moved Rippling's payment infrastructure from SVB to JPMorgan Chase over a single weekend during the SVB collapse",
      "Built the JPMorgan Chase integration for wires, drawdown wires and ACH as the solo developer",
      "Expanded wires and global ACH from USD to GBP, AUD, BRL and EUR on a reusable framework",
      "Built the access control system for the core internal tool used by every engineer at Rippling",
    ],
    tech: "Python · React · PostgreSQL · Payment Rails · CI/CD",
  },
  {
    role: "Software Engineer Intern",
    company: "BNY Mellon",
    location: "Remote",
    period: "2022",
    highlights: [
      "Built dynamic mobile-responsive web applications in Angular",
      "Developed RESTful web services with Spring Boot",
    ],
    tech: "Angular · Spring Boot · JavaScript",
  },
];

const skillCategories = [
  { label: "Languages", items: "Python, TypeScript, Go, Java, C++" },
  { label: "Backend", items: "FastAPI, Django, Spring Boot, Node.js" },
  { label: "Frontend", items: "React, Next.js, Flutter, Tailwind" },
  { label: "Cloud & Data", items: "AWS, PostgreSQL, MongoDB, Redis" },
  { label: "AI / ML", items: "Claude, MCP, Gemini, LangGraph, Prompt Engineering" },
  { label: "Tools", items: "Git, Docker, CI/CD, OpenTelemetry" },
];

export function About() {
  return (
    <section id="about" className="px-6 py-24 md:px-8">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-serif italic text-4xl text-fg md:text-5xl">
          Experience
        </h2>

        <div className="mt-16">
          {experience.map((exp) => (
            <div
              key={exp.company}
              className="grid grid-cols-1 gap-2 border-t border-line py-10 md:grid-cols-[180px_1fr] md:gap-12"
            >
              <p className="text-sm text-muted">{exp.period}</p>
              <div>
                <h3 className="text-lg font-medium text-fg">{exp.role}</h3>
                <p className="mt-0.5 text-sm text-muted">
                  {exp.company}, {exp.location}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {exp.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs tracking-wide text-muted-light">
                  {exp.tech}
                </p>
              </div>
            </div>
          ))}
          <div className="border-t border-line" />
        </div>

        {/* Skills */}
        <div className="mt-20">
          <h2 className="font-serif italic text-4xl text-fg md:text-5xl">
            Skills
          </h2>
          <div className="mt-10 space-y-3">
            {skillCategories.map((cat) => (
              <p key={cat.label} className="text-sm text-muted">
                <span className="inline-block w-28 font-medium text-accent">
                  {cat.label}
                </span>
                {cat.items}
              </p>
            ))}
          </div>
        </div>

        {/* Education & Recognition */}
        <div className="mt-20 grid grid-cols-1 gap-16 border-t border-line pt-10 md:grid-cols-2">
          <div>
            <h3 className="font-serif italic text-2xl text-fg">Education</h3>
            <div className="mt-4">
              <p className="font-medium text-fg">
                Delhi Technological University
              </p>
              <p className="mt-1 text-sm text-muted">
                B.Tech in Mathematics &amp; Computing
              </p>
              <p className="text-sm text-muted">2018 — 2022 · CGPA 8.51</p>
            </div>
          </div>
          <div>
            <h3 className="font-serif italic text-2xl text-fg">Recognition &amp; Teaching</h3>
            <div className="mt-4 space-y-2 text-sm text-muted">
              <p>
                <span className="text-fg">ICPC 2020&#8209;21</span> — Regionals
                Rank 124
              </p>
              <p>
                <span className="text-fg">Codeforces</span> — Candidate Master
                in college (peak 1940)
              </p>
              <p>
                <span className="text-fg">Coding Ninjas</span> — Coding Teaching
                Assistant, 2019
              </p>
              <p>
                <span className="text-fg">Placewit</span> — Coding Instructor,
                2021
              </p>
              <p>
                <span className="text-fg">VP, MACS&#8209;DTU</span>{" "}
                — Math
                &amp; Computing Society
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
