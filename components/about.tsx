"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import {
  Shield,
  Heart,
  Users,
  Swords,
  TrendingUp,
  Brain,
} from "lucide-react"

const values = [
  {
    icon: Shield,
    title: "Disciplina",
    description: "Desenvolvemos a autodisciplina através do treinamento constante",
  },
  {
    icon: Heart,
    title: "Respeito",
    description: "Ensinamos o respeito ao próximo dentro e fora do tatame",
  },
  {
    icon: Users,
    title: "Inclusão Social",
    description: "Abrimos portas para toda a comunidade sem distinção",
  },
  {
    icon: Swords,
    title: "Defesa Pessoal",
    description: "Técnicas eficazes para proteção pessoal e autoconfiança",
  },
  {
    icon: TrendingUp,
    title: "Desenvolvimento",
    description: "Promovemos o crescimento pessoal e profissional",
  },
  {
    icon: Brain,
    title: "Saúde Física e Mental",
    description: "Equilíbrio entre corpo e mente através do esporte",
  },
]

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="sobre" className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            <span className="text-gradient">SOBRE O PROJETO</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Nosso projeto social tem como missão transformar vidas através do
            Jiu-Jitsu, Judô e Defesa Pessoal. Trabalhamos disciplina, respeito,
            foco e inclusão social para crianças, jovens e adultos. Nosso
            objetivo é oferecer oportunidade, esporte e desenvolvimento pessoal
            para toda comunidade.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="group relative h-full p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(180,40,40,0.3)]">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-lg bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors duration-300">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
