import { ArrowUp, Github, Linkedin, Mail } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    })
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 border-t border-neutral-900 bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <h4 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neutral-50 to-neutral-400">
              Moamen Essam
            </h4>
            <p className="text-neutral-500 text-xs mt-1">
              &copy; {currentYear} All rights reserved.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/moamen-pixel"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full border border-neutral-900 bg-neutral-950 hover:bg-[#24292e] hover:border-[#24292e] text-neutral-400 hover:text-white transition-all"
              title="GitHub"
            >
              <Github className="h-4.5 w-4.5" />
            </a>
            <a
              href="https://linkedin.com/in/moamen-essam"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full border border-neutral-900 bg-neutral-950 hover:bg-[#0077b5] hover:border-[#0077b5] text-neutral-400 hover:text-white transition-all"
              title="LinkedIn"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <a
              href="mailto:moameneisam1@gmail.com"
              className="p-2.5 rounded-full border border-neutral-900 bg-neutral-950 hover:bg-[#ea4335] hover:border-[#ea4335] text-neutral-400 hover:text-white transition-all"
              title="Email"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
            <a
              href="https://wa.me/201090940804"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-full border border-neutral-900 bg-neutral-950 hover:bg-[#25d366] hover:border-[#25d366] text-neutral-400 hover:text-white transition-all"
              title="WhatsApp"
            >
              <FaWhatsapp className="h-4.5 w-4.5" />
            </a>
          </div>

          {/* Back to Top */}
          <div>
            <button
              onClick={scrollToTop}
              className="p-3 rounded-full border border-neutral-800 hover:bg-white hover:text-black text-neutral-400 transition-all duration-300"
              aria-label="Scroll to top"
              title="Back to top"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
