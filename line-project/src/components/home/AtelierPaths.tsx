import {
  IconArrow,
  IconFlower,
  IconHook,
  IconSpark,
} from "../icons/BrandIcons";

const paths = [
  {
    title: "Catálogo completo",
    text: "Veja as peças prontas, cores e ideias do ateliê.",
    href: "/catalogo",
    Icon: IconFlower,
  },
  {
    title: "Fazer pedido",
    text: "Conte o que você imagina e a gente cria com você.",
    href: "/pedidos",
    Icon: IconSpark,
  },
  {
    title: "Orçamento",
    text: "Peça valor e prazo sem compromisso.",
    href: "/orcamento",
    Icon: IconHook,
  },
];

const AtelierPaths = () => {
  return (
    <section
      className="towel-rib-band-wide relative"
      aria-labelledby="atelier-paths-heading"
    >
      <div className="relative mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="bg-[#fdf0f2] px-5 py-12 sm:px-10 sm:py-14 lg:px-12 lg:py-16">
          <div className="mx-auto max-w-xl text-center">
            <p className="font-body text-[0.68rem] tracking-[0.34em] text-aloewood uppercase">
              Por onde começar
            </p>
            <h2
              id="atelier-paths-heading"
              className="mt-4 font-heading text-3xl text-dark-chocolate sm:text-4xl"
            >
              Escolha o próximo passo
            </h2>
            <p className="mx-auto mt-4 max-w-md font-body text-sm leading-relaxed text-aloewood sm:text-base">
              Catálogo, pedido sob medida ou orçamento — o caminho é seu.
            </p>
          </div>

          <ul className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4">
            {paths.map(({ title, text, href, Icon }) => (
              <li key={title}>
                <a
                  href={href}
                  className="group flex h-full flex-col items-center px-4 py-7 text-center transition-colors duration-300 hover:bg-white/50 sm:py-8"
                >
                  <span className="text-sakura transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-8 w-8" />
                  </span>
                  <h3 className="mt-4 font-heading text-xl text-dark-chocolate sm:text-2xl">
                    {title}
                  </h3>
                  <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-aloewood">
                    {text}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-body text-xs tracking-[0.16em] text-dark-chocolate uppercase">
                    Seguir
                    <IconArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default AtelierPaths;
