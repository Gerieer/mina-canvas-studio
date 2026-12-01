import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

import proyectoArte from "@/assets/proyecto-arte.jpg";
import proyectoMina from "@/assets/proyecto-mina.jpg";
import proyectoVerde from "@/assets/proyecto-verde.jpg";

interface Painting {
  title: string;
  image: string;
  technique: string;
  description: string[];
}

export const paintings: Painting[] = [
  {
    title: "Proyecto Arte",
    image: proyectoArte,
    technique: "Óleo sobre tela, 60 x 50 cm",
    description: [
      "Proyecto Arte es una obra que surge de una profunda reflexión personal, un proceso de autodescubrimiento y sanación. Realizada en una etapa de la vida en la que la artista confrontó las huellas de su infancia, esta pintura es un testimonio de su promesa interna: convertirse en pintora.",
      "La obra está impregnada de luz, tanto en su ejecución como en su mensaje. A través de tonos vibrantes y radiantes.",
      "En Proyecto Arte, la artista no solo honra su promesa de niña, sino que también invita al espectador a reflexionar sobre la importancia de sanar, de iluminar las sombras del pasado y de vivir en la luz de lo que somos en nuestro ser más auténtico.",
    ],
  },
  {
    title: "Proyecto Mina",
    image: proyectoMina,
    technique: "Óleo sobre tela, 60 x 50 cm",
    description: [
      "Proyecto Mina es una obra que refleja el poder y el renacer del autoestima, un testimonio visual de la fuerza interna y la autenticidad que la artista ha logrado abrazar. La pintura irradia empoderamiento, proyectando una energía vibrante y luminosa.",
      "A través de una paleta de luces, la artista transmite la idea de que no existe una sola luz que ilumine el camino, sino muchas. Cada destello representa un momento de claridad, una chispa de fuerza que se suma al crecimiento personal y colectivo.",
      "Proyecto Mina invita al espectador a reflexionar sobre cómo, a través de la luz interior, podemos iluminar el camino no solo para nosotros mismos, sino también para quienes nos rodean.",
    ],
  },
  {
    title: "Proyecto Verde",
    image: proyectoVerde,
    technique: "Óleo sobre tela, 60 x 50 cm",
    description: [
      "Proyecto Verde es una obra que captura la memoria de un personaje que dejó una huella en la artista, pero cuya presencia no se traduce en una representación exacta. La obra crea un ambiente único y diferente, alejado de lo común.",
      "La figura central, oculta su mirada, un detalle que refleja la desaparición de la imagen completa en la memoria de la artista.",
      "Proyecto Verde es también un testimonio de la idealización de una relación y cómo, con el tiempo, esa idealización cambia.",
    ],
  },
];

const GallerySection = () => {
  const [selected, setSelected] = useState<Painting | null>(null);

  return (
    <section id="gallery" className="py-20 md:py-32 bg-background">
      <div className="container max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-light text-charcoal tracking-wide mb-3">
            Colección: Proyectos
          </h2>
          <div className="gold-line w-24 mx-auto mb-6" />
          <p className="font-body text-warm-gray text-base md:text-lg font-light max-w-2xl mx-auto">
            Una selección de las obras más representativas de Mina. Cada obra refleja su estilo único y la esencia de la persona.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {paintings.map((painting, i) => (
            <motion.div
              key={painting.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group cursor-pointer relative overflow-hidden"
              onClick={() => setSelected(painting)}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={painting.image}
                  alt={painting.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-500 flex items-end">
                <div className="p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p className="font-display text-xl tracking-wide" style={{ color: "white" }}>
                    {painting.title}
                  </p>
                  <p className="font-body text-sm font-light tracking-wider" style={{ color: "rgba(255,255,255,0.7)" }}>
                    {painting.technique}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/80 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-background max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 z-10 p-2 text-warm-gray hover:text-charcoal transition-colors"
              >
                <X size={24} />
              </button>
              <div className="grid md:grid-cols-2 gap-0">
                <div className="aspect-[3/4] md:aspect-auto">
                  <img
                    src={selected.image}
                    alt={selected.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <h3 className="font-display text-3xl md:text-4xl font-light text-charcoal mb-2">
                    {selected.title}
                  </h3>
                  <p className="font-body text-sm tracking-wider text-gold uppercase mb-6">
                    {selected.technique}
                  </p>
                  <div className="gold-line w-12 mb-6" />
                  {selected.description.map((p, i) => (
                    <p key={i} className="font-body text-warm-gray text-base font-light leading-relaxed mb-4">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
