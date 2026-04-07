"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import NeuralBackground from "@/components/flow-field-background"

const words = ["Hello", "Bonjour", "Ciao", "Olà", "やあ", "Hallå", "Guten tag", "হ্যালো"]

const wordVariants = {
  initial: { opacity: 0, y: 10 },
  enter: {
    opacity: 0.85,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2 },
  },
}

const slideUp = {
  initial: { y: 0 },
  exit: {
    y: "-100%",
    transition: { duration: 0.9, ease: "easeInOut" as const, delay: 0.1 },
  },
}

interface PreloaderProps {
  onComplete?: () => void
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [index, setIndex] = useState(0)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    if (index === words.length - 1) {
      setTimeout(() => {
        setIsExiting(true)
        setTimeout(() => {
          onComplete?.()
        }, 1000)
      }, 1000)
      return
    }

    setTimeout(
      () => setIndex((i) => i + 1),
      index === 0 ? 1000 : 400,
    )
  }, [index, onComplete])

  return (
    <motion.div
      variants={slideUp}
      initial="initial"
      animate={isExiting ? "exit" : "initial"}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
    >
      {/* Flow-field background */}
      <NeuralBackground
        className="absolute inset-0"
        color="#6366f1"
        trailOpacity={0.08}
        particleCount={700}
        speed={0.9}
      />

      {/* Dark vignette so text pops */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.6) 100%)" }}
      />

      {/* Word */}
      <motion.p
        key={index}
        variants={wordVariants}
        initial="initial"
        animate="enter"
        exit="exit"
        className="relative z-10 flex items-center gap-3 font-medium text-white text-4xl md:text-5xl lg:text-6xl select-none"
      >
        <span className="block w-2.5 h-2.5 rounded-full bg-indigo-400 shadow-[0_0_12px_#818cf8]" />
        {words[index]}
      </motion.p>

      {/* Progress bar */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 h-px bg-white/20 w-48 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <motion.div
          className="h-full bg-indigo-400"
          initial={{ width: "0%" }}
          animate={{ width: `${((index + 1) / words.length) * 100}%` }}
          transition={{ duration: 0.15, ease: "easeOut" }}
        />
      </motion.div>
    </motion.div>
  )
}
