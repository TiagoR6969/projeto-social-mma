"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function IntroAnimation() {
  const [show, setShow] = useState(true)

  useEffect(() => {
    // Bloqueia o scroll enquanto a intro estiver ativa
    if (show) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }

    const timer = setTimeout(() => {
      setShow(false)
    }, 4200)

    return () => {
      clearTimeout(timer)
      document.body.style.overflow = ""
    }
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          onClick={() => setShow(false)}
        >
          {/* Imagem de fundo com zoom cinematografico */}
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('/images/hero-bg.jpg')` }}
            initial={{ scale: 1.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.35 }}
            transition={{ duration: 3.5, ease: "easeOut" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />

          {/* Brilho vermelho que pulsa */}
          <motion.div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at center, rgba(220,38,38,0.35) 0%, transparent 60%)",
            }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 0.8, 0.4], scale: [0.6, 1.1, 1] }}
            transition={{ duration: 2, ease: "easeOut", delay: 0.3 }}
          />

          {/* Texto estilo Netflix */}
          <div className="relative z-10 text-center px-4">
            <motion.h1
              className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter"
              initial={{ scale: 4, opacity: 0, letterSpacing: "0.5em" }}
              animate={{ scale: 1, opacity: 1, letterSpacing: "-0.02em" }}
              transition={{ duration: 1.6, ease: [0.2, 0.8, 0.2, 1], delay: 0.4 }}
            >
              <span
                className="text-primary"
                style={{
                  textShadow:
                    "0 0 30px rgba(220,38,38,0.8), 0 0 60px rgba(220,38,38,0.5)",
                }}
              >
                PROJETO
              </span>
            </motion.h1>

            <motion.div
              className="overflow-hidden mt-2"
              initial={{ width: 0 }}
              animate={{ width: "auto" }}
            >
              <motion.h2
                className="text-3xl md:text-5xl lg:text-6xl font-black tracking-[0.3em] text-foreground"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.6 }}
              >
                SOCIAL MMA
              </motion.h2>
            </motion.div>

            {/* Linha vermelha que cresce */}
            <motion.div
              className="h-1 bg-primary mx-auto mt-6 rounded-full"
              style={{ boxShadow: "0 0 20px rgba(220,38,38,0.8)" }}
              initial={{ width: 0 }}
              animate={{ width: ["0%", "60%", "0%"] }}
              transition={{ duration: 2.2, ease: "easeInOut", delay: 1.8 }}
            />
          </div>

          {/* Dica para pular */}
          <motion.button
            className="absolute bottom-8 text-sm text-muted-foreground tracking-widest uppercase hover:text-foreground transition-colors"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 0.5 }}
          >
            Toque para pular
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
