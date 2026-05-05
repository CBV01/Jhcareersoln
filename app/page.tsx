import { Header } from "@/components/sections/header"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Services } from "@/components/sections/services"
import { Testimonials } from "@/components/sections/testimonials"
import { Process } from "@/components/sections/process"
import { Differentiators } from "@/components/sections/differentiators"
import { CTA } from "@/components/sections/cta"
import { Footer } from "@/components/sections/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-16 md:pt-20">
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <Process />
        <Differentiators />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
