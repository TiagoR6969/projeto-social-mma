"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

function PodioCarousel({ images, title }: { images: string[]; title: string }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1))
    }, 3000)
    return () => clearInterval(interval)
  }, [images.length])

  return (
    <div className="relative">
      <div className="relative aspect-video w-full max-w-3xl mx-auto overflow-hidden rounded-2xl bg-card border border-border">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -80 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={images[current] || "/placeholder.svg"}
              alt={`${title} ${current + 1}`}
              fill
              className="object-contain p-2"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Indicadores */}
      <div className="mt-5 flex justify-center gap-2">
        {images.map((_, index) => (
          <span
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === current ? "bg-primary w-6" : "bg-muted w-2"
            }`}
          />
        ))}
      </div>
    </div>
  )
}

const albums = [
  {
    title: "Alunos Kids",
    images: [
      "/images/gallery/kids-1.jpg",
      "/images/gallery/kids-2.jpg",
      "/images/gallery/kids-3.jpg",
      "/images/gallery/kids-4.jpg",
      "/images/gallery/kids-5.jpg",
      "/images/gallery/kids-6.jpg",
      "/images/gallery/kids-7.jpg",
    ],
  },
  {
    title: "Alunos Adultos",
    images: [
      "/images/gallery/adultos-1.jpg",
      "/images/gallery/adultos-2.jpg",
      "/images/gallery/adultos-3.jpg",
      "/images/gallery/adultos-4.jpg",
      "/images/gallery/adultos-5.jpg",
      "/images/gallery/adultos-6.jpg",
      "/images/gallery/adultos-7.jpg",
    ],
  },
  {
    title: "Pódio da Equipe",
    images: [
      "/images/gallery/podio-1.jpg",
      "/images/gallery/podio-2.jpg",
      "/images/gallery/podio-3.jpg",
      "/images/gallery/podio-4.jpg",
      "/images/gallery/podio-5.jpg",
      "/images/gallery/podio-6.jpg",
      "/images/gallery/podio-7.jpg",
      "/images/gallery/podio-8.jpg",
      "/images/gallery/podio-9.jpg",
      "/images/gallery/podio-10.jpg",
    ],
  },
]

export function Galeria() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedAlbum, setSelectedAlbum] = useState<number | null>(null)
  const [selectedImage, setSelectedImage] = useState<number>(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const openLightbox = (albumIndex: number, imageIndex: number) => {
    setSelectedAlbum(albumIndex)
    setSelectedImage(imageIndex)
    setLightboxOpen(true)
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
  }

  const nextImage = () => {
    if (selectedAlbum !== null) {
      setSelectedImage((prev) =>
        prev === albums[selectedAlbum].images.length - 1 ? 0 : prev + 1
      )
    }
  }

  const prevImage = () => {
    if (selectedAlbum !== null) {
      setSelectedImage((prev) =>
        prev === 0 ? albums[selectedAlbum].images.length - 1 : prev - 1
      )
    }
  }

  return (
    <section id="galeria" className="py-24 bg-background relative">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
            <span className="text-gradient">GALERIA DO PROJETO</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Momentos de dedicação e superação
          </p>
        </motion.div>

        {/* Albums */}
        <div className="space-y-16">
          {albums.map((album, albumIndex) => (
            <motion.div
              key={album.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: albumIndex * 0.1 }}
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-foreground flex items-center gap-3">
                <span className="w-2 h-8 bg-primary rounded-full" />
                {album.title}
              </h3>

              {albumIndex === 2 ? (
                <PodioCarousel images={album.images} title={album.title} />
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {album.images.map((image, imageIndex) => {
                    return (
                      <motion.div
                        key={image}
                        className="group relative aspect-square rounded-xl overflow-hidden border-2 border-transparent cursor-pointer hover:border-primary/50 transition-all duration-300"
                        whileHover={{ scale: 1.02 }}
                        onClick={() => openLightbox(albumIndex, imageIndex)}
                      >
                        <Image
                          src={image}
                          alt={`${album.title} ${imageIndex + 1}`}
                          fill
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute inset-0 shadow-[inset_0_0_30px_rgba(180,40,40,0)] group-hover:shadow-[inset_0_0_30px_rgba(180,40,40,0.5)] transition-all duration-300" />
                      </motion.div>
                    )
                  })}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && selectedAlbum !== null && (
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
            className="absolute top-4 right-4 z-50 text-foreground hover:bg-primary/20"
            onClick={closeLightbox}
          >
            <X className="w-6 h-6" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-50 text-foreground hover:bg-primary/20"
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
            className="absolute right-4 top-1/2 -translate-y-1/2 z-50 text-foreground hover:bg-primary/20"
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
              src={albums[selectedAlbum].images[selectedImage]}
              alt="Gallery image"
              fill
              className="object-contain rounded-xl"
            />
          </div>

          {/* Thumbnails */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {albums[selectedAlbum].images.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === selectedImage ? "bg-primary w-6" : "bg-muted"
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
    </section>
  )
}
