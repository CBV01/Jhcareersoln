"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Target, Crown, FileText, MessageSquare, ArrowRight, CheckCircle2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const services = [
  {
    icon: Target,
    title: "1:1 Career Coaching",
    description: "Personalized strategy sessions to clarify your career direction, identify opportunities, and create an actionable plan to reach your goals.",
    problem: "Feeling stuck or unclear about your next career move",
    outcome: "Clear roadmap with defined milestones and accountability",
    audience: "Professionals at a career crossroads",
    details: [
      "Deep-dive assessment of your skills, values, and professional goals",
      "Identification of high-growth industries and roles that match your profile",
      "Personalized 90-day action plan with specific milestones",
      "Weekly or bi-weekly accountability sessions to maintain momentum",
      "Direct support for overcoming career blocks and decision fatigue"
    ]
  },
  {
    icon: Crown,
    title: "Executive Career Consulting",
    description: "High touch consulting for senior leaders looking to secure C suite or director level positions with premium compensation packages.",
    problem: "Competing for senior roles without a strategic edge",
    outcome: "Executive positioning that commands attention",
    audience: "Directors, VPs, and emerging executives",
    details: [
      "Executive presence and personal branding for the C-suite",
      "Strategic networking and 'hidden job market' access",
      "Board-level interview preparation and presentation skills",
      "Complex compensation package analysis and negotiation",
      "Onboarding strategy for your first 100 days in a new executive role"
    ]
  },
  {
    icon: FileText,
    title: "Resume & LinkedIn Optimization",
    description: "Transform your professional presence with ATS optimized resumes and LinkedIn profiles that attract recruiters and hiring managers.",
    problem: "Applying to jobs but getting no responses",
    outcome: "3x more interview requests within 30 days",
    audience: "Job seekers struggling to get noticed",
    details: [
      "ATS-compliant resume restructuring that highlights achievements over tasks",
      "Keyword optimization based on target job descriptions",
      "LinkedIn profile overhaul including headline, about, and experience sections",
      "Customized cover letter templates for different roles",
      "Training on how to leverage the LinkedIn algorithm for visibility"
    ]
  },
  {
    icon: MessageSquare,
    title: "Interview & Negotiation Coaching",
    description: "Master the art of interviewing and salary negotiation with proven frameworks used by top performers.",
    problem: "Getting interviews but not offers, or accepting below your worth",
    outcome: "Confidence to negotiate offers 20 to 40% higher",
    audience: "Anyone preparing for interviews or offers",
    details: [
      "Mock interview sessions with recorded feedback",
      "Frameworks for answering behavioral and situational questions (STAR method+)",
      "Researching market rates and defining your 'walk-away' number",
      "Scripts and role-play for live salary negotiations",
      "Managing multiple offers and counter-offer strategies"
    ]
  }
]

export function Services() {
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null)

  return (
    <section id="services" className="py-24 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-gold font-semibold tracking-wide uppercase text-sm mb-4">
            Services
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-6 text-balance">
            Strategic Career Services That Deliver Results
          </h2>
          <p className="text-muted-foreground text-lg">
            Every service is designed around one goal: getting you into the right role, faster, with better compensation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {services.map((service) => (
            <Card key={service.title} className="group border-border/50 hover:border-gold/30 transition-all duration-300 hover:shadow-lg flex flex-col">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-navy/5 flex items-center justify-center mb-4 group-hover:bg-gold/10 transition-colors">
                  <service.icon className="w-6 h-6 text-navy group-hover:text-gold transition-colors" />
                </div>
                <CardTitle className="text-xl text-navy">{service.title}</CardTitle>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide min-w-[70px]">Problem</span>
                    <span className="text-sm text-foreground">{service.problem}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide min-w-[70px]">Outcome</span>
                    <span className="text-sm text-foreground">{service.outcome}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide min-w-[70px]">For</span>
                    <span className="text-sm text-foreground">{service.audience}</span>
                  </div>
                </div>
                
                <button 
                  onClick={() => setSelectedService(service)}
                  className="inline-flex items-center text-navy hover:text-gold font-medium transition-colors group/btn"
                >
                  Learn more 
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Dialog open={!!selectedService} onOpenChange={(open) => !open && setSelectedService(null)}>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            {selectedService && (
              <>
                <DialogHeader>
                  <div className="w-12 h-12 rounded-xl bg-navy/5 flex items-center justify-center mb-4">
                    <selectedService.icon className="w-6 h-6 text-navy" />
                  </div>
                  <DialogTitle className="text-2xl font-serif text-navy">{selectedService.title}</DialogTitle>
                  <DialogDescription className="text-lg mt-2">
                    {selectedService.description}
                  </DialogDescription>
                </DialogHeader>
                <div className="py-6">
                  <h4 className="font-semibold text-navy mb-4">What&apos;s Included:</h4>
                  <ul className="space-y-3">
                    {selectedService.details.map((detail, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 mt-4">
                  <a 
                    href={`mailto:jenny.harris.pro@gmail.com?subject=Inquiry: ${encodeURIComponent(selectedService.title)}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-all bg-navy hover:bg-navy-light text-primary-foreground px-6 py-3"
                  >
                    Book a Consultation
                  </a>
                  <button 
                    onClick={() => setSelectedService(null)}
                    className="flex-1 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-all border border-navy/20 text-navy hover:bg-navy/5 px-6 py-3"
                  >
                    Close
                  </button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}

