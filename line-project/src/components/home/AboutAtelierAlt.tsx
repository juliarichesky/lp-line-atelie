import donasImg from "../../assets/donas.png";
import OrnamentalDivider from "../OrnamentalDivider";
import {
  IconArrow,
  IconHeart,
  IconWhatsApp,
} from "../icons/BrandIcons";

/** Troque pelo número com DDI + DDD, só dígitos. Ex.: 5511999999999 */
const WHATSAPP_NUMBER = "5500000000000";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Oi! Vim pelo site do Linê Ateliê e quero fazer um pedido 💕",
)}`;

const CuteArrow = ({
  direction = "right",
  className = "",
}: {
  direction?: "left" | "right";
  className?: string;
}) => (
  <svg
    viewBox="0 0 72 40"
    className={`h-7 w-12 text-sakura sm:h-8 sm:w-14 ${className}`}
    fill="none"
    aria-hidden="true"
  >
    <g
      transform={
        direction === "left" ? "scale(-1,1) translate(-72,0)" : undefined
      }
    >
      <path
        d="M6 28 C22 8, 42 6, 58 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M50 12 L60 20 L48 26"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </svg>
);

/**
 * Variante de teste — narrativa central + donas
 */
const AboutAtelierAlt = () => {
  return (
    <section
      className="relative overflow-hidden bg-[#f7ebe8] pb-0"
      aria-labelledby="about-atelier-alt-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.9) 1.2px, transparent 1.3px)",
          backgroundSize: "14px 14px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-2xl px-5 pt-16 text-center sm:px-8 sm:pt-20">
        <p className="font-body text-[0.68rem] tracking-[0.34em] text-aloewood uppercase">
          Sobre o ateliê · teste
        </p>
        <h2
          id="about-atelier-alt-heading"
          className="mt-4 font-heading text-3xl leading-tight text-dark-chocolate sm:text-4xl"
        >
          Crochê personalizado, feito com carinho
        </h2>
        <OrnamentalDivider className="mt-6" variant="heart" />
        <p className="mt-6 font-body text-base leading-relaxed text-aloewood sm:text-lg">
          Peças sob medida no seu gosto — tudo{" "}
          <span className="font-medium text-milk-tea">100% feito à mão</span>,
          com cuidado em cada ponto{" "}
          <IconHeart className="inline-block h-4 w-4 -translate-y-px text-sakura" />
          .
        </p>
        <p className="mt-5 font-body text-sm leading-relaxed text-aloewood">
          WhatsApp e Direct · Envios para todo o Brasil · Adulto e infantil
        </p>
      </div>

      <div className="relative z-10 mx-auto max-w-lg px-5 py-10 text-center sm:py-12">
        <p className="font-body text-sm leading-relaxed text-aloewood sm:text-base">
          Quer algo exclusivo? Conta a ideia — a gente cria especial pra você.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/catalogo"
            className="inline-flex items-center gap-2 rounded-md bg-sakura px-5 py-2.5 font-body text-sm tracking-[0.12em] text-white uppercase transition-transform duration-300 hover:-translate-y-0.5 hover:bg-sakura/90"
          >
            Ver catálogo
            <IconArrow />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#8fd9a8] px-5 py-2.5 font-body text-sm tracking-[0.12em] text-[#1f5c38] uppercase transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#7ece9a]"
          >
            <IconWhatsApp className="h-5 w-5" />
            WhatsApp
          </a>
        </div>
      </div>

      <div className="relative z-10 mx-auto grid max-w-[90rem] items-center gap-3 px-3 lg:grid-cols-[minmax(11rem,0.72fr)_minmax(0,2.6fr)_minmax(11rem,0.72fr)] lg:gap-0 lg:px-2">
        <div className="order-2 self-center pb-4 text-center lg:order-1 lg:-mr-4 lg:pb-0 lg:text-right xl:-mr-8">
          <div className="inline-flex items-end gap-1.5">
            <div>
              <p className="font-heading text-3xl text-dark-chocolate">Jenny</p>
              <p className="mt-0.5 font-body text-[0.65rem] tracking-[0.22em] text-sakura uppercase">
                Dona · Crochê
              </p>
            </div>
            <CuteArrow direction="right" className="mb-1 hidden lg:block" />
          </div>
          <p className="mt-3 font-body text-sm leading-relaxed text-aloewood lg:ml-auto lg:max-w-[13.5rem]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        <div className="order-1 flex justify-center lg:order-2">
          <img
            src={donasImg}
            alt="Jenny e Débora, donas do Linê Ateliê"
            width={1536}
            height={1024}
            className="block h-auto w-full object-contain object-bottom"
            decoding="async"
          />
        </div>

        <div className="order-3 self-center pb-4 text-center lg:-ml-4 lg:pb-0 lg:text-left xl:-ml-8">
          <div className="inline-flex items-end gap-1.5 lg:flex-row-reverse">
            <div>
              <p className="font-heading text-3xl text-dark-chocolate">Débora</p>
              <p className="mt-0.5 font-body text-[0.65rem] tracking-[0.22em] text-sakura uppercase">
                Dona · Crochê
              </p>
            </div>
            <CuteArrow direction="left" className="mb-1 hidden lg:block" />
          </div>
          <p className="mx-auto mt-3 max-w-[13.5rem] font-body text-sm leading-relaxed text-aloewood lg:mx-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutAtelierAlt;
