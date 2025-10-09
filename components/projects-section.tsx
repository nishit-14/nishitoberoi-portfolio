import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { ExternalLink } from "lucide-react"

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "Built full-stack app with Spring Boot, React, MySQL; added JWT auth, REST APIs, and handled 100+ mock transactions.",
    tags: ["Spring Boot", "React", "MySQL", "JWT", "REST APIs"],
    link: null,
  },
  {
    title: "Operating System Process Management Simulation",
    description:
      "Developed in C with PCBs, round-robin scheduling, state transitions, and Unix pipes for IPC; validated on 50+ concurrent processes.",
    tags: ["C", "PCBs", "Round-Robin", "Unix Pipes", "IPC"],
    link: null,
  },
  {
    title: "Market Trend Prediction System",
    description:
      "Built LSTM model (~75% accuracy) with news sentiment; deployed via Streamlit using Yahoo Finance & Hugging Face APIs.",
    tags: ["Python", "LSTM", "Streamlit", "Yahoo Finance", "Hugging Face"],
    link: null,
  },
  {
    title: "Movie Recommendation System",
    description:
      "Built in Python w/ content-based and collaborative filtering (TF-IDF, user similarity) using Scikit-learn/Pandas; tested on 5K+ movies.",
    tags: ["Python", "TF-IDF", "Scikit-learn", "Pandas", "Collaborative Filtering"],
    link: null,
  },
  {
    title: "BCG Strategy Consulting Program",
    description:
      "Completed a market-entry case; led strategic analysis, client problem-solving, & provided actionable stakeholder recommendations.",
    tags: ["Strategy", "Market Analysis", "Consulting", "Problem-Solving"],
    link: null,
  },
  {
    title: "Cloud Cost Estimator Tool",
    description:
      "Built a Streamlit app to estimate monthly AWS costs from selected services/usage, with dynamic pricing and per-service breakdowns.",
    tags: ["Python", "Streamlit", "AWS", "Cost Optimization"],
    link: null,
  },
  {
    title: "SaaS Feature Prioritization Tool",
    description: "Built a Python/Streamlit app to rank features with a weighted model and interactive dashboards.",
    tags: ["Python", "Streamlit", "Data Visualization", "Product Management"],
    link: null,
  },
  {
    title: "Python-Based Stock Data Explorer",
    description:
      "Built a Flask app to analyze/visualize stock data with Alpha Vantage, Pandas, Matplotlib; inputs, session history, Bootstrap UI.",
    tags: ["Flask", "Python", "Alpha Vantage", "Pandas", "Matplotlib", "Bootstrap"],
    link: null,
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Featured Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="hover:shadow-lg transition-all hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="h-5 w-5" />
                    </a>
                  )}
                </div>
                <CardDescription className="text-sm leading-relaxed">{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
