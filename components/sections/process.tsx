import { Calendar, Lightbulb, Rocket, Trophy, ArrowRight, Sparkles } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Calendar,
    title: "Book Your Consultation",
    description: "Schedule a free 30-minute discovery call. We'll discuss your career goals, current challenges, and determine if we're the right fit to work together.",
    color: "from-gold/20 to-gold/40"
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Strategy Deep-Dive",
    description: "In our first full session, we conduct a comprehensive career audit. We identify your unique value, target the right opportunities, and build your personalized roadmap.",
    color: "from-gold/40 to-gold/60"
  },
  {
    number: "03",
    icon: Rocket,
    title: "Execute & Optimize",
    description: "We implement your strategy together—optimizing your positioning, preparing for interviews, and leveraging my network. I'm with you every step of the way.",
    color: "from-gold/60 to-gold/80"
  },
  {
    number: "04",
    icon: Trophy,
    title: "Land Your Offer",
    description: "With strategic preparation and negotiation coaching, you secure an offer that matches your true worth. Most clients see results within 60 to 90 days.",
    color: "from-gold/80 to-gold/100"
  }
]

export function Process() {
  return (
    <section id="process" className="py-32 bg-[#0A0D14] text-white overflow-hidden relative" suppressHydrationWarning={true}>
      {/* Immersive Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-gold/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-navy-light/20 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
      </div>

      <div className="container px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-gold font-bold tracking-widest uppercase text-[10px]">
              The Roadmap to Success
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-6xl font-bold mb-8 text-balance animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150">
            Your Journey to a <span className="text-gold">Premium Career</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
            A strategic, high-touch process designed to transform your professional positioning and secure the role you deserve.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Central Journey Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent hidden md:block" />

          <div className="space-y-12 md:space-y-32">
            {steps.map((step, index) => (
              <div 
                key={step.number} 
                className={`flex flex-col md:flex-row items-center gap-8 md:gap-0 ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Content Card */}
                <div className="w-full md:w-[45%] group">
                  <div className={`relative p-8 md:p-10 rounded-[2.5rem] bg-white/5 border border-white/10 hover:bg-white/[0.07] hover:border-gold/40 transition-all duration-500 animate-in fade-in ${
                    index % 2 === 0 ? 'slide-in-from-left-12' : 'slide-in-from-right-12'
                  }`}>
                    <div className="absolute -top-4 -left-4 w-12 h-12 rounded-2xl bg-gold flex items-center justify-center text-navy font-bold text-xl shadow-lg shadow-gold/20">
                      {step.number}
                    </div>
                    
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 rounded-xl bg-gold/10">
                        <step.icon className="w-6 h-6 text-gold" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-serif font-bold group-hover:text-gold transition-colors">
                        {step.title}
                      </h3>
                    </div>
                    
                    <p className="text-gray-400 text-base md:text-lg leading-relaxed group-hover:text-gray-300 transition-colors">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Center Node */}
                <div className="relative z-20 flex items-center justify-center w-12 h-12 hidden md:flex">
                  <div className="absolute inset-0 bg-gold/20 rounded-full animate-ping opacity-20" />
                  <div className="w-4 h-4 bg-gold rounded-full shadow-[0_0_15px_rgba(212,175,55,0.5)]" />
                </div>

                {/* Spacer for other side */}
                <div className="w-full md:w-[45%] hidden md:block" />
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA in section */}
        <div className="mt-24 text-center animate-in fade-in slide-in-from-top-8 duration-1000 delay-500">
           <a 
            href="mailto:jenny.harris.pro@gmail.com?subject=Career%20Journey%20Inquiry"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gold hover:bg-gold-light text-navy font-bold rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl shadow-gold/10"
          >
            Start Your Journey Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  )
}

