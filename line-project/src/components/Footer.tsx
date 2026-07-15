import { Link } from "react-router-dom";
import Logo from "./Logo";
import OrnamentalDivider from "./OrnamentalDivider";
import EdgeLace from "./EdgeLace";

type FooterIconName =
  | "home"
  | "catalog"
  | "orders"
  | "quote"
  | "about"
  | "contact";

const footerLinks: {
  label: string;
  href: string;
  icon: FooterIconName;
}[] = [
  { label: "Início", href: "/", icon: "home" },
  { label: "Catálogo", href: "/catalogo", icon: "catalog" },
  { label: "Pedidos", href: "/pedidos", icon: "orders" },
  { label: "Orçamento", href: "/orcamento", icon: "quote" },
  { label: "Sobre", href: "/sobre", icon: "about" },
  { label: "Contato", href: "/contato", icon: "contact" },
];

const FooterIcon = ({ name }: { name: FooterIconName }) => {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-5 w-5",
    "aria-hidden": true as const,
  };

  switch (name) {
    case "home":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M4 11.5L12 4l8 7.5" />
          <path d="M7 10.5V20h10v-9.5" />
        </svg>
      );
    case "catalog":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <circle cx="9" cy="14" r="4" />
          <path d="M13 12c2-3 5-4 7-3" />
          <path d="M16 8l1.5-3" />
        </svg>
      );
    case "orders":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M12 4l1.2 3.6L17 9l-3.2 1.4L12 14l-1.8-3.6L7 9l3.8-1.4L12 4z" />
          <path d="M18 14l.7 2.1L21 17l-2.1.8L18 20l-.8-2.2L15 17l2.2-.9L18 14z" />
          <path d="M6.5 15l.6 1.7L9 17.2l-1.7.7L6.5 20l-.6-2.1L4 17.2l1.9-.5L6.5 15z" />
        </svg>
      );
    case "quote":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M7 4h10a2 2 0 0 1 2 2v14l-3.5-2L12 20l-3.5-2L5 20V6a2 2 0 0 1 2-2z" />
          <path d="M9 9h6M9 13h6" />
        </svg>
      );
    case "about":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <circle cx="12" cy="8" r="3" />
          <path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5" />
        </svg>
      );
    case "contact":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <rect x="4" y="6" width="16" height="12" rx="2" />
          <path d="M4 8l8 6 8-6" />
        </svg>
      );
  }
};

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#f7ebe8]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.9) 1.2px, transparent 1.3px)",
          backgroundSize: "14px 14px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        <EdgeLace />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-12 sm:px-8 sm:py-14">
        <div className="flex flex-col items-start gap-10 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="flex max-w-[18rem] flex-col gap-3">
            <Logo
              className="justify-start"
              heightClassName="h-14 sm:h-16"
            />
            <p className="font-heading text-[1.05rem] leading-snug text-dark-chocolate/90 sm:text-lg">
              Feito à mão, com amor em cada ponto
            </p>
          </div>

          <nav aria-label="Rodapé" className="w-full md:w-auto md:shrink-0">
            <ul className="grid grid-cols-3 gap-x-5 gap-y-5 sm:flex sm:flex-wrap sm:gap-x-6 sm:gap-y-4">
              {footerLinks.map(({ label, href, icon }) => (
                <li key={href}>
                  <Link
                    to={href}
                    className="group flex flex-col items-center gap-1.5 text-aloewood transition-colors duration-300 hover:text-sakura"
                  >
                    <span className="transition-transform duration-300 group-hover:-translate-y-0.5">
                      <FooterIcon name={icon} />
                    </span>
                    <span className="font-body text-[0.65rem] tracking-[0.16em] uppercase sm:text-[0.7rem]">
                      {label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <OrnamentalDivider className="mx-auto mt-10" variant="heart" />

        <div className="mt-6 flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-body text-[0.7rem] tracking-wide text-aloewood/70">
            © {year} Linê Ateliê
          </p>
          <p className="font-body text-[0.7rem] tracking-wide text-aloewood/70">
            Feito por{" "}
            <a
              href="https://www.juliaguimaraes.dev"
              target="_blank"
              rel="noreferrer"
              className="text-aloewood transition-colors duration-300 hover:text-sakura"
            >
              Julia Guimarães
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
