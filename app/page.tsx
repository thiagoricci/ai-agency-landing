import { Hero } from '@/components/Hero'
import { LogoMarquee } from '@/components/LogoMarquee'
import { BentoGrid } from '@/components/BentoGrid'
import { ScrollReveal } from '@/components/ScrollReveal'
import { Process } from '@/components/Process'
import { NeuralCTA } from '@/components/NeuralCTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="bg-deep-space">
      {/*
         1. The Main Content Wrapper
         MUST have z-index higher than footer and background color
      */}
      <main className="relative z-10 bg-deep-space">
        <div className="noise-overlay" />
        <Hero />
        <LogoMarquee />
        <BentoGrid />
        <ScrollReveal />
        <Process />
        <NeuralCTA />
        
        {/*
           2. The Transparent Spacer
           Allows the user to scroll "past" the content to see the fixed footer behind it.
           Height must match the footer height (responsive: 400px mobile, 600px tablet, 800px desktop).
        */}
        <div className="h-[400px] md:h-[600px] lg:h-[800px]" />
      </main>

      {/*
         3. The Footer
         It sits visually "behind" the main tag because of z-index
      */}
      <Footer />
    </div>
  )
}
