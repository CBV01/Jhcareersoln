"use client"

import { ArrowRight, Award, Briefcase, TrendingUp } from "lucide-react"
import { useCountUp } from "@/hooks/use-count-up"

function AnimatedStat({ 
  icon: Icon, 
  end, 
  suffix, 
  prefix = "", 
  label 
}: { 
  icon: React.ElementType
  end: number
  suffix: string
  prefix?: string
  label: string 
}) {
  const { count, ref } = useCountUp({ end, duration: 2000 })
  
  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-5 h-5 text-gold" />
        <span className="text-3xl font-bold text-navy">{prefix}{count}{suffix}</span>
      </div>
      <span className="text-sm text-muted-foreground">{label}</span>
    </div>
  )
}

const companies = [
  "LinkedIn", "Indeed", "Google", "Amazon", "Stripe", "Notion", "Slack", "Meta", "Airbnb", "Spotify", "WeWork", "Remote.com", "FlexJobs"
]

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden" suppressHydrationWarning={true}>
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-background" />
      
      <div className="container relative z-10 px-4 md:px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Credibility badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy/5 border border-navy/10 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Award className="w-4 h-4 text-gold" />
            <span className="text-sm font-medium text-navy">Certified Career Coach & Executive Consultant</span>
          </div>
          
          {/* Main headline */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-navy leading-tight mb-6 text-balance animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
            Land Better Roles Faster With a Proven Career Strategy
          </h1>
          
          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            Stop applying endlessly and start getting interviews. I help skilled professionals secure high-quality remote, hybrid, and on-site roles through strategic positioning and insider hiring insights.
          </p>
          
          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
            <a 
              href="mailto:jenny.harris.pro@gmail.com?subject=Career%20Consultation%20Request"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-all bg-navy hover:bg-navy-light text-primary-foreground px-8 py-4 text-lg group"
            >
              Book a Consultation
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#results"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-all border border-navy/20 text-navy hover:bg-navy/5 px-8 py-4 text-lg"
            >
              View Success Stories
            </a>
          </div>
          
          {/* Quick stats with counting animation */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700">
            <AnimatedStat icon={Briefcase} end={500} suffix="+" label="Clients Placed" />
            <AnimatedStat icon={TrendingUp} end={93} suffix="%" label="Success Rate" />
            <AnimatedStat icon={Award} end={40} suffix="K+" prefix="$" label="Avg. Salary Increase" />
          </div>

          {/* Logo carousel */}
          <div className="relative mt-20 animate-in fade-in duration-1000 delay-1000">
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-8">
              Trusted by professionals at
            </p>
            <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
              <div className="flex animate-infinite-scroll whitespace-nowrap gap-16 items-center">
                {[...companies, ...companies].map((company, index) => (
                  <span 
                    key={index} 
                    className="text-2xl md:text-3xl font-serif font-bold text-navy/30 hover:text-navy/60 transition-colors px-4"
                  >
                    {company}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
