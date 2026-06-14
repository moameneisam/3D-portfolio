import { motion } from "framer-motion"
import { GraduationCap } from "lucide-react"

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-black">
      {/* Decorative Blob */}
      <div className="absolute left-1/2 bottom-1/10 -translate-x-1/2 w-96 h-96 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-purple-500 font-bold text-sm tracking-wider uppercase mb-2 block">
            Academic Background
          </span>
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neutral-50 to-neutral-400">
            Education
          </h2>
          <p className="text-neutral-400 mt-4 max-w-2xl mx-auto text-base mb-12">
            My academic foundation and field of technical specialization.
          </p>

          <div className="max-w-2xl mx-auto">
            <div className="relative rounded-2xl border border-neutral-900 bg-neutral-950/40 p-8 md:p-12 hover:border-neutral-800 transition-all duration-500 group shadow-2xl">
              {/* Card radial light glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/5 via-transparent to-blue-500/5 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 flex flex-col items-center">
                <div className="p-4 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 mb-6 flex items-center justify-center">
                  <GraduationCap className="h-10 w-10" />
                </div>
                
                <h3 className="text-2xl font-bold text-neutral-200 mb-2 group-hover:text-white transition-colors">
                  Bachelor of Computer Science
                </h3>
                <h4 className="text-lg font-semibold text-neutral-400 mb-6">
                  Lotus University, New Minia
                </h4>
                
                <div className="flex flex-wrap justify-center gap-3">
                  <span className="py-2 px-4 rounded-full text-xs font-semibold border border-neutral-800 bg-neutral-900/50 text-neutral-300">
                    Major: Software Engineering
                  </span>
                  <span className="py-2 px-4 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    2024 - Expected: 2028
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
