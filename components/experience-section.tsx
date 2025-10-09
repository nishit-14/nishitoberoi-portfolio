import { Card } from "./ui/card"
import { Badge } from "./ui/badge"

const experiences = [
  {
    company: "Jaxel",
    location: "Pleasanton, CA",
    role: "Backend Software Engineer Intern (Kajun Project)",
    period: "July 2025 - Present",
    highlights: [
      "Built and integrated currency-rate-service (Spring Boot 3) using MySQL, Flyway, Redis, JWT, and OpenAPI, exposing endpoints for historical FX normalization consumed by PNL/Reports/Time Sheets.",
      "Drove the Spring Boot 3 / Spring Security 6 migration across Auth, Access, and Country-Calendar by replacing legacy configs with SecurityFilterChain/authorizeHttpRequests and refactoring to constructor injection.",
      "Set up infra & CI/CD by Dockerizing services, standardizing MySQL/Redis + Flyway configs, and adding GitLab CI pipelines for build, test, and image publishing.",
    ],
    tags: ["Spring Boot", "MySQL", "Redis", "Docker", "GitLab CI", "JWT", "OpenAPI"],
  },
  {
    company: "San Jose Consulting Group",
    location: "San Jose, CA",
    role: "Backend Developer",
    period: "January 2025 - May 2025",
    highlights: [
      "Engineered scalable backend systems for an AI-based learning app using Node.js, Express, and MongoDB Atlas, supporting 100+ users.",
      "Built RESTful APIs for real-time TTS/STT pipelines with OpenAI and Deepgram, reducing audio processing latency by ~40%.",
      "Developed RAG workflows with note chunking, vector embeddings, and semantic search using Pinecone.",
      "Integrated LLMs via LangChain for flashcard generation, dynamic quizzes, and AI tutoring, powering 500+ study interactions.",
      "Designed flashcard feedback logic and personalized learning reports, increasing user engagement during testing by 30%.",
      "Managed AWS S3 storage for 1,000+ user-uploaded files and collaborated with React Native engineers on full-stack features.",
    ],
    tags: ["Node.js", "Express", "MongoDB", "OpenAI", "Deepgram", "Pinecone", "LangChain", "AWS S3"],
  },
  {
    company: "Malwa Financial & Insurance Agency",
    location: "Fremont, CA",
    role: "Insurance Operations Intern",
    period: "June 2024 - August 2024",
    highlights: [
      "Extracted truck driver records from the company system, dispatched certificates of insurance, performed data entry for insurance quotes, communicated with 20–25 clients, and finalized policies.",
      "Performed quality checks on endorsements (unit additions/deletions) and maintained data using Excel.",
      "Collaborated with producers to generate sales pitch documents using AMS360.",
      "Created production and TAT reports in Excel using data from AMS360.",
      "Partnered with a finance company to retrieve a pre-default loan list, helping reduce cancellations and late fee penalties by 65%.",
    ],
    tags: ["Excel", "AMS360", "Data Entry", "Client Management"],
  },
  {
    company: "Sutter Health",
    location: "San Jose, CA",
    role: "Business Technology Consultant (Fellowship)",
    period: "January 2024 - May 2024",
    highlights: [
      "Proposed data-driven prototype to boost Sutter Health's Scout app retention 25–30% via predictive engagement and user segmentation.",
      "Built an AI-powered chatbot prototype using OpenAI GPT-4 (Flask + React), simulating a virtual therapist for personalized support.",
      "Analyzed quantitative and qualitative data from user behavior and surveys, generating insights that shaped AI-driven marketing automation and community-based outreach strategies, targeting a 15–20% increase in app adoption.",
    ],
    tags: ["Flask", "React", "OpenAI GPT-4", "Data Analysis", "AI"],
  },
  {
    company: "USI Networks",
    location: "Fremont, CA",
    role: "Technical Operations & Logistics Intern",
    period: "December 2023 - January 2024",
    highlights: [
      "Tested 300+ SuperMicro server units, diagnosing hardware/BIOS issues and tracking failures in Excel for recurring trend analysis.",
      "Oversaw end-to-end supply chain operations for server systems, managing logistics for clients like Zscaler; maintained shipment records in Excel and used Power BI to create dashboards visualizing timelines and delivery performance, reducing delays by 15%.",
      "Streamlined hardware testing and installation workflows, reducing timelines by 20% and using SQL for data-driven resource allocation.",
    ],
    tags: ["Power BI", "SQL", "Excel", "Hardware Testing", "Logistics"],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Experience</h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="space-y-4">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-semibold">{exp.role}</h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                    <p className="text-sm text-muted-foreground">{exp.location}</p>
                  </div>
                  <p className="text-sm text-muted-foreground font-mono">{exp.period}</p>
                </div>

                <ul className="space-y-2">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-primary mt-1.5">▹</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
