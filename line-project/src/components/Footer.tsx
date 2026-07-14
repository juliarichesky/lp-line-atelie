import Logo from "./Logo";
import OrnamentalDivider from "./OrnamentalDivider";
import { IconFlower, IconHeart, IconYarn } from "./icons/BrandIcons";

const footerLinks = [
  { label: "Início", href: "/" },
  { label: "Catálogo", href: "/catalogo" },
  { label: "Pedidos", href: "/pedidos" },
  { label: "Orçamento", href: "/orcamento" },
  { label: "Sobre", href: "/sobre" },
  { label: "Contato", href: "/contato" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#f7ebe8]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.32]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.9) 1.2px, transparent 1.3px)",
          backgroundSize: "14px 14px",
        }}
        aria-hidden="true"
      />

      {/* faixa suave no topo — liga o convite escuro ao creme */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-linear-to-b from-misty-rose/80 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-5 pt-14 pb-10 text-center sm:px-8 sm:pt-16 sm:pb-12">
        <ul
          className="mb-6 flex items-center justify-center gap-4 text-sakura sm:gap-5"
          aria-hidden="true"
        >
          <li>
            <IconHeart className="h-4 w-4 opacity-80" />
          </li>
          <li>
            <IconYarn className="h-5 w-5 text-aloewood/45" />
          </li>
          <li>
            <IconFlower className="h-4 w-4" />
          </li>
          <li>
            <IconHeart className="h-4 w-4 opacity-80" />
          </li>
        </ul>

        <Logo heightClassName="h-24 sm:h-28" />

        <OrnamentalDivider className="mt-6" variant="heart" />

        <p className="mx-auto mt-5 max-w-sm font-heading text-lg tracking-wide text-dark-chocolate sm:text-xl">
          Feito à mão, com amor em cada ponto
        </p>

        <nav
          aria-label="Rodapé"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-7"
        >
          {footerLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="font-body text-[0.72rem] tracking-[0.16em] text-aloewood uppercase transition-colors duration-300 hover:text-sakura"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="mx-auto mt-10 max-w-xs border-t border-dashed border-sakura/35 pt-6">
          <p className="font-body text-xs leading-relaxed text-aloewood/90">
            © {year} Linê Ateliê
          </p>
          <p className="mt-1.5 inline-flex items-center justify-center gap-1.5 font-body text-[0.7rem] tracking-wide text-aloewood/75">
            Feito com
            <IconHeart className="h-3 w-3 text-sakura" />
            e muito fio
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
