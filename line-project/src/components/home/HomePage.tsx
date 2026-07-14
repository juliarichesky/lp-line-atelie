import heroLacos from "../../assets/hero-lacos.png";
import OrnamentalDivider from "../OrnamentalDivider";
import AboutAtelier from "./AboutAtelier";
import AtelierPaths from "./AtelierPaths";
import IntroBlend from "./IntroBlend";
import SoftMoments from "./SoftMoments";
import { IconArrow } from "../icons/BrandIcons";

const HomePage = () => {
  return (
    <div className="bg-[#f7ebe8]">
      <IntroBlend />
      <SoftMoments />
      <AboutAtelier />
      <AtelierPaths />

      {/* Vitrine com foto */}
      <section className="relative min-h-[70vh] bg-misty-rose">
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,#f2cfd2_0%,#f2cfd2_55%,#f7ebe8_100%)]"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="hero-photo-blend absolute inset-y-0 right-0 w-full sm:w-[88%] lg:w-[72%] animate-hero-image">
            <img
              src={heroLacos}
              alt=""
              className="h-full w-full object-cover object-[58%_center] sm:object-[40%_center]"
              decoding="async"
            />
          </div>
          <div className="hero-photo-fade z-1" />
        </div>

        <div className="relative mx-auto flex min-h-[70vh] max-w-6xl items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
          <div className="relative z-10 mx-auto max-w-lg rounded-md bg-[#f7ebe8]/60 px-6 py-8 text-center backdrop-blur-[2px] sm:px-8">
            <p className="font-body text-[0.7rem] tracking-[0.3em] text-aloewood uppercase">
              O ateliê em detalhes
            </p>
            <h2 className="mt-4 font-heading text-3xl leading-tight text-dark-chocolate sm:text-4xl">
              Textura, cor e um toque artesanal
            </h2>
            <p className="mx-auto mt-4 font-body text-sm leading-relaxed text-aloewood sm:text-base">
              Laços, acessórios e criações em crochê pensadas para acompanhar o
              dia a dia com delicadeza — cada ponto com a pegada do Linê.
            </p>
            <a
              href="/pedidos"
              className="mt-6 inline-flex items-center justify-center gap-2 font-body text-sm tracking-[0.14em] text-sakura uppercase transition-colors duration-300 hover:text-aloewood"
            >
              Ver ideias de pedidos
              <IconArrow className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Convite */}
      <section className="relative overflow-hidden bg-dark-chocolate py-20 sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(242,207,210,0.55) 1px, transparent 1.2px)",
            backgroundSize: "20px 20px",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-20 right-10 h-56 w-56 rounded-full bg-sakura/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <OrnamentalDivider className="mb-8 text-sakura/70" variant="heart" />
          <h2 className="font-heading text-3xl text-misty-rose sm:text-4xl">
            Vamos criar algo juntas?
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-body text-sm leading-relaxed text-milk-tea sm:text-base">
            Conte a sua ideia, escolha uma peça do catálogo ou peça um orçamento
            sob medida. O ateliê está pronto para receber o seu ponto de
            partida.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="/contato"
              className="inline-flex items-center gap-2 rounded-md bg-sakura px-6 py-3 font-body text-sm tracking-[0.12em] text-white uppercase transition-transform duration-300 hover:-translate-y-0.5"
            >
              Falar com o ateliê
              <IconArrow />
            </a>
            <a
              href="/pedidos"
              className="inline-flex items-center gap-2 rounded-md border border-misty-rose/35 px-6 py-3 font-body text-sm tracking-[0.12em] text-misty-rose uppercase transition-colors duration-300 hover:border-sakura hover:text-sakura"
            >
              Ver ideias
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
