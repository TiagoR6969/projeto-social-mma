import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { IntroAnimation } from "@/components/intro-animation"
import { About } from "@/components/about"
import { Professores } from "@/components/professores"
import { Galeria } from "@/components/galeria"
import { Horarios } from "@/components/horarios"
import { Beneficios } from "@/components/beneficios"
import { Localizacao } from "@/components/localizacao"
import { Formulario } from "@/components/formulario"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <IntroAnimation />
      <Header />
      <Hero />
      <About />
      <Professores />
      <Galeria />
      <Horarios />
      <Beneficios />
      <Localizacao />
      <Formulario whatsappNumber="5594991901165" />
      <Footer />
    </main>
  )
}
