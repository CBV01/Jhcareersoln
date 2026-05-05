import { ArrowRight, Calendar } from "lucide-react"

export function CTA() {
  return (
    <section className="py-24 bg-background" suppressHydrationWarning={true}>
      <div className="container px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-navy rounded-3xl p-8 md:p-16 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold/5 rounded-full blur-2xl" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/20 mb-8">
                <Calendar className="w-4 h-4 text-gold" />
                <span className="text-sm font-medium text-gold">Limited Availability</span>
              </div>
              
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 text-balance">
                Ready to Transform Your Career?
              </h2>
              
              <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-10">
                Book your free strategy session today. In 30 minutes, we&apos;ll identify exactly what&apos;s holding you back and create a clear path to your next role.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a 
                  href="mailto:jenny.harris.pro@gmail.com?subject=Free%20Career%20Consultation%20Request"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-semibold transition-all bg-gold hover:bg-gold/90 text-navy px-8 py-4 text-lg group"
                >
                  Book Your Free Consultation
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
              
              <p className="text-primary-foreground/60 text-sm mt-6">
                No commitment required. Let&apos;s see if we&apos;re the right fit.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
