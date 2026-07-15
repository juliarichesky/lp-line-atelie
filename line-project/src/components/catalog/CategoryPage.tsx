import { Link, Navigate, useParams } from "react-router-dom";
import { getCategoryBySlug } from "../../data/catalog";
import {
  categoryHeroImages,
  defaultCategoryHero,
} from "../../data/catalogMedia";
import { whatsappUrl } from "../../constants/contact";
import { IconArrow, IconWhatsApp } from "../icons/BrandIcons";
import SiteNav from "../layout/SiteNav";

const CategoryPage = () => {
  const { slug = "" } = useParams();
  const category = getCategoryBySlug(slug);

  if (!category) {
    return <Navigate to="/catalogo" replace />;
  }

  const heroImage = categoryHeroImages[category.slug] ?? defaultCategoryHero;
  const wa = whatsappUrl(
    `Oi! Vim pelo site do Linê Ateliê e quero saber mais sobre ${category.label} 💕`,
  );

  return (
    <div className="min-h-screen bg-[#fceee8]">
      <SiteNav />

      {/* Hero próprio da categoria — layout diferente das outras páginas */}
      <section
        className="relative isolate overflow-hidden"
        aria-labelledby="category-hero-title"
      >
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt=""
            className="h-full w-full object-cover object-center animate-hero-image"
            decoding="async"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(68,48,37,0.35)_0%,rgba(68,48,37,0.55)_45%,rgba(68,48,37,0.82)_100%)]"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[48vh] max-w-6xl flex-col justify-end px-4 pt-10 pb-12 sm:min-h-[56vh] sm:px-6 sm:pb-14 lg:px-8 lg:pb-16">
          <nav
            aria-label="Breadcrumb"
            className="animate-rise font-body text-[0.62rem] tracking-[0.14em] text-white/75 uppercase sm:text-[0.65rem]"
          >
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link
                  to="/"
                  className="transition-colors duration-300 hover:text-white"
                >
                  Início
                </Link>
              </li>
              <li aria-hidden="true" className="text-white/40">
                /
              </li>
              <li>
                <Link
                  to="/catalogo"
                  className="transition-colors duration-300 hover:text-white"
                >
                  Catálogo
                </Link>
              </li>
              <li aria-hidden="true" className="text-white/40">
                /
              </li>
              <li className="text-white" aria-current="page">
                {category.label}
              </li>
            </ol>
          </nav>

          <h1
            id="category-hero-title"
            className="animate-rise-delayed mt-4 max-w-2xl font-script text-5xl leading-[1.12] font-normal text-white sm:mt-5 sm:text-6xl lg:text-[4.5rem]"
          >
            {category.label}
          </h1>
          <p className="animate-rise-delayed-2 mt-3 max-w-lg font-body text-base leading-relaxed text-white/85 sm:mt-4 sm:text-lg">
            {category.description}
          </p>
        </div>

        <div className="relative z-10 border-t border-white/25" aria-hidden="true" />
      </section>

      <main className="relative">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.85) 1.1px, transparent 1.3px)",
            backgroundSize: "14px 14px",
          }}
          aria-hidden="true"
        />

        {category.children?.length ? (
          <section
            className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
            aria-labelledby="category-subs-heading"
          >
            <p className="font-body text-[0.68rem] tracking-[0.28em] text-aloewood uppercase">
              Nesta categoria
            </p>
            <h2
              id="category-subs-heading"
              className="mt-3 font-heading text-2xl text-dark-chocolate sm:text-3xl"
            >
              Escolha o tipo
            </h2>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {category.children.map((child) => (
                <li key={child.href}>
                  <Link
                    to={child.href}
                    className="group flex items-center justify-between gap-3 border border-aloewood/15 bg-[#fbf4f1]/70 px-5 py-4 transition-colors duration-300 hover:border-sakura/50 hover:bg-white"
                  >
                    <span className="font-heading text-xl text-dark-chocolate transition-colors duration-300 group-hover:text-aloewood">
                      {child.label}
                    </span>
                    <IconArrow className="h-3.5 w-3.5 shrink-0 text-sakura transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section
          className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
          aria-labelledby="category-pieces-heading"
        >
          <div className="flex flex-col gap-3 border-t border-aloewood/15 pt-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-body text-[0.68rem] tracking-[0.28em] text-aloewood uppercase">
                Peças
              </p>
              <h2
                id="category-pieces-heading"
                className="mt-3 font-heading text-2xl text-dark-chocolate sm:text-3xl"
              >
                {category.label}
              </h2>
              <p className="mt-2 max-w-lg font-body text-sm leading-relaxed text-aloewood">
                As vitrines desta categoria ainda estão ganhando forma. Enquanto
                isso, peça pelo WhatsApp ou orçamento — a gente cria com carinho.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((slot) => (
              <div
                key={slot}
                className="relative aspect-[4/5] overflow-hidden border border-aloewood/10 bg-[#f7ebe8]"
              >
                <img
                  src={heroImage}
                  alt=""
                  className="h-full w-full object-cover opacity-40 grayscale-[0.2]"
                  decoding="async"
                />
                <div className="absolute inset-0 flex items-end bg-[linear-gradient(180deg,transparent_40%,rgba(252,238,232,0.92)_100%)] p-5">
                  <p className="font-body text-[0.72rem] tracking-[0.16em] text-aloewood uppercase">
                    Em breve
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-sakura px-6 py-3 font-body text-sm tracking-[0.12em] text-white uppercase transition-transform duration-300 hover:-translate-y-0.5 hover:bg-sakura/90"
            >
              <IconWhatsApp className="h-4 w-4" />
              Pedir pelo WhatsApp
            </a>
            <Link
              to="/orcamento"
              className="inline-flex items-center gap-2 rounded-md border border-dark-chocolate/15 bg-white/70 px-6 py-3 font-body text-sm tracking-[0.12em] text-dark-chocolate uppercase transition-colors duration-300 hover:border-aloewood hover:bg-white"
            >
              Orçamento
              <IconArrow />
            </Link>
            <Link
              to="/catalogo"
              className="inline-flex items-center gap-2 font-body text-sm tracking-[0.12em] text-aloewood uppercase transition-colors duration-300 hover:text-sakura"
            >
              Voltar ao catálogo
              <IconArrow className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default CategoryPage;
