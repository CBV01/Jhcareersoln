import { Card, CardContent } from "@/components/ui/card"
import { Quote, Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Senior Product Manager to VP of Product",
    company: "Now at Stripe",
    quote: "After 6 months of applying with no luck, I worked with Jenny for just 8 weeks. The difference was night and day. I landed a VP role with a $60K salary increase. The strategic positioning completely changed how recruiters saw me.",
    result: "$60K salary increase",
    image: "SM"
  },
  {
    name: "Marcus Thompson",
    role: "Software Engineer to Engineering Director",
    company: "Now at Google",
    quote: "I was stuck at the senior IC level for 4 years. Jenny helped me reframe my experience for leadership roles and connected me directly with hiring managers. Within 3 months, I had multiple director level offers.",
    result: "Multiple director offers",
    image: "MT"
  },
  {
    name: "Emily Chen",
    role: "Marketing Manager to Head of Growth",
    company: "Now at Notion",
    quote: "The interview coaching alone was worth 10x what I paid. I went from freezing up in interviews to receiving comments about how confident and strategic I seemed. Landed my dream role at a company I love.",
    result: "Dream role secured",
    image: "EC"
  },
  {
    name: "David Okonkwo",
    role: "Operations Lead to COO",
    company: "Series B Startup",
    quote: "As someone pivoting to startup leadership, I needed more than resume help. Jenny understood the startup ecosystem and positioned me perfectly. The negotiation coaching helped me secure equity that could be life changing.",
    result: "C suite with equity",
    image: "DO"
  }
]

export function Testimonials() {
  return (
    <section id="results" className="py-24 bg-background">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-gold font-semibold tracking-wide uppercase text-sm mb-4">
            Success Stories
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-6 text-balance">
            Real Results From Real Professionals
          </h2>
          <p className="text-muted-foreground text-lg">
            These are not outliers. They are the standard. Here is what happens when you combine the right strategy with the right execution.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border-border/50 hover:border-gold/20 transition-all duration-300">
              <CardContent className="pt-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                
                <div className="relative mb-6">
                  <Quote className="absolute -top-2 -left-2 w-8 h-8 text-gold/20" />
                  <p className="text-foreground leading-relaxed pl-4">
                    {testimonial.quote}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center">
                      <span className="text-primary-foreground text-sm font-semibold">{testimonial.image}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-navy text-sm">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                      <p className="text-xs text-gold">{testimonial.company}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-3 py-1 bg-gold/10 text-gold text-xs font-semibold rounded-full">
                      {testimonial.result}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
