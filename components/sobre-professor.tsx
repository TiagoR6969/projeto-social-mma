"use client"

import { motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"

const LINE_HEIGHT_REM = 1.85
const STEP = 5
const START_LINES = 5

const paragrafos = [
  "Rodrigo Cardoso da Silva, 35 anos, é casado com Jackeline Cardoso e pai de Sara Cardoso e Samuel Cardoso, que considera suas maiores bênçãos, sua principal motivação e o maior legado que deseja construir. Homem de fé, família e princípios, acredita que os verdadeiros resultados da vida não são medidos por cargos ou conquistas pessoais, mas pelo impacto que deixamos na vida das pessoas e pela herança de valores transmitida às futuras gerações.",
  "Praticante de artes marciais desde os 10 anos de idade, Rodrigo dedicou grande parte de sua vida ao desenvolvimento pessoal, ao esporte e à formação de pessoas. É faixa-preta de Jiu-Jitsu, professor de defesa pessoal e professor de defesa pessoal policial, tendo ministrado instruções para diversos cursos de formação e capacitação de policiais na cidade de Marabá.",
  "É graduado em Recursos Humanos, Bacharel em Teologia e atua há 10 anos como Cabo da Polícia Militar do Estado do Pará, profissão que reforçou ainda mais seu compromisso com a disciplina, o serviço e a proteção da sociedade.",
  "Movido pelo propósito de transformar vidas, fundou o Projeto MMA (Mateus Marinho Amâncio), reconhecido como o maior projeto social de artes marciais de Marabá. Atualmente, a iniciativa atende mais de 400 alunos e já possui uma extensão na cidade de São Bento do Tocantins, levando esporte, educação, valores e oportunidades para crianças, jovens e adultos.",
  "Muito além do ensino das técnicas de luta, Rodrigo desenvolveu uma metodologia própria baseada no desenvolvimento integral do ser humano. Sua visão é que o esporte deve servir como ferramenta para fortalecer não apenas o corpo, mas também a mente, as emoções, o caráter e a espiritualidade.",
  "Por isso, no Projeto MMA, cada aula vai além do tatame. Ao final dos treinamentos, os alunos participam de momentos de reflexão sobre a Palavra de Deus, princípios de espiritualidade, valores familiares e ensinamentos práticos para a vida cotidiana. Temas como disciplina, respeito, honestidade, perseverança, responsabilidade, fé e superação fazem parte da formação oferecida pelo projeto.",
  "Seu objetivo é preparar pessoas para vencer não apenas competições esportivas, mas também os desafios da vida, tornando-se cidadãos conscientes, líderes em suas comunidades e exemplos dentro de suas famílias.",
  "Ao longo dos anos, Rodrigo desenvolveu a convicção de que qualquer pessoa pode aprender quando recebe orientação adequada, incentivo e um ambiente acolhedor. Essa crença se tornou a base de sua metodologia de ensino.",
  "Com uma vida dedicada à família, à fé, à segurança pública, às artes marciais e à transformação social, Rodrigo Cardoso da Silva segue trabalhando para expandir o Projeto MMA e alcançar o objetivo de impactar mais de mil alunos, formando não apenas atletas, mas homens e mulheres preparados para viver com propósito, caráter e responsabilidade.",
]

const formacao = [
  "Casado com Jackeline Cardoso",
  "Pai de Sara Cardoso e Samuel Cardoso",
  "Cabo da Polícia Militar do Estado do Pará",
  "Bacharel em Teologia",
  "Graduado em Recursos Humanos",
  "Professor de Defesa Pessoal",
  "Professor de Defesa Pessoal Policial",
  "Faixa-Preta de Jiu-Jitsu",
  "Fundador e Líder do Projeto MMA (Mateus Marinho Amâncio)",
]

export function SobreProfessor() {
  const [lines, setLines] = useState(START_LINES)
  const [expanded, setExpanded] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)
  const [fullHeight, setFullHeight] = useState(0)

  useEffect(() => {
    const update = () => {
      if (contentRef.current) {
        setFullHeight(contentRef.current.scrollHeight)
      }
    }
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  const maxLines = fullHeight / (LINE_HEIGHT_REM * 16)

  const revealMore = () => {
    setLines((prev) => {
      const next = prev + STEP
      if (next >= maxLines) {
        setExpanded(true)
      }
      return next
    })
  }

  const collapse = () => {
    setLines(START_LINES)
    setExpanded(false)
  }

  const maxHeight = expanded ? fullHeight : lines * LINE_HEIGHT_REM * 16

  return (
    <section className="py-16 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
            Sobre o Professor
          </h2>
          <p className="text-center text-sm text-muted-foreground mb-8">
            Toque em &ldquo;Continue lendo&rdquo; para revelar a história completa
          </p>

          {/* Bloco revelável */}
          <div className="relative rounded-2xl border border-border bg-background/40 p-6 md:p-8">
            <div
              className="overflow-hidden transition-[max-height] duration-500 ease-in-out"
              style={{ maxHeight: `${maxHeight}px` }}
            >
              <div ref={contentRef} className="space-y-4">
                {paragrafos.map((p, i) => (
                  <p
                    key={i}
                    className="text-muted-foreground leading-relaxed text-pretty"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* Gradiente quando recolhido */}
            {!expanded && (
              <div className="pointer-events-none absolute inset-x-0 bottom-16 h-20 bg-gradient-to-t from-background via-background/70 to-transparent" />
            )}
          </div>

          {/* Botão de controle */}
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={expanded ? collapse : revealMore}
              className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-6 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/20 active:scale-95"
            >
              {expanded ? "Mostrar menos" : "Continue lendo"}
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  expanded ? "rotate-180" : "animate-bounce"
                }`}
              />
            </button>
          </div>

          {/* Frase em destaque */}
          <blockquote className="my-10 border-l-4 border-primary pl-6 italic text-lg text-foreground/90 text-pretty">
            &ldquo;Através da metodologia que criei, sou capaz e tenho certeza de
            que consigo ensinar qualquer pessoa a lutar Jiu-Jitsu,
            independentemente da idade.&rdquo;
          </blockquote>

          {/* Formação e Atuação */}
          <div className="rounded-2xl border border-border bg-background/40 p-6 md:p-8">
            <h3 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="w-2 h-7 bg-primary rounded-full" />
              Formação e Atuação
            </h3>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
              {formacao.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-muted-foreground"
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Frase final */}
          <div className="mt-10 text-center">
            <blockquote className="text-lg md:text-xl font-medium text-foreground text-balance">
              &ldquo;Não formamos apenas atletas. Formamos cidadãos, fortalecemos
              famílias e transformamos vidas através da disciplina, da fé, do
              respeito e da oportunidade.&rdquo;
            </blockquote>
            <p className="mt-3 text-primary font-semibold">
              Rodrigo Cardoso da Silva
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
