'use client'

import React from "react"
import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa"
 
interface SplineSceneBasicProps {
  onContactClick: () => void
}

export function SplineSceneBasic({ onContactClick }: SplineSceneBasicProps) {
  return (
    <Card className="w-full h-[500px] bg-black/[0.96] relative overflow-hidden border border-neutral-800/40">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />
      
      <div className="flex h-full">
        {/* Left content */}
        <div className="flex-1 p-6 md:p-12 relative z-10 flex flex-col justify-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
            Moamen Essam
          </h1>
          <p className="mt-2 text-lg md:text-xl font-medium text-purple-400">
            Frontend Developer
          </p>
          <p className="mt-4 text-neutral-400 text-sm md:text-base max-w-md leading-relaxed">
            A passionate Frontend Developer specializing in building responsive, high-performance web applications using modern web technologies.
          </p>

          {/* Social Icons */}
          <div className="flex gap-3 mt-6">
            <a
              href="https://github.com/moamen-pixel"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full border border-neutral-850 bg-neutral-950 hover:bg-[#24292e] hover:border-[#24292e] text-neutral-400 hover:text-white transition-all duration-200"
              title="GitHub"
            >
              <FaGithub size={18} />
            </a>
            <a
              href="https://linkedin.com/in/moamen-essam"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full border border-neutral-850 bg-neutral-950 hover:bg-[#0077b5] hover:border-[#0077b5] text-neutral-400 hover:text-white transition-all duration-200"
              title="LinkedIn"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href="mailto:moameneisam1@gmail.com"
              className="p-2 rounded-full border border-neutral-850 bg-neutral-950 hover:bg-[#ea4335] hover:border-[#ea4335] text-neutral-400 hover:text-white transition-all duration-200"
              title="Email"
            >
              <FaEnvelope size={18} />
            </a>
            <a
              href="https://wa.me/201090940804"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full border border-neutral-850 bg-neutral-950 hover:bg-[#25d366] hover:border-[#25d366] text-neutral-400 hover:text-white transition-all duration-200"
              title="WhatsApp"
            >
              <FaWhatsapp size={18} />
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mt-8">
            <button
              onClick={onContactClick}
              className="px-5 py-2.5 rounded-xl bg-white text-black font-semibold hover:bg-neutral-200 transition-colors shadow-md text-sm md:text-base cursor-pointer"
            >
              Let's Chat
            </button>
            <a
              href="#projects"
              className="px-5 py-2.5 rounded-xl border border-neutral-800 bg-neutral-900/40 hover:bg-neutral-900 text-white font-semibold transition-all text-sm md:text-base"
            >
              View Work
            </a>
          </div>
        </div>

        {/* Right content */}
        <div className="flex-1 relative">
          <SplineScene 
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </div>
      </div>
    </Card>
  )
}
