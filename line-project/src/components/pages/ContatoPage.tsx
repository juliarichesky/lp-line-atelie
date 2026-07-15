import { useId, useState, type FormEvent } from "react";
import {
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  whatsappUrl,
} from "../../constants/contact";
import InteriorPage from "../layout/InteriorPage";
import {
  IconInstagram,
  IconWhatsApp,
} from "../icons/BrandIcons";

const ContatoPage = () => {
  const formId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const wa = whatsappUrl(
    "Oi! Vim pelo site do Linê Ateliê e gostaria de conversar 💕",
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const lines = [
      "Oi! Mensagem pelo formulário de contato do site:",
      "",
      `Nome: ${name.trim() || "—"}`,
      `E-mail: ${email.trim() || "—"}`,
      "",
      message.trim() || "—",
    ];
    window.open(whatsappUrl(lines.join("\n")), "_blank", "noreferrer");
  };

  return (
    <InteriorPage
      title="Contato"
      description="Fale com o ateliê — dúvidas, pedidinhos ou só um oi carinhoso."
      crumbs={[{ label: "Início", href: "/" }, { label: "Contato" }]}
      heroId="contato-hero-title"
    >
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <p className="font-body text-[0.68rem] tracking-[0.28em] text-aloewood uppercase">
            Canais
          </p>
          <h2 className="mt-3 font-heading text-3xl text-dark-chocolate sm:text-4xl">
            Vamos conversar
          </h2>
          <p className="mt-4 max-w-md font-body text-sm leading-relaxed text-aloewood sm:text-base">
            O caminho mais rápido é o WhatsApp. Também estamos no Instagram —
            e você pode mandar um e-mail quando preferir.
          </p>

          <ul className="mt-10 space-y-5">
            <li>
              <a
                href={wa}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white text-[#2f7a4f] shadow-soft transition-transform duration-300 group-hover:-translate-y-0.5">
                  <IconWhatsApp className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-heading text-xl text-dark-chocolate">
                    WhatsApp
                  </span>
                  <span className="mt-1 block font-body text-sm text-aloewood">
                    Resposta mais rápida para pedidos e orçamentos
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white text-sakura shadow-soft transition-transform duration-300 group-hover:-translate-y-0.5">
                  <IconInstagram className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-heading text-xl text-dark-chocolate">
                    Instagram
                  </span>
                  <span className="mt-1 block font-body text-sm text-aloewood">
                    Novidades, peças e bastidores do ateliê
                  </span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group flex items-start gap-4"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white font-heading text-lg text-aloewood shadow-soft transition-transform duration-300 group-hover:-translate-y-0.5">
                  @
                </span>
                <span>
                  <span className="block font-heading text-xl text-dark-chocolate">
                    E-mail
                  </span>
                  <span className="mt-1 block font-body text-sm text-aloewood">
                    {CONTACT_EMAIL}
                  </span>
                </span>
              </a>
            </li>
          </ul>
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
            Enviar mensagem
          </h3>
          <p className="mt-2 font-body text-sm text-aloewood">
            Preencha e enviaremos pelo WhatsApp com seus dados.
          </p>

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
                htmlFor={`${formId}-email`}
                className="font-body text-[0.68rem] tracking-[0.14em] text-aloewood uppercase"
              >
                E-mail
              </label>
              <input
                id={`${formId}-email`}
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className="mt-2 w-full rounded-md border border-dark-chocolate/12 bg-white px-3 py-2.5 font-body text-sm text-dark-chocolate outline-none transition-colors focus:border-aloewood/40"
              />
            </div>
            <div>
              <label
                htmlFor={`${formId}-message`}
                className="font-body text-[0.68rem] tracking-[0.14em] text-aloewood uppercase"
              >
                Mensagem
              </label>
              <textarea
                id={`${formId}-message`}
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={5}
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

export default ContatoPage;
