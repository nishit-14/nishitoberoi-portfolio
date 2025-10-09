import { Card } from "./ui/card"
import { Award, GraduationCap, ExternalLink } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">About Me</h2>

        <div className="space-y-6">
          <div className="prose prose-lg dark:prose-invert max-w-none space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              I'm Nishit Sachin Oberoi, a Computer Science student at San José State University with a Business minor
              and a passion for building scalable systems that connect technology with impact.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              My experience spans software engineering, AI integration, and data-driven business solutions — from
              developing backend microservices and AI-powered learning tools to consulting on digital strategy for
              healthcare organizations. I enjoy solving complex problems end-to-end, combining engineering precision
              with business insight.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              I'm currently exploring how intelligent systems, cloud infrastructure, and automation can drive meaningful
              efficiency and innovation across industries. Outside of tech, I'm always learning — whether it's diving
              into emerging frameworks or exploring how people and products interact through data.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <Card className="p-6 bg-muted/50">
              <div className="flex items-start gap-4">
                <GraduationCap className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Education</h3>
                  <p className="text-sm text-muted-foreground">
                    <strong>B.S. Computer Science</strong> (Business Minor)
                  </p>
                  <p className="text-sm text-muted-foreground">GPA: 3.8</p>
                  <p className="text-sm text-muted-foreground mt-1">San José State University</p>
                  <p className="text-sm text-muted-foreground">2022 - 2026</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-muted/50">
              <div className="flex items-start gap-4">
                <Award className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Certification</h3>
                  <a
                    href="https://www.credly.com/badges/a8f4dca0-f231-4740-b040-77b779d8ddd2/public_url"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary font-medium hover:underline inline-flex items-center gap-1"
                  >
                    AWS Certified Cloud Practitioner
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
