import { useId, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { catalogPageCategories } from "../../data/catalog";
import { whatsappUrl } from "../../constants/contact";
import InteriorPage from "../layout/InteriorPage";
import { IconArrow, IconWhatsApp } from "../icons/BrandIcons";

const OrcamentoPage = () => {
  const formId = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const lines = [
      "Oi! Vim pelo site do Linê Ateliê e quero um orçamento 💕",
      "",
      `Nome: ${name.trim() || "—"}`,
      `WhatsApp: ${phone.trim() || "—"}`,
      `Categoria: ${category || "Não informada"}`,
      "",
      "Detalhes:",
      message.trim() || "—",
    ];
    window.open(whatsappUrl(lines.join("\n")), "_blank", "noreferrer");
  };

  return (
    <InteriorPage
      title="Orçamento"
      description="Conte a ideia — cor, tamanho, prazo ou referência. Respondemos com valor e disponibilidade."
      crumbs={[{ label: "Início", href: "/" }, { label: "Orçamento" }]}
      heroId="orcamento-hero-title"
    >
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16 lg:px-8">
        <div>
          <p className="font-body text-[0.68rem] tracking-[0.28em] text-aloewood uppercase">
            Sob medida
          </p>
          <h2 className="mt-3 font-heading text-3xl text-dark-chocolate sm:text-4xl">
            Conte o que você imagina
          </h2>
          <p className="mt-4 font-body text-sm leading-relaxed text-aloewood sm:text-base">
            Quanto mais detalhes, mais fácil calculamos prazo e valor. Se
            preferir, mande direto pelo WhatsApp — o formulário já abre a
            conversa com tudo preenchido.
          </p>

          <ul className="mt-8 space-y-3 font-body text-sm text-aloewood">
            <li className="border-t border-dashed border-aloewood/20 pt-3">
              Peças do catálogo ou ideias personalizadas
            </li>
            <li className="border-t border-dashed border-aloewood/20 pt-3">
              Cores, medidas e referências são bem-vindas
            </li>
            <li className="border-t border-dashed border-aloewood/20 pt-3">
              Resposta pelo WhatsApp, com carinho e clareza
            </li>
          </ul>

          <Link
            to="/pedidos"
            className="mt-8 inline-flex items-center gap-2 font-body text-sm tracking-[0.12em] text-aloewood uppercase transition-colors duration-300 hover:text-sakura"
          >
            Como funcionam os pedidos
            <IconArrow className="h-3.5 w-3.5" />
          </Link>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-md border border-aloewood/15 bg-[#fbf4f1]/80 p-6 sm:p-8"
          aria-labelledby={`${formId}-heading`}
        >
          <h3
            id={`${formId}-heading`}
            className="font-heading text-2xl text-dark-chocolate"
          >
            Pedir orçamento
          </h3>

          <div className="mt-6 grid gap-4">
            <div>
              <label
                htmlFor={`${formId}-name`}
                className="font-body text-[0.68rem] tracking-[0.14em] text-aloewood uppercase"
              >
                Nome
              </label>
              <input
                id={`${formId}-name`}
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
                className="mt-2 w-full rounded-md border border-dark-chocolate/12 bg-white px-3 py-2.5 font-body text-sm text-dark-chocolate outline-none transition-colors focus:border-aloewood/40"
              />
            </div>

            <div>
              <label
                htmlFor={`${formId}-phone`}
                className="font-body text-[0.68rem] tracking-[0.14em] text-aloewood uppercase"
              >
                WhatsApp
              </label>
              <input
                id={`${formId}-phone`}
                name="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                autoComplete="tel"
                placeholder="(00) 00000-0000"
                className="mt-2 w-full rounded-md border border-dark-chocolate/12 bg-white px-3 py-2.5 font-body text-sm text-dark-chocolate outline-none transition-colors focus:border-aloewood/40"
              />
            </div>

            <div>
              <label
                htmlFor={`${formId}-category`}
                className="font-body text-[0.68rem] tracking-[0.14em] text-aloewood uppercase"
              >
                Categoria
              </label>
              <select
                id={`${formId}-category`}
                name="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-2 w-full rounded-md border border-dark-chocolate/12 bg-white px-3 py-2.5 font-body text-sm text-dark-chocolate outline-none transition-colors focus:border-aloewood/40"
              >
                <option value="">Selecione (opcional)</option>
                {catalogPageCategories.map((cat) => (
                  <option key={cat.slug} value={cat.label}>
                    {cat.label}
                  </option>
                ))}
                <option value="Outro / personalizado">Outro / personalizado</option>
              </select>
            </div>

            <div>
              <label
                htmlFor={`${formId}-message`}
                className="font-body text-[0.68rem] tracking-[0.14em] text-aloewood uppercase"
              >
                Detalhes do pedido
              </label>
              <textarea
                id={`${formId}-message`}
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={5}
                placeholder="Descreva a peça, cores preferidas, tamanho, prazo..."
                className="mt-2 w-full resize-y rounded-md border border-dark-chocolate/12 bg-white px-3 py-2.5 font-body text-sm text-dark-chocolate outline-none transition-colors focus:border-aloewood/40"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-sakura px-6 py-3 font-body text-sm tracking-[0.12em] text-white uppercase transition-transform duration-300 hover:-translate-y-0.5 hover:bg-sakura/90 sm:w-auto"
          >
            <IconWhatsApp className="h-4 w-4" />
            Enviar pelo WhatsApp
          </button>
        </form>
      </section>
    </InteriorPage>
  );
};

export default OrcamentoPage;
