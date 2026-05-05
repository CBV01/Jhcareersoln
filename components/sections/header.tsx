"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import Image from "next/image"

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#results", label: "Results" },
  { href: "#process", label: "Process" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50" suppressHydrationWarning={true}>
      <div className="container px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group" suppressHydrationWarning={true}>
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-navy/10 group-hover:border-gold transition-colors">
              <Image
                src="/images/jenny-harris.png"
                alt="Jenny Harris"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-navy text-lg leading-tight">
                Jenny Harris
              </span>
              <span className="text-[10px] font-medium text-gold uppercase tracking-wider leading-none">
                Certified Career Consultant
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-navy transition-colors"
                suppressHydrationWarning={true}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a 
              href="mailto:jenny.harris.pro@gmail.com?subject=Career%20Consultation%20Request"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all h-9 px-4 py-2 bg-navy hover:bg-navy-light text-primary-foreground"
              suppressHydrationWarning={true}
            >
              Book Consultation
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 -mr-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            suppressHydrationWarning={true}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-navy" />
            ) : (
              <Menu className="w-6 h-6 text-navy" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/50">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-base font-medium text-muted-foreground hover:text-navy transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                  suppressHydrationWarning={true}
                >
                  {link.label}
                </a>
              ))}
              <a 
                href="mailto:jenny.harris.pro@gmail.com?subject=Career%20Consultation%20Request"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all h-9 px-4 py-2 bg-navy hover:bg-navy-light text-primary-foreground mt-2"
                suppressHydrationWarning={true}
              >
                Book Consultation
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

