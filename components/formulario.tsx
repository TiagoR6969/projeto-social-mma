"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { MessageCircle, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

const modalidades = ["Jiu-Jitsu", "Judô", "MMA", "Defesa Pessoal"]
const diasSemana = [
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
]
const horarios = ["19:00 - Kids", "20:00 - Adultos"]

interface FormularioProps {
  whatsappNumber?: string
  titulo?: string
}

export function Formulario({
  whatsappNumber = "5594999999999",
  titulo = "FAÇA SUA INSCRIÇÃO",
}: FormularioProps = {}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const [formData, setFormData] = useState({
    nome: "",
    idade: "",
    modalidade: "",
    dia: "",
    horario: "",
    data: "",
    mensagem: "",
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const message = `Olá, gostaria de participar do projeto.

Nome: ${formData.nome}
Idade: ${formData.idade}
Modalidade: ${formData.modalidade}
Dia: ${formData.dia}
Horário: ${formData.horario}
Data escolhida: ${formData.data}
${formData.mensagem ? `Mensagem: ${formData.mensagem}` : ""}`

    const encodedMessage = encodeURIComponent(message)
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodedMessage}`,
      "_blank"
    )
  }

  return (
    <section
      id="formulario"
      className="py-24 bg-background relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5" />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
            <span className="text-gradient">{titulo}</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Preencha o formulário e entre em contato conosco
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <form
            onSubmit={handleSubmit}
            className="bg-card rounded-2xl border border-border p-8 space-y-6 hover:border-primary/30 transition-colors duration-300"
          >
            {/* Nome */}
            <div className="space-y-2">
              <Label htmlFor="nome" className="text-foreground">
                Nome completo *
              </Label>
              <Input
                id="nome"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                placeholder="Digite seu nome completo"
                required
                className="bg-input border-border focus:border-primary"
              />
            </div>

            {/* Idade */}
            <div className="space-y-2">
              <Label htmlFor="idade" className="text-foreground">
                Idade *
              </Label>
              <Input
                id="idade"
                name="idade"
                type="number"
                value={formData.idade}
                onChange={handleChange}
                placeholder="Digite sua idade"
                min="4"
                max="100"
                required
                className="bg-input border-border focus:border-primary"
              />
            </div>

            {/* Modalidade */}
            <div className="space-y-2">
              <Label className="text-foreground">Modalidade *</Label>
              <Select
                value={formData.modalidade}
                onValueChange={(value) => handleSelectChange("modalidade", value)}
                required
              >
                <SelectTrigger className="bg-input border-border focus:border-primary">
                  <SelectValue placeholder="Selecione a modalidade" />
                </SelectTrigger>
                <SelectContent>
                  {modalidades.map((modalidade) => (
                    <SelectItem key={modalidade} value={modalidade}>
                      {modalidade}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Dia da semana */}
            <div className="space-y-2">
              <Label className="text-foreground">Dia da semana *</Label>
              <Select
                value={formData.dia}
                onValueChange={(value) => handleSelectChange("dia", value)}
                required
              >
                <SelectTrigger className="bg-input border-border focus:border-primary">
                  <SelectValue placeholder="Selecione o dia" />
                </SelectTrigger>
                <SelectContent>
                  {diasSemana.map((dia) => (
                    <SelectItem key={dia} value={dia}>
                      {dia}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Horário */}
            <div className="space-y-2">
              <Label className="text-foreground">Horário desejado *</Label>
              <Select
                value={formData.horario}
                onValueChange={(value) => handleSelectChange("horario", value)}
                required
              >
                <SelectTrigger className="bg-input border-border focus:border-primary">
                  <SelectValue placeholder="Selecione o horário" />
                </SelectTrigger>
                <SelectContent>
                  {horarios.map((horario) => (
                    <SelectItem key={horario} value={horario}>
                      {horario}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Data */}
            <div className="space-y-2">
              <Label htmlFor="data" className="text-foreground">
                Data para início
              </Label>
              <Input
                id="data"
                name="data"
                type="date"
                value={formData.data}
                onChange={handleChange}
                className="bg-input border-border focus:border-primary"
              />
            </div>

            {/* Mensagem */}
            <div className="space-y-2">
              <Label htmlFor="mensagem" className="text-foreground">
                Mensagem (opcional)
              </Label>
              <Textarea
                id="mensagem"
                name="mensagem"
                value={formData.mensagem}
                onChange={handleChange}
                placeholder="Deixe uma mensagem adicional..."
                rows={4}
                className="bg-input border-border focus:border-primary resize-none"
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-6 text-lg transition-all duration-300 hover:scale-[1.02]"
              style={{
                boxShadow: "0 0 30px rgba(34, 197, 94, 0.4)",
              }}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              ENVIAR INSCRIÇÃO
              <Send className="w-4 h-4 ml-2" />
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Ao enviar, você será redirecionado para o WhatsApp do projeto
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
