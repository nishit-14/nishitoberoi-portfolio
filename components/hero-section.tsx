import { Button } from "./ui/button"
import { Github, Linkedin, Mail, FileText } from "lucide-react"

const RESUME_URL = "/Nishit_Sachin_Oberoi_Resume_2025.pdf" // Update with full URL when deployed

export function HeroSection() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 pt-20 pb-12">
      <div className="container mx-auto max-w-4xl">
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-primary font-mono text-sm md:text-base">Hi, my name is</p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance">Nishit Sachin Oberoi</h1>
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-muted-foreground text-balance">
              CS Student Exploring Software, AI, and Business Technology
            </h2>
          </div>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl text-pretty leading-relaxed">
            Building scalable systems and AI-driven tools that connect software engineering with business innovation.
            Combining code, data, and strategy to create real-world impact.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Button asChild size="lg" className="gap-2">
              <a
                href="/Nishit_Sachin_Oberoi_Resume (2025).pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open SWE Resume in a new tab"
              >
                <FileText className="h-4 w-4" />
                SWE Resume
              </a>
            </Button>

            <Button asChild size="lg" className="gap-2">
              <a
                href="/Nishit_Oberoi_Business-Tech_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Business-Tech Resume in a new tab"
              >
                <FileText className="h-4 w-4" />
                Business-Tech Resume
              </a>
            </Button>

            <div className="flex items-center gap-2">
              <Button asChild variant="outline" size="icon">
                <a href="https://github.com/nishit-14" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </a>
              </Button>
              <Button asChild variant="outline" size="icon">
                <a
                  href="https://www.linkedin.com/in/nishit-oberoi-098b19209/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </a>
              </Button>
              <Button asChild variant="outline" size="icon">
                <a href="mailto:nishitsachinoberoi@gmail.com" target="_blank" rel="noopener noreferrer">
                  <Mail className="h-5 w-5" />
                  <span className="sr-only">Email</span>
                </a>
              </Button>
            </div>
          </div>

          <p className="text-sm text-muted-foreground pt-2">📍 San Jose, CA | (408) 457-4340</p>
        </div>
      </div>
    </section>
  )
}
