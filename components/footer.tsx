"use client"

import { motion } from "framer-motion"
import {
  Instagram,
  MapPin,
  Clock,
  Phone,
  MessageCircle,
} from "lucide-react"
import Link from "next/link"

const quickLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Professores", href: "#professores" },
  { label: "Galeria", href: "#galeria" },
  { label: "Horários", href: "#horarios" },
  { label: "Benefícios", href: "#beneficios" },
  { label: "Inscrição", href: "#formulario" },
  { label: "Instagram", href: "https://www.instagram.com/jiu.jitsummaof", external: true },
]

export function Footer() {
  return (
    <footer className="bg-card border-t border-border relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl md:text-3xl font-black mb-4">
              <span className="text-gradient">PROJETO SOCIAL</span>
              <br />
              <span className="text-foreground">MMA</span>
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              Transformando vidas através do esporte. Disciplina, respeito e
              inclusão social para crianças, jovens e adultos da comunidade.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-foreground">
              Links Rápidos
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-foreground">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>Marabá - Pará</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>
                  Seg - Sex
                  <br />
                  19:00 às 22:00
                </span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>(94) 99999-9999</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <a 
              href="https://www.instagram.com/techwebnew" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
              aria-label="Instagram TechWebNew"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <span>© {new Date().getFullYear()} @TechWebNew. Todos os direitos reservados.</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Feito com ❤️ para a comunidade
          </p>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <motion.a
        href="https://wa.me/5594999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors duration-300"
        style={{
          boxShadow: "0 0 30px rgba(34, 197, 94, 0.5)",
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        aria-label="Contato via WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </motion.a>
    </footer>
  )
}
