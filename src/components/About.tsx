import { motion } from "framer-motion"
import { Code2, Smartphone, Database } from "lucide-react"

export default function About() {
  const slideIn = (direction: "left" | "right") => ({
    hidden: { opacity: 0, x: direction === "left" ? -50 : 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } },
  })

  const services = [
    {
      title: "Web Development",
      description: "Develop highly interactive, component-driven User Interfaces using modern libraries like React.js and Next.js.",
      icon: <Code2 className="h-6 w-6 text-purple-400" />,
    },
    {
      title: "Responsive Design",
      description: "Craft pixel-perfect, mobile-first layouts that offer seamless user experiences across desktops, tablets, and smartphones.",
      icon: <Smartphone className="h-6 w-6 text-blue-400" />,
    },
    {
      title: "Integration & Architecture",
      description: "Connecting frontend applications to RESTful APIs, managing states, and designing maintainable clean code architecture.",
      icon: <Database className="h-6 w-6 text-emerald-400" />,
    },
  ]

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-black">
      {/* Decorative Blob */}
      <div className="absolute left-1/2 top-1/4 -translate-x-1/2 w-96 h-96 rounded-full bg-purple-500/10 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Visual Illustration mockup using CSS */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideIn("left")}
            className="relative flex justify-center"
          >
            <div className="relative w-full max-w-[400px] aspect-square rounded-2xl border border-neutral-800 bg-neutral-950/50 p-6 overflow-hidden group shadow-2xl">
              {/* Radial gradient background glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 via-transparent to-blue-500/10 opacity-50 group-hover:opacity-80 transition-opacity duration-500" />
              
              {/* Code Editor Mockup */}
              <div className="flex items-center gap-1.5 border-b border-neutral-800 pb-4 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="text-xs text-neutral-500 font-mono ml-2">Moamen.tsx</span>
              </div>
              
              <div className="font-mono text-xs md:text-sm space-y-2 text-neutral-400">
                <p className="text-purple-400">const <span className="text-blue-400">developer</span> = &#123;</p>
                <p className="pl-4">name: <span className="text-emerald-400">"Moamen Essam"</span>,</p>
                <p className="pl-4">role: <span className="text-emerald-400">"Frontend Developer"</span>,</p>
                <p className="pl-4 text-purple-400">skills: [</p>
                <p className="pl-8 text-neutral-300">"React", "Next.js", "TypeScript",</p>
                <p className="pl-8 text-neutral-300">"TailwindCSS", "Framer Motion"</p>
                <p className="pl-4 text-purple-400">],</p>
                <p className="pl-4">passionate: <span className="text-amber-500">true</span></p>
                <p className="text-purple-400">&#125;;</p>
              </div>

              {/* Floating tech elements */}
              <motion.div
                className="absolute right-4 bottom-4 w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center backdrop-blur-sm"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-purple-400 font-bold text-xs">React</span>
              </motion.div>
              <motion.div
                className="absolute left-6 bottom-8 w-14 h-14 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center backdrop-blur-sm"
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-blue-400 font-bold text-xs">TS</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Title and Details */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideIn("right")}
            className="flex flex-col justify-center"
          >
            <span className="text-purple-500 font-bold text-sm tracking-wider uppercase mb-2">
              My Core Focus
            </span>
            <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neutral-50 to-neutral-400 mb-6">
              What I Do
            </h2>
            <p className="text-neutral-400 text-lg leading-relaxed mb-10">
              I love building functional, clean, and beautiful web interfaces. Bridging the gap between design concepts and production-ready code is my specialty.
            </p>

            {/* Service boxes */}
            <div className="flex flex-col gap-6">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="flex items-start gap-5 p-5 rounded-2xl border border-neutral-900 bg-neutral-950/40 hover:bg-neutral-900/40 transition-colors duration-300"
                >
                  <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-50 flex items-center justify-center shrink-0">
                    {service.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-neutral-200 mb-1">{service.title}</h4>
                    <p className="text-neutral-400 text-sm leading-relaxed">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
