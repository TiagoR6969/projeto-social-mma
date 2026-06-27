"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Clock, Users, Baby } from "lucide-react"

const schedule = [
  { day: "Segunda-feira", kids: "19:00 às 20:00", adults: "20:00 às 22:00" },
  { day: "Terça-feira", kids: "19:00 às 20:00", adults: "20:00 às 22:00" },
  { day: "Quarta-feira", kids: "19:00 às 20:00", adults: "20:00 às 22:00" },
  { day: "Quinta-feira", kids: "19:00 às 20:00", adults: "20:00 às 22:00" },
  { day: "Sexta-feira", kids: "19:00 às 20:00", adults: "20:00 às 22:00" },
]

export function Horarios() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="horarios" className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
            <span className="text-gradient">HORÁRIOS DE TREINO</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Confira nossos horários de aulas
          </p>
        </motion.div>

        {/* Schedule Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {schedule.map((item, index) => (
            <motion.div
              key={item.day}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative h-full bg-card rounded-xl border border-border p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(180,40,40,0.3)] overflow-hidden">
                {/* Neon top border */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary/80 to-primary opacity-50 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Day */}
                <div className="flex items-center gap-2 mb-6">
                  <Clock className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-bold text-foreground">{item.day}</h3>
                </div>

                {/* Kids Schedule */}
                <div className="mb-4 p-4 bg-muted/50 rounded-lg border border-border group-hover:border-primary/30 transition-colors duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    <Baby className="w-4 h-4 text-accent" />
                    <span className="text-sm font-semibold text-accent">Kids</span>
                  </div>
                  <p className="text-foreground font-mono text-lg">{item.kids}</p>
                </div>

                {/* Adults Schedule */}
                <div className="p-4 bg-muted/50 rounded-lg border border-border group-hover:border-primary/30 transition-colors duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-4 h-4 text-primary" />
                    <span className="text-sm font-semibold text-primary">Adultos</span>
                  </div>
                  <p className="text-foreground font-mono text-lg">{item.adults}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 flex flex-wrap justify-center gap-6"
        >
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-accent" />
            <span className="text-muted-foreground">Turma Kids (até 14 anos)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-muted-foreground">Turma Adultos (15+ anos)</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
