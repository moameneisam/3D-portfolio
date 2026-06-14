import { motion } from "framer-motion"
import { Terminal, Award } from "lucide-react"

export default function Experience() {
  const cardVariantsLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
  }

  const cardVariantsRight = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
  }

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-black">
      {/* Decorative Blob */}
      <div className="absolute right-1/10 top-1/4 w-96 h-96 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-purple-500 font-bold text-sm tracking-wider uppercase mb-2 block">
            Career Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neutral-50 to-neutral-400">
            Training & Experience
          </h2>
          <p className="text-neutral-400 mt-4 max-w-2xl mx-auto text-base">
            My professional development, internships, and hands-on technical learning history.
          </p>
        </motion.div>

        {/* Timeline wrapper */}
        <div className="relative mt-12 before:absolute before:left-4 md:before:left-1/2 before:top-2 before:bottom-2 before:w-[2px] before:bg-neutral-900 before:z-0">
          
          {/* Item 1 - DEPI (Left Card) */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12 mb-12">
            <motion.div
              variants={cardVariantsLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="relative md:text-right flex flex-col md:items-end justify-center z-10 pl-10 md:pl-0"
            >
              {/* Timeline Indicator Dot */}
              <div className="absolute left-[9px] md:left-auto md:right-0 top-1/2 -translate-y-1/2 md:translate-x-[25px] w-4.5 h-4.5 rounded-full border-[3px] border-purple-500 bg-black z-20" />

              <div className="w-full max-w-lg rounded-2xl border border-neutral-900 bg-neutral-950/40 p-6 hover:border-neutral-800 transition-colors duration-300">
                <div className="flex flex-col sm:flex-row md:flex-row-reverse justify-between items-start sm:items-center mb-4 gap-2">
                  <span className="inline-block px-3 py-1.5 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    Oct 2024 - Present
                  </span>
                  <h3 className="text-lg font-bold text-neutral-200 flex items-center gap-3">
                    <Terminal className="h-5 w-5 text-purple-400 shrink-0" />
                    <span>Front-end Trainee</span>
                  </h3>
                </div>
                <h4 className="text-sm font-semibold text-neutral-400 mb-4">Digital Egypt Pioneers Initiative (DEPI)</h4>
                <ul className="text-neutral-500 text-sm leading-relaxed space-y-2 list-disc list-inside md:list-none">
                  <li>Intensive training program focusing on modern React.js architectures.</li>
                  <li>Learning full-stack integration concepts and building responsive client applications.</li>
                  <li>Applying industry-standard best coding practices and version control.</li>
                </ul>
              </div>
            </motion.div>
            <div className="hidden md:block" />
          </div>

          {/* Item 2 - ITI (Right Card) */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12">
            <div className="hidden md:block" />
            <motion.div
              variants={cardVariantsRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="relative flex flex-col justify-center z-10 pl-10 md:pl-0"
            >
              {/* Timeline Indicator Dot */}
              <div className="absolute left-[9px] md:left-0 top-1/2 -translate-y-1/2 md:-translate-x-[25px] w-4.5 h-4.5 rounded-full border-[3px] border-blue-500 bg-black z-20" />

              <div className="w-full max-w-lg rounded-2xl border border-neutral-900 bg-neutral-950/40 p-6 hover:border-neutral-800 transition-colors duration-300">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
                  <span className="inline-block px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    Jul 2024
                  </span>
                  <h3 className="text-lg font-bold text-neutral-200 flex items-center gap-3">
                    <Award className="h-5 w-5 text-blue-400 shrink-0" />
                    <span>Web Dev Trainee</span>
                  </h3>
                </div>
                <h4 className="text-sm font-semibold text-neutral-400 mb-4">Information Technology Institute (ITI)</h4>
                <ul className="text-neutral-500 text-sm leading-relaxed space-y-2 list-disc list-inside">
                  <li>Completed a 60-hour intensive summer training program in Web Development.</li>
                  <li>Built solid proficiency in HTML, CSS, Bootstrap, and JavaScript through practical projects.</li>
                </ul>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
