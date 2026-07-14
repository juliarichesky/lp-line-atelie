import { useEffect, useId, useState } from "react";
import Logo from "./Logo";

const catalogCategories = [
  { label: "Ver tudo", href: "/catalogo" },
  { label: "Acessórios", href: "/catalogo/acessorios" },
  { label: "Decoração", href: "/catalogo/decoracao" },
  { label: "Bolsas", href: "/catalogo/bolsas" },
  { label: "Bebê & Infantil", href: "/catalogo/bebe" },
  { label: "Personalizados", href: "/catalogo/personalizados" },
];

type NavIconName =
  | "home"
  | "about"
  | "catalog"
  | "orders"
  | "quote"
  | "contact"
  | "menu"
  | "close";

type NavLink = {
  label: string;
  href: string;
  icon: NavIconName;
  children?: { label: string; href: string }[];
};

const leftNav: NavLink[] = [
  { label: "Início", href: "/", icon: "home" },
  {
    label: "Catálogo",
    href: "/catalogo",
    icon: "catalog",
    children: catalogCategories,
  },
  { label: "Pedidos", href: "/pedidos", icon: "orders" },
];

const rightNav: NavLink[] = [
  { label: "Orçamento", href: "/orcamento", icon: "quote" },
  { label: "Sobre", href: "/sobre", icon: "about" },
  { label: "Contato", href: "/contato", icon: "contact" },
];

const NavIcon = ({
  name,
  className = "h-5 w-5",
}: {
  name: NavIconName;
  className?: string;
}) => {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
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
    case "about":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <circle cx="12" cy="8" r="3" />
          <path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5" />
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
    case "contact":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <rect x="4" y="6" width="16" height="12" rx="2" />
          <path d="M4 8l8 6 8-6" />
        </svg>
      );
    case "menu":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case "close":
      return (
        <svg viewBox="0 0 24 24" {...common}>
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      );
  }
};

const NavItem = ({ label, href, icon, children }: NavLink) => {
  const hasDropdown = Boolean(children?.length);

  return (
    <div className="group relative flex min-w-[4.75rem] flex-col items-center px-1.5 xl:min-w-[5.25rem] xl:px-2">
      <a
        href={href}
        className="flex flex-col items-center gap-1.5 text-dark-chocolate transition-colors duration-300 hover:text-aloewood"
        aria-haspopup={hasDropdown ? "menu" : undefined}
      >
        <span className="text-aloewood transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-sakura">
          <NavIcon name={icon} />
        </span>
        <span className="font-heading text-[0.78rem] font-medium tracking-[0.12em] uppercase xl:text-[0.82rem]">
          {label}
        </span>
      </a>

      {hasDropdown && (
        <>
          {/* hover bridge so dropdown doesn't close in the gap */}
          <div className="absolute top-full left-1/2 z-40 h-3 w-44 -translate-x-1/2" />
          <div
            role="menu"
            className="invisible absolute top-[calc(100%+0.55rem)] left-1/2 z-50 w-48 -translate-x-1/2 translate-y-1 rounded-md border border-aloewood/15 bg-[#fbf4f1] py-2 opacity-0 shadow-intense transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100"
          >
            {children!.map((item) => (
              <a
                key={item.href}
                href={item.href}
                role="menuitem"
                className="block px-4 py-2.5 font-body text-[0.8rem] tracking-wide text-dark-chocolate transition-colors duration-300 hover:bg-sakura/35 hover:text-aloewood"
              >
                {item.label}
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const NavGroup = ({
  items,
  align,
  label,
}: {
  items: NavLink[];
  align: "start" | "end";
  label: string;
}) => (
  <nav
    aria-label={label}
    className={`flex w-fit flex-col gap-2 ${
      align === "end" ? "justify-self-end" : "justify-self-start"
    }`}
  >
    <div
      className="h-px w-full border-t border-dashed border-aloewood/50"
      aria-hidden="true"
    />
    <div className="relative z-20 flex items-start gap-1 xl:gap-3">
      {items.map((item) => (
        <NavItem key={item.href} {...item} />
      ))}
    </div>
    <div
      className="h-px w-full border-t border-dashed border-aloewood/50"
      aria-hidden="true"
    />
  </nav>
);

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) setCatalogOpen(false);
  }, [menuOpen]);

  const allNav = [...leftNav, ...rightNav];

  return (
    <header className="relative z-40">
      <div className="relative bg-[#f7ebe8]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.9) 1.2px, transparent 1.3px)",
            backgroundSize: "14px 14px",
          }}
          aria-hidden="true"
        />

        <div className="relative flex justify-end px-4 pt-4 sm:px-6 lg:hidden">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-dark-chocolate transition-colors duration-300 hover:bg-sakura/40"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <NavIcon name={menuOpen ? "close" : "menu"} className="h-6 w-6" />
          </button>
        </div>

        <div className="relative mx-auto hidden max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-6 overflow-visible px-6 pb-10 pt-8 lg:grid lg:px-8">
          <NavGroup items={leftNav} align="end" label="Principal esquerda" />

          <div className="justify-self-center px-2">
            <Logo heightClassName="h-40 xl:h-44" />
          </div>

          <NavGroup items={rightNav} align="start" label="Principal direita" />
        </div>

        <div className="relative flex justify-center px-4 pb-8 pt-1 lg:hidden">
          <Logo heightClassName="h-32 sm:h-36" />
        </div>
      </div>

      <div
        id={menuId}
        className={`fixed inset-0 z-50 bg-dark-chocolate/35 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMenuOpen(false)}
      >
        <div
          className={`ml-auto flex h-full w-[min(20rem,88vw)] flex-col bg-[#f7ebe8] shadow-intense transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex items-center justify-between border-b border-aloewood/15 px-5 py-4">
            <span className="font-heading text-xl tracking-[0.2em]">MENU</span>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-dark-chocolate hover:bg-sakura/40"
              aria-label="Fechar menu"
              onClick={() => setMenuOpen(false)}
            >
              <NavIcon name="close" className="h-6 w-6" />
            </button>
          </div>

          <nav aria-label="Menu mobile" className="flex flex-col gap-1 p-4">
            {allNav.map((item) => (
              <div key={item.href}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className="flex w-full items-center gap-3 rounded-md px-3 py-3 text-left text-dark-chocolate transition-colors duration-300 hover:bg-sakura/35"
                      aria-expanded={catalogOpen}
                      onClick={() => setCatalogOpen((open) => !open)}
                    >
                      <span className="text-aloewood">
                        <NavIcon name={item.icon} />
                      </span>
                      <span className="font-heading text-base tracking-[0.12em] uppercase">
                        {item.label}
                      </span>
                    </button>
                    {catalogOpen && (
                      <div className="mb-1 ml-8 flex flex-col border-l border-aloewood/20 pl-3">
                        {item.children.map((child) => (
                          <a
                            key={child.href}
                            href={child.href}
                            className="rounded-md px-3 py-2 font-body text-sm text-dark-chocolate/90 transition-colors duration-300 hover:bg-sakura/30"
                            onClick={() => setMenuOpen(false)}
                          >
                            {child.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <a
                    href={item.href}
                    className="flex items-center gap-3 rounded-md px-3 py-3 text-dark-chocolate transition-colors duration-300 hover:bg-sakura/35"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="text-aloewood">
                      <NavIcon name={item.icon} />
                    </span>
                    <span className="font-heading text-base tracking-[0.12em] uppercase">
                      {item.label}
                    </span>
                  </a>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
