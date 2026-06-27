"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import {
  Shield,
  Swords,
  Heart,
  HandHeart,
  Dumbbell,
  Target,
  Users,
  GraduationCap,
} from "lucide-react"

const benefits = [
  {
    icon: Shield,
    title: "Disciplina",
    description: "Desenvolva autocontrole e foco através do treinamento",
  },
  {
    icon: Swords,
    title: "Defesa Pessoal",
    description: "Aprenda técnicas eficazes de proteção pessoal",
  },
  {
    icon: Heart,
    title: "Saúde",
    description: "Melhore sua condição física e mental",
  },
  {
    icon: HandHeart,
    title: "Respeito",
    description: "Cultive valores essenciais para a vida",
  },
  {
    icon: Dumbbell,
    title: "Condicionamento",
    description: "Aumente sua força, resistência e flexibilidade",
  },
  {
    icon: Target,
    title: "Foco",
    description: "Desenvolva concentração e determinação",
  },
  {
    icon: Users,
    title: "Inclusão Social",
    description: "Faça parte de uma comunidade acolhedora",
  },
  {
    icon: GraduationCap,
    title: "Desenvolvimento Infantil",
    description: "Ajude crianças a crescerem com valores sólidos",
  },
]

export function Beneficios() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="beneficios" className="py-24 bg-background relative">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
            <span className="text-gradient">BENEFÍCIOS</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            O que você ganha treinando conosco
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group"
            >
              <div className="relative h-full bg-card rounded-xl border border-border p-6 text-center transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(180,40,40,0.3)] overflow-hidden">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  {/* Icon container with animation */}
                  <motion.div
                    className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <benefit.icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </motion.div>

                  <h3 className="text-lg font-bold mb-2 text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>

                {/* Bottom border glow */}
                <div className="absolute bottom-0 left-1/4 right-1/4 h-0.5 bg-primary opacity-0 group-hover:opacity-100 transition-all duration-300 blur-sm" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
