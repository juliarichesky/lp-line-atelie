import polaroidBorboleta from "../../assets/polaroid-borboleta.png";
import polaroidMesa from "../../assets/polaroid-mesa.png";
import polaroidChaveiros from "../../assets/polaroid-chaveiros.png";
import polaroidBolsa from "../../assets/polaroid-bolsa.png";

const columns = [
  {
    src: polaroidBorboleta,
    alt: "Pregador de cortina em crochê com borboleta e flores",
    title: "Feito à mão",
    text: "Cada peça nasce ponto a ponto, com carinho no acabamento.",
  },
  {
    src: polaroidMesa,
    alt: "Mesa posta com sousplats de crochê em tons rosa",
    title: "Com afeto",
    text: "Detalhes pensados para deixar o dia a dia mais acolhedor.",
  },
  {
    src: polaroidChaveiros,
    alt: "Chaveiros em flor de crochê branco e rosa",
    title: "Sob medida",
    text: "Cores e combinações que acompanham a sua ideia.",
  },
  {
    src: polaroidBolsa,
    alt: "Bolsa de crochê branca com detalhes do mar em rosa",
    title: "Para presentear",
    text: "A si mesma, ou para alguém especial, feito com tempo e intenção.",
  },
];

const SoftMoments = () => {
  return (
    <section
      className="relative bg-[#f7ebe8]"
      aria-label="O que inspira o ateliê"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.9) 1.2px, transparent 1.3px)",
          backgroundSize: "14px 14px",
        }}
        aria-hidden="true"
      />

      <div className="relative py-10 sm:py-14 lg:py-16">
        <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4 lg:gap-3">
          {columns.map(({ src, alt, title, text }) => (
            <li key={title}>
              <figure className="group relative overflow-hidden">
                <img
                  src={src}
                  alt={alt}
                  className="aspect-3/4 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="absolute inset-0 flex items-center justify-center p-4 opacity-100 transition-opacity duration-300 lg:bg-transparent lg:opacity-0 lg:group-hover:opacity-100">
                  <div className="w-[min(100%,14rem)] bg-white/70 px-3.5 py-3 text-center backdrop-blur-[2px] sm:w-[min(100%,15.5rem)] sm:px-4 sm:py-3.5">
                    <p className="font-heading text-lg tracking-wide text-dark-chocolate sm:text-xl">
                      {title}
                    </p>
                    <p className="mt-1 font-body text-xs leading-relaxed text-aloewood sm:text-sm">
                      {text}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default SoftMoments;
