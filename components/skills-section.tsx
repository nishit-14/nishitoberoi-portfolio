import { Badge } from "./ui/badge"
import { Card } from "./ui/card"

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Java", "Python", "JavaScript", "SQL", "C"],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      "React.js",
      "Node.js",
      "Express.js",
      "Spring / Spring Boot",
      "Flask",
      "GraphQL",
      "LangChain",
      "TensorFlow",
      "PyTorch",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
      "Streamlit",
    ],
  },
  {
    title: "Databases & Storage",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Firebase", "Supabase"],
  },
  {
    title: "Cloud & Infrastructure",
    skills: ["AWS", "Docker", "Kubernetes", "Nginx", "Linux"],
  },
  {
    title: "DevOps & CI/CD",
    skills: ["Git", "Jenkins", "Terraform", "Ansible", "Prometheus", "Grafana", "Splunk"],
  },
  {
    title: "Tools & Analytics",
    skills: [
      "RESTful APIs",
      "JWT",
      "Spring Security",
      "Postman",
      "Maven",
      "JUnit",
      "IntelliJ",
      "VS Code",
      "Eclipse",
      "Excel",
      "Power BI",
      "Confluence",
      "Jira",
    ],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Skills & Technologies</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <Card key={category.title} className="p-6">
              <h3 className="text-lg font-semibold mb-4 text-primary">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
