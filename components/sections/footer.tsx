"use client"

import { useState, useEffect } from "react"
import { Linkedin, Mail, Calendar } from "lucide-react"

export function Footer() {
  const [year, setYear] = useState<number | null>(null)

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  return (
    <footer className="bg-navy text-primary-foreground py-16" suppressHydrationWarning={true}>
      <div className="container px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gold flex items-center justify-center">
                  <span className="text-navy font-bold text-lg">JH</span>
                </div>
                <span className="font-serif font-bold text-xl">Jenny Harris</span>
              </div>
              <p className="text-primary-foreground/70 text-sm leading-relaxed mb-4">
                Certified Career Coach & Executive Consultant helping professionals land better roles with strategic career positioning.
              </p>
              <div className="flex items-center gap-4">
                <a 
                  href="https://www.linkedin.com/in/jennyharris" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-gold/20 flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="mailto:jenny.harris.pro@gmail.com" 
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-gold/20 flex items-center justify-center transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a 
                  href="mailto:jenny.harris.pro@gmail.com?subject=Career%20Consultation%20Request" 
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-gold/20 flex items-center justify-center transition-colors"
                  aria-label="Book a call"
                >
                  <Calendar className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#about" className="text-primary-foreground/70 hover:text-gold transition-colors text-sm">
                    About
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-primary-foreground/70 hover:text-gold transition-colors text-sm">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#results" className="text-primary-foreground/70 hover:text-gold transition-colors text-sm">
                    Success Stories
                  </a>
                </li>
                <li>
                  <a href="#process" className="text-primary-foreground/70 hover:text-gold transition-colors text-sm">
                    How It Works
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#services" className="text-primary-foreground/70 hover:text-gold transition-colors text-sm">
                    Career Coaching
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-primary-foreground/70 hover:text-gold transition-colors text-sm">
                    Executive Consulting
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-primary-foreground/70 hover:text-gold transition-colors text-sm">
                    Resume & LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-primary-foreground/70 hover:text-gold transition-colors text-sm">
                    Interview Coaching
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-primary-foreground/50 text-sm">
              © {year || '2024'} Jenny Harris Career Consulting. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-primary-foreground/50 hover:text-gold transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-primary-foreground/50 hover:text-gold transition-colors text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

