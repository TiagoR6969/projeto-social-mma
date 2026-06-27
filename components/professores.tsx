"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Award, Users } from "lucide-react"

const professores = [
  {
    name: "Prof. Rodrigo Cardoso",
    role: "Fundador & Professor Principal",
    image: "/images/professor-rodrigo.jpg",
    specialties: ["Jiu-Jitsu", "MMA", "Defesa Pessoal"],
    description:
      "Faixa preta de Jiu-Jitsu com mais de 15 anos de experiência. Fundador do Projeto Social MMA em Marabá.",
    glowColor: "red",
    link: "/professor-rodrigo",
  },
]

export function Professores() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      id="professores"
      className="py-24 bg-secondary/30 relative overflow-hidden"
    >
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
            <span className="text-gradient">NOSSOS PROFESSORES</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Profissionais dedicados a transformacao atraves do esporte
          </p>
        </motion.div>

        {/* Grid dos Professores */}
        <div className="grid md:grid-cols-1 gap-8 max-w-md mx-auto mb-12">
          {professores.map((professor, index) => (
            <motion.div
              key={professor.name}
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.2 }}
              className="group"
            >
              <div className="relative rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-500 bg-card">
                {/* Image */}
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src={professor.image}
                    alt={professor.name}
                    fill
                    className="object-cover object-center"
                  />
                  {/* Glow border */}
                  <div
                    className={`absolute inset-0 border-4 ${
                      professor.glowColor === "red"
                        ? "border-primary/50 group-hover:shadow-[0_0_40px_rgba(180,40,40,0.6)]"
                        : "border-accent/50 group-hover:shadow-[0_0_40px_rgba(212,175,55,0.6)]"
                    } transition-all duration-500`}
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-foreground mb-1">
                    {professor.name}
                  </h3>
                  <p
                    className={`text-sm font-medium mb-3 ${
                      professor.glowColor === "red"
                        ? "text-primary"
                        : "text-accent"
                    }`}
                  >
                    {professor.role}
                  </p>
                  <p className="text-muted-foreground text-sm mb-4">
                    {professor.description}
                  </p>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {professor.specialties.map((specialty) => (
                      <span
                        key={specialty}
                        className="px-3 py-1 text-xs font-medium bg-secondary rounded-full text-foreground/80"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>

                  {/* Saiba Mais button for Prof. Rodrigo */}
                  {professor.link && (
                    <Link href={professor.link}>
                      <Button
                        variant="outline"
                        className="w-full border-primary/50 text-primary hover:bg-primary/10 hover:border-primary transition-all duration-300"
                      >
                        <Award className="w-4 h-4 mr-2" />
                        Saiba Mais
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Link para Professores e Auxiliares */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <Link href="/professores-auxiliares" className="flex w-full justify-center">
            <Button
              size="lg"
              className="group relative flex w-full max-w-md items-center justify-center gap-2 overflow-hidden bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-primary-foreground font-bold h-auto whitespace-normal text-center px-6 py-4 sm:w-auto sm:px-8 sm:py-6 rounded-xl shadow-lg hover:shadow-[0_0_30px_rgba(180,40,40,0.5)] transition-all duration-500 hover:scale-105"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <Users className="w-5 h-5 shrink-0" />
              <span>Conheça nossos Professores &amp; Auxiliares</span>
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
