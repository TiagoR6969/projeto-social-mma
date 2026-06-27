"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Award, Heart, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SobreProfessor } from "@/components/sobre-professor"
import { useState } from "react"

const fotos = [
  { src: "/images/familia/poster-em-casa.jpg", alt: "Professor Rodrigo com os dois filhos no octogono" },
  { src: "/images/familia/familia-completa.jpg", alt: "Professor Rodrigo com a esposa e os dois filhos" },
  { src: "/images/familia/tatame-filhos.jpg", alt: "Professor Rodrigo segurando os filhos de kimono no tatame" },
  { src: "/images/familia/poster-policia-faixa.jpg", alt: "Professor Rodrigo policial e faixa-preta" },
  { src: "/images/familia/aluna-academia.jpg", alt: "Professor Rodrigo com aluna na academia" },
  { src: "/images/familia/policia-tiro.jpg", alt: "Professor Rodrigo durante treinamento policial" },
  { src: "/images/familia/faixa-crianca.jpg", alt: "Professor Rodrigo ajustando a faixa de uma crianca" },
  { src: "/images/familia/aula-perfil.jpg", alt: "Professor Rodrigo ministrando aula" },
  { src: "/images/familia/comunidade-indigena.jpg", alt: "Professor Rodrigo com a familia em comunidade" },
  ]

export default function ProfessorRodrigoPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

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
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
                <span className="text-gradient">PROF. RODRIGO</span>
                <br />
                <span className="text-foreground">CARDOSO</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Faixa preta de Jiu-Jitsu e fundador do Projeto Social MMA em Marabá. 
                Dedicado à transformação de vidas através das artes marciais, 
                Rodrigo combina sua paixão pelo esporte com o amor pela família.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-primary">
                  <Award className="w-5 h-5" />
                  <span>Faixa Preta Jiu-Jitsu</span>
                </div>
                <div className="flex items-center gap-2 text-primary">
                  <Users className="w-5 h-5" />
                  <span>+100 Alunos</span>
                </div>
                <div className="flex items-center gap-2 text-primary">
                  <Heart className="w-5 h-5" />
                  <span>Pai de Família</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{
                opacity: 1,
                x: 0,
                y: [0, -16, 0],
              }}
              transition={{
                opacity: { duration: 0.8 },
                x: { duration: 0.8 },
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              }}
              className="relative w-64 h-64 md:w-80 md:h-80 mx-auto"
            >
              <div className="relative w-full h-full rounded-full overflow-hidden ring-4 ring-primary/40 shadow-2xl shadow-primary/30 bg-black">
                <Image
                  src="/images/professor-rodrigo-circulo.png"
                  alt="Professor Rodrigo Cardoso"
                  fill
                  className="object-contain object-[center_30%] scale-[0.95]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About */}
      <SobreProfessor />

      {/* Gallery */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Galeria de Fotos
            </h2>
            <p className="text-muted-foreground">
              Momentos especiais do Professor Rodrigo e sua família
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {fotos.map((foto, index) => (
              <motion.div
                key={foto.src}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
                onClick={() => setSelectedImage(foto.src)}
              >
                <div className="relative aspect-square rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-500">
                  <Image
                    src={foto.src}
                    alt={foto.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_rgba(180,40,40,0.3)] transition-all duration-500 rounded-xl" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-background/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="relative"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage}
              alt="Foto ampliada"
              width={1080}
              height={1080}
              className="object-contain w-auto h-auto max-w-[90vw] max-h-[85vh] rounded-xl"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/80 flex items-center justify-center text-white hover:bg-primary transition-colors"
            >
              X
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* CTA */}
      <section className="py-16 bg-card border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Treine com o Professor Rodrigo</h2>
          <p className="text-muted-foreground mb-6">Venha fazer parte do Projeto Social MMA</p>
          <Link href="/#formulario">
            <Button className="bg-primary hover:bg-primary/90">
              Matricule-se Agora
            </Button>
          </Link>
        </div>
      </section>
    </main>
  )
}
