import { ReactNode } from "react"
import { motion } from "framer-motion"
import { ExternalLink, Code } from "lucide-react"
import { FaHtml5, FaCss3Alt, FaJsSquare, FaBootstrap, FaReact } from "react-icons/fa"

import clinicImg from "../assets/clinic.png"
import yalaImg from "../assets/yala.png"
import v1Img from "../assets/v1.png"

interface ProjectType {
  title: string
  desc: string
  link: string
  tags: string[]
  image: string
}

export default function Projects() {
  const techDetails: Record<string, { icon: ReactNode; color: string; bg: string }> = {
    HTML: { icon: <FaHtml5 />, color: "#E34F26", bg: "rgba(227, 79, 38, 0.1)" },
    CSS: { icon: <FaCss3Alt />, color: "#1572B6", bg: "rgba(21, 114, 182, 0.1)" },
    JS: { icon: <FaJsSquare />, color: "#F7DF1E", bg: "rgba(247, 223, 30, 0.1)" },
    Bootstrap: { icon: <FaBootstrap />, color: "#7952B3", bg: "rgba(121, 82, 179, 0.1)" },
    React: { icon: <FaReact />, color: "#61DAFB", bg: "rgba(97, 218, 251, 0.1)" }
  }

  const portfolioProjects: ProjectType[] = [
    {
      title: "Clinic System",
      desc: "A comprehensive system for managing medical clinics, designed to facilitate appointment booking, patient data organization, and efficient clinic management with a modern, interactive user interface.",
      link: "https://mo-clinicsystem.netlify.app",
      tags: ["HTML", "CSS", "JS"],
      image: clinicImg
    },
    {
      title: "Yala Sharm",
      desc: "A comprehensive tourism platform dedicated to browsing and exploring tourist and recreational trips and activities in the city of Sharm El Sheikh with a smooth and attractive user experience.",
      link: "https://moamen-yala-sharm-184c67.netlify.app",
      tags: ["HTML", "CSS", "JS", "Bootstrap"],
      image: yalaImg
    },
    {
      title: "V1 Portfolio",
      desc: "The first and basic version of my personal portfolio, which I developed using React to display my skills and completed projects in a simplified manner.",
      link: "https://moamenessam-profile-dev.netlify.app",
      tags: ["HTML", "CSS", "JS", "Bootstrap"],
      image: v1Img
    }
  ]

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-black">
      {/* Decorative Blob */}
      <div className="absolute left-1/4 top-1/3 w-96 h-96 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-purple-500 font-bold text-sm tracking-wider uppercase mb-2 block">
            My Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neutral-50 to-neutral-400">
            Featured Work
          </h2>
          <p className="text-neutral-400 mt-4 max-w-2xl mx-auto text-base">
            A showcase of interactive web applications, tools, and front-end architectures I have designed and built.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {portfolioProjects.map((proj, index) => (
            <motion.div
              key={index}
              className="flex"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="group w-full rounded-2xl border border-neutral-900 bg-neutral-950/40 p-4 flex flex-col hover:border-neutral-800 hover:bg-neutral-900/20 transition-all duration-300 shadow-xl overflow-hidden">
                {/* Project Image Container */}
                <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-5">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 p-2 rounded-full bg-black/60 border border-neutral-800 text-white flex items-center justify-center backdrop-blur-sm">
                    <Code className="h-4 w-4" />
                  </div>
                </div>

                {/* Project Details */}
                <div className="flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-neutral-200 mb-2 group-hover:text-white transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-neutral-400 text-sm leading-relaxed mb-6 flex-grow">
                    {proj.desc}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {proj.tags.map((tag, idx) => {
                      const tech = techDetails[tag] || { icon: <Code className="h-3 w-3" />, color: "#888", bg: "rgba(136, 136, 136, 0.1)" }
                      return (
                        <span
                          key={idx}
                          className="flex items-center gap-1.5 py-1 px-2.5 rounded-full text-xs font-semibold border border-neutral-900"
                          style={{
                            backgroundColor: tech.bg,
                            color: tech.color,
                            borderColor: `${tech.color}15`,
                          }}
                        >
                          {tech.icon}
                          {tag}
                        </span>
                      )
                    })}
                  </div>

                  {/* Action Link Button */}
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 rounded-xl bg-neutral-900 hover:bg-white hover:text-black border border-neutral-800 text-neutral-200 font-semibold flex items-center justify-center gap-2 transition-all duration-300"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
