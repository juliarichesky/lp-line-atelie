import atelierXicaras from "../../assets/atelier-xicaras.png";
import OrnamentalDivider from "../OrnamentalDivider";
import AboutAtelier from "./AboutAtelier";
import IntroBlend from "./IntroBlend";
import SoftMoments from "./SoftMoments";
import { IconArrow } from "../icons/BrandIcons";

const HomePage = () => {
  return (
    <div className="bg-[#f7ebe8]">
      <IntroBlend />
      <SoftMoments />
      <AboutAtelier />

      {/* Finalizador — mesmo layout do hero */}
      <section className="bg-[#f7ebe8]">
        <div className="relative min-h-[68vh] overflow-hidden lg:min-h-[76vh]">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,0.9) 1.2px, transparent 1.3px)",
              backgroundSize: "14px 14px",
            }}
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            aria-hidden="true"
          >
            <div className="atelier-photo-blend absolute inset-y-0 right-0 w-full sm:w-[88%] md:w-[76%] lg:w-[62%]">
              <img
                src={atelierXicaras}
                alt=""
                className="h-full w-full object-cover object-[58%_center] sm:object-[50%_center] lg:object-[44%_center]"
                decoding="async"
              />
            </div>
            <div className="atelier-photo-fade" />
          </div>

          <div className="relative z-10 mx-auto flex min-h-[68vh] max-w-6xl items-center px-4 py-16 sm:px-6 sm:py-20 lg:min-h-[76vh] lg:px-8 lg:py-24">
            <div className="max-w-md lg:max-w-lg">
              <p className="font-body text-[0.7rem] tracking-[0.35em] text-aloewood uppercase">
                Convite
              </p>
              <h2 className="mt-5 font-heading text-4xl leading-[1.12] font-semibold text-dark-chocolate sm:text-5xl lg:text-[3.35rem]">
                Vamos criar algo juntas?
              </h2>
              <OrnamentalDivider className="mt-7" variant="heart" />
              <p className="mt-7 max-w-md font-body text-base leading-relaxed text-aloewood sm:text-lg">
                Conte a sua ideia, escolha uma peça do catálogo ou peça um
                orçamento sob medida. O ateliê está pronto para receber o seu
                ponto de partida.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="/contato"
                  className="inline-flex items-center gap-2 rounded-md bg-sakura px-6 py-3 font-body text-sm tracking-[0.12em] text-white uppercase transition-transform duration-300 hover:-translate-y-0.5 hover:bg-sakura/90"
                >
                  Falar com o ateliê
                  <IconArrow />
                </a>
                <a
                  href="/orcamento"
                  className="inline-flex items-center gap-2 rounded-md border border-dark-chocolate/20 bg-white/60 px-6 py-3 font-body text-sm tracking-[0.12em] text-dark-chocolate uppercase backdrop-blur-sm transition-colors duration-300 hover:border-aloewood hover:bg-white/85"
                >
                  Pedir orçamento
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
