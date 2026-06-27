"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ArrowLeft, MapPin, Clock, Users, Baby, Dumbbell, X, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Formulario } from "@/components/formulario"

const aulasImages = [
  "/images/gallery/aulas-2.jpg",
  "/images/gallery/aulas-3.jpg",
  "/images/gallery/aulas-4.jpg",
  "/images/gallery/aulas-5.jpg",
  "/images/gallery/aulas-6.jpg",
]

const horarios = [
  {
    dia: "Quinta-feira",
    aviso: "Não haverá aulas no período da manhã",
    turmas: [
      { horario: "14h às 15h", descricao: "06 a 10 anos" },
      { horario: "15h às 16h", descricao: "Mais de 10 anos" },
      { horario: "16h às 17h", descricao: "Fraldinhas (até 5 anos)" },
      { horario: "18h às 19h", descricao: "Funcional" },
      { horario: "19h às 20h", descricao: "06 a 10 anos" },
      { horario: "20h às 21h", descricao: "10 a 14 anos" },
      { horario: "21h às 22h", descricao: "Mais de 15 anos" },
    ],
  },
  {
    dia: "Sexta-feira",
    turmas: [
      { horario: "09h às 10h", descricao: "Iniciantes (06 a 10 anos)" },
      { horario: "10h às 11h", descricao: "Iniciantes (Mais de 10 anos)" },
      { horario: "14h às 15h", descricao: "Iniciantes (06 a 10 anos)" },
      { horario: "15h às 16h", descricao: "Iniciantes (Mais de 10 anos)" },
      { horario: "16h às 17h", descricao: "Fraldinhas (até 5 anos)" },
      { horario: "18h às 19h", descricao: "Funcional" },
      { horario: "19h às 20h", descricao: "06 a 10 anos" },
      { horario: "20h às 21h", descricao: "10 a 14 anos" },
      { horario: "21h às 22h", descricao: "Mais de 15 anos" },
    ],
  },
  {
    dia: "Sábado",
    turmas: [
      { horario: "08h às 10h", descricao: "Todas as idades (Geral)" },
    ],
  },
]

export default function FilialSaoBentoPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)

  const openLightbox = (index: number) => {
    setSelectedImage(index)
    setLightboxOpen(true)
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
  }

  const nextImage = () => {
    setSelectedImage((prev) => (prev === aulasImages.length - 1 ? 0 : prev + 1))
  }

  const prevImage = () => {
    setSelectedImage((prev) => (prev === 0 ? aulasImages.length - 1 : prev - 1))
  }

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
      <section className="py-16 bg-gradient-to-b from-accent/10 to-transparent">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
              <MapPin className="w-10 h-10 text-accent" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
              <span className="text-gradient-gold">FILIAL SÃO BENTO</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nossa filial em São Bento leva o projeto social para mais uma comunidade,
              oferecendo aulas de artes marciais para todas as idades.
            </p>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Sobre a Filial
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                A filial de São Bento foi inaugurada com o objetivo de expandir o alcance do nosso projeto social, 
                levando as artes marciais para mais pessoas da região.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Com infraestrutura completa e professores qualificados, oferecemos aulas de Jiu-Jitsu, 
                MMA e Defesa Pessoal para crianças e adultos.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Nosso compromisso é o mesmo da sede principal: transformar vidas através do esporte, 
                disciplina e inclusão social.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-video rounded-2xl overflow-hidden border border-border"
            >
              <Image
                src="/images/gallery/aulas-1.jpg"
                alt="Filial São Bento"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 border-4 border-accent/30" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Horarios */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Horários de Aulas
            </h2>
            <p className="text-muted-foreground mb-6">
              Confira nossos horários para cada faixa etária
            </p>
            
            {/* Aviso Temporário */}
            <div className="bg-primary/10 border border-primary/30 rounded-xl p-4 max-w-3xl mx-auto">
              <p className="text-primary font-bold text-sm md:text-base">
                INFORMATIVO: NOVOS HORÁRIOS TEMPORÁRIOS
              </p>
              <p className="text-muted-foreground text-sm mt-2">
                Devido à paralisação na ponte TO/PA, ajustamos nossa logística priorizando a segurança dos professores. 
                <span className="text-primary font-semibold"> NÃO HAVERÁ AULAS NO PERÍODO DA MANHÃ, NOS DIAS DE QUINTA-FEIRA.</span>
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {horarios.map((item, index) => (
              <motion.div
                key={item.dia}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-background rounded-xl p-6 border border-border hover:border-accent/50 transition-all duration-500"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold">{item.dia}</h3>
                </div>
                
                {item.aviso && (
                  <p className="text-primary text-xs mb-3 bg-primary/10 rounded px-2 py-1">
                    {item.aviso}
                  </p>
                )}
                
                <div className="space-y-2">
                  {item.turmas.map((turma, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm">
                      <span className="text-accent font-medium whitespace-nowrap">{turma.horario}:</span>
                      <span className="text-muted-foreground">{turma.descricao}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria Aulas */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-gradient-gold">Aulas</span>
            </h2>
            <p className="text-muted-foreground">
              Momentos das nossas aulas na Filial São Bento
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {aulasImages.map((image, index) => (
              <motion.div
                key={image}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer border-2 border-transparent hover:border-accent/50 transition-all duration-300"
                onClick={() => openLightbox(index)}
              >
                <Image
                  src={image}
                  alt={`Aula ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Localizacao */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Localização
            </h2>
            <p className="text-muted-foreground">
              Venha nos visitar na Filial São Bento
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-card rounded-xl p-8 border border-border"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Endereço</h3>
                  <p className="text-muted-foreground">
                    São Bento - Marabá, PA
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Funcionamento</h3>
                  <p className="text-muted-foreground">
                    Segunda a Sexta: 18:00 às 21:30
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <a 
                  href="https://maps.app.goo.gl/sem4DhQS21NWQrs79" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    <MapPin className="w-4 h-4 mr-2" />
                    Abrir no Mapa
                  </Button>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative rounded-xl overflow-hidden border border-border h-[300px]"
            >
              <a 
                href="https://maps.app.goo.gl/sem4DhQS21NWQrs79" 
                target="_blank" 
                rel="noopener noreferrer"
                className="absolute inset-0 z-10"
              />
              <Image
                src="/images/mapa-sao-bento.png"
                alt="Localização Filial São Bento"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 border-2 border-accent/30 rounded-xl pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-card border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Venha fazer parte!</h2>
          <p className="text-muted-foreground mb-6">Matricule-se na Filial São Bento</p>
          <a href="#formulario">
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              Matricule-se Agora
            </Button>
          </a>
        </div>
      </section>

      {/* Formulário de Inscrição */}
      <Formulario
        whatsappNumber="5563991179652"
        titulo="MATRICULE-SE NA FILIAL"
      />

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center"
          onClick={closeLightbox}
        >
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 z-50 text-foreground hover:bg-accent/20"
            onClick={closeLightbox}
          >
            <X className="w-6 h-6" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-50 text-foreground hover:bg-accent/20"
            onClick={(e) => {
              e.stopPropagation()
              prevImage()
            }}
          >
            <ChevronLeft className="w-8 h-8" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-50 text-foreground hover:bg-accent/20"
            onClick={(e) => {
              e.stopPropagation()
              nextImage()
            }}
          >
            <ChevronRight className="w-8 h-8" />
          </Button>

          <div
            className="relative w-full max-w-4xl aspect-video mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={aulasImages[selectedImage]}
              alt="Aula"
              fill
              className="object-contain rounded-xl"
            />
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {aulasImages.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === selectedImage ? "bg-accent w-6" : "bg-muted"
                }`}
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedImage(index)
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </main>
  )
}
