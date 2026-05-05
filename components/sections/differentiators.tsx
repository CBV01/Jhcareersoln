import { X, Check } from "lucide-react"

const comparisons = [
  {
    generic: "Generic resume templates and advice",
    mine: "Custom positioning based on your unique experience and target roles"
  },
  {
    generic: "One size fits all coaching programs",
    mine: "Personalized strategy tailored to your industry and career level"
  },
  {
    generic: "Motivational fluff without actionable steps",
    mine: "Concrete action plans with clear milestones and accountability"
  },
  {
    generic: "No real hiring experience or connections",
    mine: "15+ years recruiting for Fortune 500s with active hiring network"
  },
  {
    generic: "Surface level interview prep",
    mine: "Insider knowledge of what hiring managers actually look for"
  }
]

export function Differentiators() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-gold font-semibold tracking-wide uppercase text-sm mb-4">
            Why Choose Me
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-6 text-balance">
            This Isn&apos;t Generic Career Coaching
          </h2>
          <p className="text-muted-foreground text-lg">
            Most career coaches give you the same recycled advice you can find in any blog post. I bring real hiring experience, industry connections, and strategies that actually work.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Generic coaching column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center">
                  <X className="w-4 h-4 text-destructive" />
                </div>
                <h3 className="font-semibold text-foreground">Generic Coaching</h3>
              </div>
              {comparisons.map((item, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-3 p-4 rounded-lg bg-background border border-border/50"
                >
                  <X className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <p className="text-muted-foreground text-sm">{item.generic}</p>
                </div>
              ))}
            </div>

            {/* My approach column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
                  <Check className="w-4 h-4 text-gold" />
                </div>
                <h3 className="font-semibold text-foreground">My Approach</h3>
              </div>
              {comparisons.map((item, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-3 p-4 rounded-lg bg-navy/5 border border-gold/20"
                >
                  <Check className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <p className="text-foreground text-sm font-medium">{item.mine}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
