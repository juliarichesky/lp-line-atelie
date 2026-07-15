import { Link } from "react-router-dom";
import { catalogPageCategories } from "../../data/catalog";
import {
  categoryHeroImages,
  defaultCategoryHero,
} from "../../data/catalogMedia";
import { IconArrow } from "../icons/BrandIcons";
import InteriorPage from "../layout/InteriorPage";

const CatalogPage = () => {
  return (
    <InteriorPage
      title="Catálogo"
      description="Explore as categorias do ateliê — peças em crochê feitas com tempo, cor e carinho."
      crumbs={[{ label: "Início", href: "/" }, { label: "Catálogo" }]}
      heroId="catalog-hero-title"
    >
      <section
        className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        aria-labelledby="catalog-categories-heading"
      >
        <div className="max-w-xl">
          <p className="font-body text-[0.68rem] tracking-[0.28em] text-aloewood uppercase">
            Categorias
          </p>
          <h2
            id="catalog-categories-heading"
            className="mt-3 font-heading text-3xl text-dark-chocolate sm:text-4xl"
          >
            Escolha por onde começar
          </h2>
          <p className="mt-3 font-body text-sm leading-relaxed text-aloewood sm:text-base">
            Cada bloco abre um universo do ateliê. Toque para ver as peças e
            subcategorias.
          </p>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {catalogPageCategories.map((category, index) => (
            <li key={category.slug}>
              <Link
                to={category.href}
                className="group relative block overflow-hidden rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aloewood"
                style={{
                  animationDelay: `${Math.min(index, 8) * 0.05}s`,
                }}
              >
                <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/6]">
                  <img
                    src={categoryHeroImages[category.slug] ?? defaultCategoryHero}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    decoding="async"
                  />
                  <div
                    className="absolute inset-0 bg-[linear-gradient(180deg,transparent_28%,rgba(68,48,37,0.55)_72%,rgba(68,48,37,0.88)_100%)]"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <h3 className="font-heading text-2xl text-white sm:text-[1.65rem]">
                      {category.label}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 font-body text-sm leading-relaxed text-white/80">
                      {category.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-body text-[0.7rem] tracking-[0.16em] text-misty-rose uppercase transition-transform duration-300 group-hover:translate-x-0.5">
                      Ver categoria
                      <IconArrow className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="relative overflow-hidden bg-milk-tea">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.7) 1px, transparent 1.2px)",
            backgroundSize: "18px 18px",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-16 lg:px-8">
          <div>
            <h2 className="font-heading text-2xl text-white sm:text-3xl">
              Não achou o que procurava?
            </h2>
            <p className="mt-2 max-w-md font-body text-sm leading-relaxed text-white/85">
              Peças sob encomenda e personalizadas — conte a ideia e a gente
              cria juntas.
            </p>
          </div>
          <Link
            to="/orcamento"
            className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 font-body text-sm tracking-[0.12em] text-dark-chocolate uppercase transition-transform duration-300 hover:-translate-y-0.5"
          >
            Pedir orçamento
            <IconArrow />
          </Link>
        </div>
      </section>
    </InteriorPage>
  );
};

export default CatalogPage;
