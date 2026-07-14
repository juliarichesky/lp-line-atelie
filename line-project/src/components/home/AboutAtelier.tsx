import OrnamentalDivider from "../OrnamentalDivider";
import {
  IconArrow,
  IconFlower,
  IconHeart,
  IconHook,
  IconYarn,
} from "../icons/BrandIcons";

const leftIcons = [IconHeart, IconYarn, IconFlower, IconHeart];
const rightIcons = [IconFlower, IconHook, IconHeart, IconYarn];

const AboutAtelier = () => {
  return (
    <section
      className="relative overflow-hidden"
      aria-labelledby="about-atelier-heading"
    >
      <div
        className="absolute inset-0 bg-linear-to-b from-[#f7ebe8] via-[#f6e4e2] to-[#f2cfd2]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.85) 1.2px, transparent 1.3px)",
          backgroundSize: "14px 14px",
        }}
        aria-hidden="true"
      />

      {/* ícones laterais — desktop */}
      <ul
        className="pointer-events-none absolute top-1/2 left-6 hidden -translate-y-1/2 flex-col items-center gap-7 text-sakura xl:left-12 lg:flex"
        aria-hidden="true"
      >
        {leftIcons.map((Icon, index) => (
          <li key={`left-${index}`} className={index % 2 === 1 ? "text-aloewood/50" : ""}>
            <Icon className={index === 0 || index === 3 ? "h-6 w-6" : "h-7 w-7"} />
          </li>
        ))}
      </ul>
      <ul
        className="pointer-events-none absolute top-1/2 right-6 hidden -translate-y-1/2 flex-col items-center gap-7 text-sakura xl:right-12 lg:flex"
        aria-hidden="true"
      >
        {rightIcons.map((Icon, index) => (
          <li key={`right-${index}`} className={index % 2 === 0 ? "text-aloewood/50" : ""}>
            <Icon className={index === 1 || index === 2 ? "h-7 w-7" : "h-6 w-6"} />
          </li>
        ))}
      </ul>

      {/* ícones — mobile */}
      <ul
        className="pointer-events-none absolute top-7 right-0 left-0 flex items-center justify-center gap-5 text-sakura/75 lg:hidden"
        aria-hidden="true"
      >
        <IconHeart className="h-5 w-5" />
        <IconYarn className="h-5 w-5 text-aloewood/50" />
        <IconFlower className="h-5 w-5" />
      </ul>

      <div className="relative mx-auto flex max-w-2xl flex-col items-center px-5 py-20 text-center sm:px-8 sm:py-24 lg:py-28">
        <p className="font-body text-[0.68rem] tracking-[0.34em] text-aloewood uppercase">
          Sobre o ateliê
        </p>

        <h2
          id="about-atelier-heading"
          className="mt-5 font-heading text-3xl leading-tight text-dark-chocolate sm:text-4xl"
        >
          Um cantinho feito de fio, tempo e carinho
        </h2>

        <OrnamentalDivider className="mt-7" variant="heart" />

        <p className="mt-7 max-w-lg font-body text-base leading-relaxed text-aloewood sm:text-lg">
          O Linê nasceu do gosto de criar com as mãos. Cada peça carrega escolha
          de cor, paciência no ponto e o prazer de ver algo ganhar forma — para
          usar, presentear ou deixar a casa um pouco mais sua.
        </p>

        <a
          href="/sobre"
          className="mt-10 inline-flex items-center gap-2 rounded-md border border-dark-chocolate/18 bg-white/55 px-6 py-3 font-body text-sm tracking-[0.14em] text-dark-chocolate uppercase backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-sakura/50 hover:bg-white/80"
        >
          Conhecer a história
          <IconArrow className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
};

export default AboutAtelier;
