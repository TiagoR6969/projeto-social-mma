"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const fotos = [
  {
    src: "/images/professor-matheus.jpg",
    alt: "Prof. Matheus Abreu",
    info: {
      name: "Prof. Matheus Abreu",
      role: "Professor de Judô",
      description:
        "Faixa preta de Judô, especialista em técnicas de projeção e imobilização. Dedicado ao ensino infantil e adulto, transmitindo disciplina e respeito em cada aula.",
      specialties: ["Judô", "Jiu-Jitsu", "Defesa Pessoal"],
    },
  },
  { src: "/images/equipe/auxiliar-1.jpg", alt: "Auxiliar faixa azul" },
  { src: "/images/equipe/auxiliar-2.jpg", alt: "Auxiliar faixa branca" },
  { src: "/images/equipe/auxiliar-3.jpg", alt: "Auxiliar faixa azul" },
  { src: "/images/equipe/auxiliar-4.jpg", alt: "Auxiliar faixa preta" },
  { src: "/images/equipe/auxiliar-5.jpg", alt: "Auxiliar faixa azul" },
  { src: "/images/equipe/auxiliar-6.jpg", alt: "Auxiliar faixa azul" },
]

export default function ProfessoresAuxiliaresPage() {
  const [selectedFoto, setSelectedFoto] = useState<(typeof fotos)[number] | null>(null)

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="w-5 h-5" />
            Voltar para Home
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="py-16 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <Users className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
              <span className="text-gradient">PROFESSOR E AUXILIARES</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Conheça a equipe dedicada que transforma vidas através das artes marciais. 
              Profissionais comprometidos com o desenvolvimento dos alunos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {fotos.map((foto, index) => (
              <motion.div
                key={foto.src}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={foto.info ? "group cursor-pointer" : "group"}
                onClick={foto.info ? () => setSelectedFoto(foto) : undefined}
              >
                <div className="relative aspect-square rounded-xl overflow-hidden border border-border transition-all duration-500">
                  <Image
                    src={foto.src}
                    alt={foto.alt}
                    fill
                    className="object-cover object-[center_20%] transition-transform duration-700"
                  />
                  {foto.info && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_rgba(180,40,40,0.3)] transition-all duration-500 rounded-xl" />
                      <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <p className="text-sm font-semibold text-foreground">{foto.info.name}</p>
                        <p className="text-xs text-primary">{foto.info.role}</p>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedFoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-background/95 flex items-center justify-center p-4"
          onClick={() => setSelectedFoto(null)}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className={
              selectedFoto.info
                ? "relative max-w-4xl w-full bg-card rounded-2xl overflow-hidden border border-border grid md:grid-cols-2"
                : "relative max-w-4xl max-h-[80vh] w-full"
            }
            onClick={(e) => e.stopPropagation()}
          >
            {selectedFoto.info ? (
              <>
                <div className="relative aspect-[3/4] md:aspect-auto md:min-h-[440px]">
                  <Image
                    src={selectedFoto.src}
                    alt={selectedFoto.alt}
                    fill
                    className="object-cover object-[center_20%]"
                  />
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                    {selectedFoto.info.name}
                  </h3>
                  <p className="text-primary font-medium mb-4">{selectedFoto.info.role}</p>
                  <p className="text-muted-foreground mb-6">{selectedFoto.info.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedFoto.info.specialties.map((s) => (
                      <span
                        key={s}
                        className="px-3 py-1 text-xs font-medium bg-secondary rounded-full text-foreground/80"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <Image
                src={selectedFoto.src}
                alt={selectedFoto.alt}
                fill
                className="object-contain"
              />
            )}
            <button
              onClick={() => setSelectedFoto(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/80 flex items-center justify-center text-white hover:bg-primary transition-colors z-10"
            >
              X
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* CTA */}
      <section className="py-16 bg-card border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Quer fazer parte da nossa equipe?</h2>
          <p className="text-muted-foreground mb-6">Entre em contato e conheça nosso projeto</p>
          <Link href="/#formulario">
            <Button className="bg-primary hover:bg-primary/90">
              Fale Conosco
            </Button>
          </Link>
        </div>
      </section>
    </main>
  )
}
