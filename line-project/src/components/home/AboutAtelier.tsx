import crochetBg from "../../assets/crochet-bg.jpg";
import flowerImg from "../../assets/flower.png";
import OrnamentalDivider from "../OrnamentalDivider";
import {
  IconHeart,
  IconWhatsApp,
} from "../icons/BrandIcons";

/** Troque pelo número com DDI + DDD, só dígitos. Ex.: 5511999999999 */
const WHATSAPP_NUMBER = "5500000000000";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Oi! Vim pelo site do Linê Ateliê e quero fazer um pedido 💕",
)}`;

const atelierInfo = [
  "Atendemos pelo WhatsApp e Direct.",
  "Envios para todo o Brasil (com taxa).",
  "Peças adulto e infantil.",
];

const Bullet = () => (
  <span
    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sakura"
    aria-hidden="true"
  />
);

const AboutAtelier = () => {
  return (
    <section
      className="relative overflow-hidden bg-[#f7ebe8] pb-14 sm:pb-16 lg:pb-20"
      aria-labelledby="about-atelier-heading"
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

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-14 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          {/* coluna esquerda — infos do ateliê */}
          <div>
            <p className="font-body text-[0.68rem] tracking-[0.34em] text-aloewood uppercase">
              Sobre o ateliê
            </p>
            <h2
              id="about-atelier-heading"
              className="mt-4 max-w-md font-heading text-3xl leading-tight text-dark-chocolate sm:text-4xl"
            >
              Crochê personalizado, feito com carinho
            </h2>
            <div className="mt-5 flex justify-start">
              <OrnamentalDivider variant="heart" />
            </div>
            <p className="mt-6 max-w-md font-body text-base leading-relaxed text-aloewood sm:text-lg">
              Peças sob medida no seu gosto — tudo{" "}
              <span className="font-medium text-milk-tea">100% feito à mão</span>
              , com cuidado em cada ponto{" "}
              <IconHeart className="inline-block h-4 w-4 -translate-y-px text-sakura" />
              .
            </p>
            <ul className="mt-6 space-y-2.5 font-body text-sm leading-relaxed text-aloewood sm:text-base">
              {atelierInfo.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Bullet />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* coluna direita — nossa história */}
          <div className="lg:pt-2">
            <p className="font-body text-[0.68rem] tracking-[0.28em] text-aloewood uppercase">
              Nossa história
            </p>
            <div className="mt-5 font-body text-sm leading-relaxed text-aloewood sm:text-base">
              <img
                src={flowerImg}
                alt="Flor de crochê em fio rosa"
                className="float-left mr-4 mb-2 w-[6.5rem] object-contain sm:mr-5 sm:w-[8rem]"
                decoding="async"
              />
              <p>
                Nossa trajetória começou com o desejo de criar peças únicas para
                quem amamos. O que nasceu como um hobby entre a Débora e a
                Jenny transformou-se em um negócio dedicado ao artesanato de
                qualidade.
              </p>
              <p className="mt-4">
                Especializadas em crochê personalizado, expandimos nossa produção
                para atender a diversos estilos: de acessórios como bolsas e
                bandanas a itens funcionais como capas para dispositivos e
                enxoval de bebê. Nosso compromisso é entregar peças feitas
                manualmente, com muita dedicação e aquele toque especial que só
                o trabalho artesanal possui.
              </p>
            </div>
          </div>
        </div>

        <div className="relative mt-10 flex w-full flex-col gap-5 overflow-hidden rounded-md border border-dark-chocolate/20 px-5 py-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-8 sm:py-7">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: `url(${crochetBg})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-aloewood/75"
            aria-hidden="true"
          />
          <p className="relative z-10 max-w-xl font-body text-sm leading-relaxed text-[white] sm:text-base">
            Quer algo exclusivo? Compartilhe sua ideia com a gente e vamos criar
            uma peça feita especialmente para você.
          </p>
          <div className="relative z-10 flex shrink-0 flex-wrap gap-3">
            <a
              href="/orcamento"
              className="inline-flex items-center gap-2 rounded-md border border-dark-chocolate/20 bg-white px-5 py-2.5 font-body text-sm tracking-[0.12em] text-dark-chocolate uppercase transition-colors duration-300 hover:border-aloewood hover:bg-white"
            >
              Pedir orçamento
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-dark-chocolate/20 bg-white px-5 py-2.5 font-body text-sm tracking-[0.12em] text-dark-chocolate uppercase transition-colors duration-300 hover:border-aloewood hover:bg-white"
            >
              <IconWhatsApp className="h-4 w-4 text-[#2f7a4f]" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutAtelier;
