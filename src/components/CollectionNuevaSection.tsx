import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

import citta from "@/assets/citta.jpg";
import comoElSol from "@/assets/como-el-sol.jpg";
import miMente from "@/assets/mi-mente.jpg";
import anatomia from "@/assets/anatomia-resiliencia.jpg";
import huesos from "@/assets/huesos-y-flores.jpg";
import sakura from "@/assets/sakura.jpg";
import { Button } from "@/components/ui/button";

interface Painting {
  title: string;
  image: string;
  technique: string;
  description: string[];
  closing?: string[];
}

// Obras individuales, de la más reciente a la más antigua.
export const featuredPaintings: Painting[] = [
  {
    title: "Citta: Arquitectura Interior",
    image: citta,
    technique: "Técnica mixta sobre tela, 80 x 60 cm · Octubre 2026",
    description: [
      "En la búsqueda por comprender y conocer más sobre la mente, nace CITTA: una metáfora de ese territorio invisible que habitamos en silencio, donde los pensamientos se entrelazan, los recuerdos permanecen y lo consciente convive con aquello que aún no logramos descubrir.",
      "Como una arquitectura interior, la mente construye espacios, abre ventanas y guarda secretos. Hay lugares donde se acumula lo que hemos vivido, otros donde nacen nuevas ideas y rincones donde el ruido parece detenerse. Sobre nosotros, un espacio se extiende hacia lo desconocido, mientras en el centro permanece la posibilidad de encontrar quietud en medio de todo aquello que nos habita.",
      "CITTA nos invita a mirar hacia dentro y reconocer ese universo que existe dentro de cada uno, aunque compartimos muchas experiencias, cada uno construye y habita su propio mundo interior.",
    ],
    closing: [
      "Porque quizá pasamos gran parte de nuestra vida habitando nuestros pensamientos, sin detenernos a descubrir el lugar en el que nacen.",
      "Un lugar que solo nosotros conocemos y donde, de alguna manera, también vivimos.",
    ],
  },
];

export const individualPaintings: Painting[] = [
  {
    title: "Como el Sol",
    image: comoElSol,
    technique: "Óleo sobre tela, 50 x 50 cm",
    description: [
      "Como el Sol captura un momento lleno de luz y vida, en el que la llegada de la hija transforma todo a su alrededor. La joven, luce una corona de girasoles que simboliza la belleza natural y la energía vital que irradia. Su cabello, movido por el aire, se mezcla con algunos pétalos de los girasoles, dando una sensación de movimiento y frescura.",
      "Su sonrisa refleja una pureza y una alegría que iluminan la obra, mientras el corazón pintado en su costado izquierdo simboliza el amor y la conexión profunda con su ser interior.",
      "Como el Sol no solo es una representación de la hija, sino una metáfora de cómo su presencia, como el sol, trae luz, esperanza y claridad a la vida de la artista.",
    ],
  },
  {
    title: "Mi Mente",
    image: miMente,
    technique: "Óleo y hoja de oro sobre tela, 40 x 30 cm",
    description: [
      "Mi Mente es una obra profundamente introspectiva que busca dar forma a lo intangible, representando la mente como una entidad presente a menudo difícil de controlar. La artista explora su proceso personal de estar consciente, de no dejarse arrastrar por pensamientos vacíos.",
      "En esta obra, la mente se muestra como un rostro con los ojos cerrados, una representación simbólica de que no todo lo que nos dice la mente es cierto.",
      "Mi Mente es un reflejo del viaje hacia la autocomprensión, el control sobre el flujo de pensamientos y la constante búsqueda de la paz interior.",
    ],
  },
  {
    title: "Anatomía de la Resiliencia",
    image: anatomia,
    technique: "Técnica mixta sobre tela, 80 x 60 cm",
    description: [
      "Pinté este corazón para mostrar el universo que guardo dentro. En su interior pinté una constelación, símbolo del universo que vive dentro de mí, de la fuerza que me eleva cuando necesito recordar quién soy. El corazón está roto, pero sus grietas están unidas con oro, porque creo en la belleza que nace tras la fractura.",
      "En el exterior florecen un girasol y una rama de cerezo: dos presencias que sostienen mi mundo, los amores que siempre serán parte de mí. Afuera, una lluvia suave cae y forma charcos donde mi corazón se refleja.",
      "Anatomía de la resiliencia es mi mapa emocional: mi herida, mi luz, mi amor y mi alma. Es el recordatorio de que incluso con grietas, sigo brillando desde adentro.",
    ],
  },
  {
    title: "Huesos y Flores",
    image: huesos,
    technique: "Técnica mixta sobre tela, 80 x 60 cm",
    description: [
      "Pinté Huesos y flores para el Día de Muertos, como un diálogo entre la ausencia y la vida que persiste. En el centro, un esqueleto del que brotan dos flores de cempasúchil desde el costado: son la vida que renace desde lo marchito.",
      "El fondo dorado envuelve la escena como un espacio fuera del tiempo, un plano donde lo humano se vuelve luz. No es oro terrenal, sino un brillo espiritual, el resplandor de lo que no muere.",
      "Siete velas acompañan la figura; una de ellas se ha apagado, mientras las otras arden con llamas grandes que dejan un hilo de humo, como si el aire guardara el suspiro de quienes partieron.",
    ],
  },
  {
    title: "Sakura",
    image: sakura,
    technique: "Óleo sobre tela, 50 x 50 cm",
    description: [
      "Sakura retrata a un joven sonriendo mientras escucha música, envuelto por la sutil caída de las flores del Sakura.",
      "La escena refleja un momento de calma y alegría, donde lo cotidiano se funde con la belleza simbólica del sakura, flor que representa la fragilidad, pero también la renovación y la esperanza.",
      "Él es una persona muy especial en mi vida. Su luz y alegría son tan genuinas como la flor del cerezo: brillan con fuerza incluso después del invierno. Aunque ha enfrentado momentos difíciles, nunca pierde su capacidad de sonreír, de contagiar paz y optimismo.",
    ],
  },
];

const CollectionNuevaSection = () => {
  const [selected, setSelected] = useState<Painting | null>(null);

  return (
    <section id="obras" className="py-20 md:py-32 bg-muted/20">
      <div className="container max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-light text-charcoal tracking-wide mb-3">
            Obras
          </h2>
          <div className="gold-line w-24 mx-auto" />
        </motion.div>

        <div className="space-y-20">
          {featuredPaintings.map((painting) => (
            <div key={painting.title} className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="group cursor-pointer relative overflow-hidden shadow-lg md:sticky md:top-28"
                onClick={() => setSelected(painting)}
              >
                <img
                  src={painting.image}
                  alt={painting.title}
                  loading="lazy"
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-500 flex items-end">
                  <div className="p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <p className="font-display text-xl tracking-wide text-primary-foreground">
                      {painting.title}
                    </p>
                    <p className="font-body text-sm font-light tracking-wider text-primary-foreground/70">
                      {painting.technique}
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.15 }}
              >
                <h3 className="font-display text-3xl md:text-4xl font-light text-charcoal mb-2">
                  {painting.title}
                </h3>
                <p className="font-body text-sm tracking-wider text-gold uppercase mb-6">
                  {painting.technique}
                </p>
                <div className="gold-line w-12 mb-6" />
                {painting.description.map((p, i) => (
                  <p key={i} className="font-body text-warm-gray text-base md:text-lg font-light leading-relaxed mb-4">
                    {p}
                  </p>
                ))}
                {painting.closing?.map((p, i) => (
                  <p key={`c-${i}`} className="font-body text-warm-gray text-base md:text-lg font-light leading-relaxed mb-4 italic">
                    {p}
                  </p>
                ))}
                <p className="font-body text-sm tracking-[0.2em] text-charcoal uppercase mt-8">
                  Mina Maldonado
                </p>
              </motion.div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mt-20">
          {individualPaintings.map((painting, i) => (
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
                  <p className="font-display text-xl tracking-wide text-primary-foreground">
                    {painting.title}
                  </p>
                  <p className="font-body text-sm font-light tracking-wider text-primary-foreground/70">
                    {painting.technique}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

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
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 z-10 p-2 text-warm-gray hover:text-charcoal transition-colors"
                aria-label="Cerrar"
              >
                <X size={24} />
              </Button>
              <div className="grid md:grid-cols-2 gap-0">
                <div className={selected.closing ? "aspect-square md:aspect-auto flex items-center justify-center bg-muted/30 p-6" : "aspect-[3/4] md:aspect-auto"}>
                  <img
                    src={selected.image}
                    alt={selected.title}
                    className={selected.closing ? "w-full h-full object-contain" : "w-full h-full object-cover"}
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
                  {selected.closing?.map((p, i) => (
                    <p key={`c-${i}`} className="font-body text-warm-gray text-base font-light leading-relaxed mb-4 italic">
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

export default CollectionNuevaSection;
