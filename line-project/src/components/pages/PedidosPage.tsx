import { Link } from "react-router-dom";
import { whatsappUrl } from "../../constants/contact";
import InteriorPage from "../layout/InteriorPage";
import { IconArrow, IconWhatsApp } from "../icons/BrandIcons";

const steps = [
  {
    n: "01",
    title: "Escolha a peça",
    text: "Navegue pelo catálogo ou traga uma ideia sua — cor, tamanho e detalhe entram na conversa.",
  },
  {
    n: "02",
    title: "Confirme o pedido",
    text: "Combinamos valor, prazo e acabamentos. Assim que estiver alinhado, iniciamos a produção.",
  },
  {
    n: "03",
    title: "Receba com carinho",
    text: "Sua peça sai do ateliê feita à mão e segue para você (ou para quem você presentear).",
  },
];

const notes = [
  "Atendemos pelo WhatsApp e Direct do Instagram.",
  "Peças adulto e infantil, sob encomenda.",
  "Envios para todo o Brasil (com taxa).",
];

const PedidosPage = () => {
  const wa = whatsappUrl(
    "Oi! Vim pelo site do Linê Ateliê e quero fazer um pedido 💕",
  );

  return (
    <InteriorPage
      title="Pedidos"
      description="Encomende uma peça do ateliê ou algo sob medida — a gente cria no seu ritmo e no seu gosto."
      crumbs={[{ label: "Início", href: "/" }, { label: "Pedidos" }]}
      heroId="pedidos-hero-title"
    >
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p className="font-body text-[0.68rem] tracking-[0.28em] text-aloewood uppercase">
          Como funciona
        </p>
        <h2 className="mt-3 max-w-xl font-heading text-3xl text-dark-chocolate sm:text-4xl">
          Do primeiro “oi” à peça pronta
        </h2>

        <ol className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6">
          {steps.map((step) => (
            <li key={step.n} className="border-t border-dashed border-aloewood/25 pt-5">
              <p className="font-body text-[0.68rem] tracking-[0.22em] text-sakura uppercase">
                {step.n}
              </p>
              <h3 className="mt-3 font-heading text-xl text-dark-chocolate sm:text-2xl">
                {step.title}
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-aloewood">
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <ul className="mt-12 space-y-2.5 font-body text-sm text-aloewood sm:text-base">
          {notes.map((note) => (
            <li key={note} className="flex items-start gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sakura"
                aria-hidden="true"
              />
              {note}
            </li>
          ))}
        </ul>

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
            className="inline-flex items-center gap-2 rounded-md border border-dark-chocolate/20 bg-white/70 px-6 py-3 font-body text-sm tracking-[0.12em] text-dark-chocolate uppercase transition-colors duration-300 hover:border-aloewood hover:bg-white"
          >
            Pedir orçamento
            <IconArrow />
          </Link>
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-2 font-body text-sm tracking-[0.12em] text-aloewood uppercase transition-colors duration-300 hover:text-sakura"
          >
            Ver catálogo
            <IconArrow className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </InteriorPage>
  );
};

export default PedidosPage;
