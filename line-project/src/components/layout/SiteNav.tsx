import { Link, NavLink } from "react-router-dom";
import logoSrc from "../../assets/logo-line.png";
import { INSTAGRAM_URL, whatsappUrl } from "../../constants/contact";
import { IconInstagram, IconWhatsApp } from "../icons/BrandIcons";

export const siteNavLinks = [
  { label: "Início", href: "/" },
  { label: "Catálogo", href: "/catalogo" },
  { label: "Pedidos", href: "/pedidos" },
  { label: "Orçamento", href: "/orcamento" },
  { label: "Contato", href: "/contato" },
];

const WHATSAPP_URL = whatsappUrl();

const SiteNav = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-aloewood/10 bg-[#FCEEE8]">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:gap-6 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex shrink-0 items-center transition-opacity duration-300 hover:opacity-85"
          aria-label="Linê Ateliê — início"
        >
          <img
            src={logoSrc}
            alt="Linê Ateliê"
            className="h-11 w-auto object-contain sm:h-12"
            decoding="async"
          />
        </Link>

        <nav
          aria-label="Principal"
          className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 md:flex lg:gap-1"
        >
          {siteNavLinks.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === "/"}
              className={({ isActive }) =>
                `rounded-md px-2.5 py-2 font-body text-[0.65rem] tracking-[0.16em] uppercase transition-colors duration-300 sm:text-[0.7rem] lg:px-3 ${
                  isActive
                    ? "bg-sakura/25 text-aloewood"
                    : "text-dark-chocolate hover:bg-sakura/15 hover:text-aloewood"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-1.5">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram do Linê Ateliê"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-aloewood transition-colors duration-300 hover:bg-sakura/20 hover:text-sakura"
          >
            <IconInstagram className="h-4 w-4" />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp do Linê Ateliê"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#2f7a4f] transition-colors duration-300 hover:bg-sakura/20"
          >
            <IconWhatsApp className="h-4 w-4" />
          </a>
        </div>
      </div>

      <nav
        aria-label="Principal mobile"
        className="flex gap-1 overflow-x-auto border-t border-aloewood/8 px-4 py-2 md:hidden"
      >
        {siteNavLinks.map((link) => (
          <NavLink
            key={link.href}
            to={link.href}
            end={link.href === "/"}
            className={({ isActive }) =>
              `shrink-0 rounded-md px-3 py-1.5 font-body text-[0.65rem] tracking-[0.16em] uppercase sm:text-[0.7rem] ${
                isActive
                  ? "bg-sakura/25 text-aloewood"
                  : "text-dark-chocolate/80"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
};

export default SiteNav;
