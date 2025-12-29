import { ContactForm } from '@/components/ContactForm'
import Footer from '@/components/Footer'

export default function ContactPage() {
  return (
    <div className="bg-deep-space min-h-screen">
      {/*
         1. The Main Content Wrapper
         MUST have z-index higher than footer and background color
      */}
      <main className="relative z-10 bg-deep-space">
        <div className="noise-overlay" />
        <ContactForm />
        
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
