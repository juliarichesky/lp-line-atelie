import { Link } from "react-router-dom";
import heroBg from "../../assets/bg2.png";
import OrnamentalDivider from "../OrnamentalDivider";
import { IconArrow } from "../icons/BrandIcons";

const IntroBlend = () => {
  return (
    <section className="bg-[#f7ebe8]">
      <div className="relative min-h-[68vh] overflow-hidden lg:min-h-[76vh]">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <img
            src={heroBg}
            alt=""
            className="h-full w-full object-cover object-[72%_center] sm:object-[68%_center] lg:object-[62%_center]"
            decoding="async"
          />
          <div className="atelier-photo-fade" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[68vh] max-w-6xl items-center px-4 py-16 sm:px-6 sm:py-20 lg:min-h-[76vh] lg:px-8 lg:py-24">
          <div className="max-w-md lg:max-w-lg">
            <p className="animate-rise font-body text-[0.7rem] tracking-[0.35em] text-aloewood uppercase">
              Crochê · Afeto · Criatividade
            </p>
            <h1 className="animate-rise-delayed mt-5 font-heading text-4xl leading-[1.12] font-semibold text-dark-chocolate sm:text-5xl lg:text-[3.35rem]">
              Peças feitas à mão, com amor em cada ponto
            </h1>
            <OrnamentalDivider className="mt-7" variant="heart" />
            <p className="animate-rise-delayed-2 mt-7 max-w-md font-body text-base leading-relaxed text-aloewood sm:text-lg">
              O Linê Ateliê cria peças em crochê com delicadeza artesanal — do
              catálogo às encomendas personalizadas. Um espaço para quem busca
              beleza feita com tempo e intenção.
            </p>

            <div className="animate-rise-delayed-3 mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/catalogo"
                className="inline-flex items-center gap-2 rounded-md bg-sakura px-6 py-3 font-body text-sm tracking-[0.12em] text-white uppercase transition-transform duration-300 hover:-translate-y-0.5 hover:bg-sakura/90"
              >
                Ver catálogo
                <IconArrow />
              </Link>
              <Link
                to="/orcamento"
                className="inline-flex items-center gap-2 rounded-md border border-dark-chocolate/20 bg-white/60 px-6 py-3 font-body text-sm tracking-[0.12em] text-dark-chocolate uppercase backdrop-blur-sm transition-colors duration-300 hover:border-aloewood hover:bg-white/85"
              >
                Pedir orçamento
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroBlend;
