import { useState, useEffect } from "react"
import Nav from "./components/Nav"
import { SplineSceneBasic } from "./components/HeroSection"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Experience from "./components/Experience"
import Education from "./components/Education"
import Footer from "./components/Footer"
import ContactModal from "./components/ContactModal"
import CursorGlow from "./components/CursorGlow"

import AOS from "aos"
import "aos/dist/aos.css"

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false)

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    })
  }, [])

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30 selection:text-white relative overflow-hidden">
      {/* Background Cursor Glow Follower */}
      <CursorGlow />

      {/* Navigation */}
      <Nav onContactClick={() => setIsContactOpen(true)} />

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 pt-28 space-y-16">
        
        {/* Hero Section */}
        <section id="hero" data-aos="fade-zoom-in">
          <SplineSceneBasic onContactClick={() => setIsContactOpen(true)} />
        </section>

        {/* About Section */}
        <div data-aos="fade-up">
          <About />
        </div>

        {/* Skills Section */}
        <div data-aos="fade-up">
          <Skills />
        </div>

        {/* Projects Section */}
        <div data-aos="fade-up">
          <Projects />
        </div>

        {/* Experience Section */}
        <div data-aos="fade-up">
          <Experience />
        </div>

        {/* Education Section */}
        <div data-aos="fade-up">
          <Education />
        </div>

      </main>

      {/* Footer */}
      <Footer />

      {/* Contact Modal Dialog */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  )
}

export default App
