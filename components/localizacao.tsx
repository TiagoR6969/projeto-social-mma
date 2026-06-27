"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { MapPin, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Localizacao() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const openMaps = () => {
    window.open(
      "https://maps.app.goo.gl/odhM1fTYf8wmwgzk9",
      "_blank"
    )
  }

  return (
    <section id="localizacao" className="py-24 bg-secondary/30 relative">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
            <span className="text-gradient">ONDE ESTAMOS</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Venha nos visitar e conhecer o projeto
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative aspect-video lg:aspect-square rounded-xl overflow-hidden border border-border"
          >
            <a 
              href="https://maps.app.goo.gl/odhM1fTYf8wmwgzk9" 
              target="_blank" 
              rel="noopener noreferrer"
              className="absolute inset-0 z-10"
            />
            <Image
              src="/images/mapa-projeto.png"
              alt="Localização Projeto Social MMA"
              fill
              className="object-cover"
            />
            {/* Red border glow */}
            <div className="absolute inset-0 border-2 border-primary/30 rounded-xl pointer-events-none" />
          </motion.div>

          {/* Location Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-card rounded-xl border border-border p-8 hover:border-primary/50 transition-all duration-300">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    Marabá - Pará
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Estamos localizados na cidade de Marabá, no estado do Pará.
                    Venha conhecer nosso espaço e fazer parte do projeto social
                    que transforma vidas através das artes marciais.
                  </p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>Amplo espaço para treinos</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>Tatame profissional</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>Ambiente seguro e acolhedor</span>
                </div>
              </div>

              <Button
                onClick={openMaps}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 text-lg transition-all duration-300 hover:scale-[1.02] glow-red"
              >
                <MapPin className="w-5 h-5 mr-2" />
                ABRIR NO MAPA
                <ExternalLink className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
