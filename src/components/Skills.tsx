import { ReactNode } from "react"
import { motion } from "framer-motion"
import { 
  FaHtml5, FaCss3Alt, FaReact, FaBootstrap, 
  FaGithub, FaGitAlt, FaPython 
} from "react-icons/fa"
import { SiNextdotjs, SiTypescript, SiJquery, SiJavascript } from "react-icons/si"
import { FiMonitor, FiLayout, FiCode, FiTerminal } from "react-icons/fi"

interface SkillType {
  name: string
  icon: ReactNode
  bg: string
  border: string
}

export default function Skills() {
  const skillsList: SkillType[] = [
    { name: "HTML5", icon: <FaHtml5 className="text-[#E34F26]" size={24} />, bg: "rgba(227, 79, 38, 0.05)", border: "#E34F26" },
    { name: "CSS3", icon: <FaCss3Alt className="text-[#1572B6]" size={24} />, bg: "rgba(21, 114, 182, 0.05)", border: "#1572B6" },
    { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" size={22} />, bg: "rgba(247, 223, 30, 0.05)", border: "#F7DF1E" },
    { name: "TypeScript", icon: <SiTypescript className="text-[#3178C6]" size={22} />, bg: "rgba(49, 120, 198, 0.05)", border: "#3178C6" },
    { name: "React.js", icon: <FaReact className="text-[#61DAFB]" size={24} />, bg: "rgba(97, 218, 251, 0.05)", border: "#61DAFB" },
    { name: "Next.js", icon: <SiNextdotjs className="text-[#9ca3af]" size={24} />, bg: "rgba(156, 163, 175, 0.05)", border: "#9ca3af" },
    { name: "jQuery", icon: <SiJquery className="text-[#0769AD]" size={24} />, bg: "rgba(7, 105, 173, 0.05)", border: "#0769AD" },
    { name: "Python", icon: <FaPython className="text-[#3776AB]" size={24} />, bg: "rgba(55, 118, 171, 0.05)", border: "#3776AB" },
    { name: "Bootstrap", icon: <FaBootstrap className="text-[#7952B3]" size={24} />, bg: "rgba(121, 82, 179, 0.05)", border: "#7952B3" },
    { name: "DOM Scripting", icon: <FiCode className="text-[#20c997]" size={24} />, bg: "rgba(32, 201, 151, 0.05)", border: "#20c997" },
    { name: "Responsive Web", icon: <FiMonitor className="text-[#0dcaf0]" size={24} />, bg: "rgba(13, 202, 240, 0.05)", border: "#0dcaf0" },
    { name: "UI / UX Design", icon: <FiLayout className="text-[#ffc107]" size={24} />, bg: "rgba(255, 193, 7, 0.05)", border: "#ffc107" },
    { name: "Git", icon: <FaGitAlt className="text-[#F05032]" size={24} />, bg: "rgba(240, 80, 50, 0.05)", border: "#F05032" },
    { name: "GitHub", icon: <FaGithub className="text-[#9ca3af]" size={24} />, bg: "rgba(156, 163, 175, 0.05)", border: "#9ca3af" },
    { name: "VS Code", icon: <FiTerminal className="text-[#007ACC]" size={24} />, bg: "rgba(0, 122, 204, 0.05)", border: "#007ACC" },
  ]

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-black">
      {/* Decorative Blob */}
      <div className="absolute right-1/4 bottom-1/4 w-96 h-96 rounded-full bg-blue-500/10 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-purple-500 font-bold text-sm tracking-wider uppercase mb-2 block">
            Technical Stack
          </span>
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neutral-50 to-neutral-400">
            Skills & Technologies
          </h2>
          <p className="text-neutral-400 mt-4 max-w-2xl mx-auto text-base">
            The technologies, frameworks, and tools I use to build high-performance, responsive web applications.
          </p>
        </motion.div>

        {/* Skill Capsules Grid */}
        <div className="flex flex-wrap justify-center gap-4 mt-12 max-w-4xl mx-auto">
          {skillsList.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              animate={{ 
                x: [0, 5, -5, 0], 
                y: [0, -6, 3, 0],
              }}
              transition={{
                opacity: { duration: 0.4, delay: index * 0.02 },
                scale: { duration: 0.4, delay: index * 0.02 },
                x: { duration: 5 + (index % 3), repeat: Infinity, ease: "easeInOut" },
                y: { duration: 6 + (index % 2), repeat: Infinity, ease: "easeInOut" },
              }}
              whileHover={{ 
                scale: 1.08, 
                zIndex: 10,
                boxShadow: `0 10px 30px -5px ${skill.border}20`,
                borderColor: skill.border,
                transition: { duration: 0.2 } 
              }} 
              className="flex items-center gap-3 px-5 py-3 rounded-full border border-neutral-900 bg-neutral-950/50 cursor-pointer transition-colors duration-300"
              style={{ 
                backgroundColor: skill.bg,
              }}
            >
              <div className="flex items-center justify-center shrink-0">
                {skill.icon}
              </div>
              <span className="font-semibold text-sm md:text-base text-neutral-200">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
