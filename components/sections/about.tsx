import Image from "next/image"
import { CheckCircle2 } from "lucide-react"

export function About() {
  const credentials = [
    "ICF Certified Career Coach",
    "15+ Years in Executive Recruitment",
    "Fortune 500 Hiring Consultant",
    "Partner with Indeed & LinkedIn"
  ]

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
          {/* Image/Visual side */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/images/jenny-harris.png"
                alt="Jenny Harris - Executive Career Strategist"
                fill
                className="object-cover object-top"
                priority
              />
              <div className="absolute inset-0 flex items-end p-8">
                <div className="bg-card/95 backdrop-blur-sm rounded-xl p-6 w-full">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                      <span className="text-gold text-xl font-bold">JH</span>
                    </div>
                    <div>
                      <p className="font-semibold text-navy">Jenny Harris</p>
                      <p className="text-sm text-muted-foreground">Executive Career Strategist</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["Career Strategy", "Executive Coaching", "Salary Negotiation"].map((tag) => (
                      <span key={tag} className="px-3 py-1 text-xs font-medium bg-navy/5 text-navy rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold/10 rounded-2xl -z-10" />
          </div>

          {/* Content side */}
          <div>
            <span className="inline-block text-gold font-semibold tracking-wide uppercase text-sm mb-4">
              About Me
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-6 text-balance">
              Your Career Deserves More Than Generic Advice
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              After 15 years in executive recruitment and talent acquisition, I&apos;ve seen exactly what gets candidates hired—and what gets them ignored. I founded this practice to give professionals the same insider strategies I used to place executives at Fortune 500 companies.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              My approach isn&apos;t about tweaking your resume or practicing interview questions. It&apos;s about positioning you as the obvious choice. Through strategic career planning, optimized personal branding, and direct access to hiring networks, I help you land roles that match your true value.
            </p>
            
            {/* Credentials */}
            <div className="space-y-3">
              {credentials.map((credential) => (
                <div key={credential} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0" />
                  <span className="text-foreground font-medium">{credential}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
