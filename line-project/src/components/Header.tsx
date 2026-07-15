import { useEffect, useId, useState } from "react";
import { Link } from "react-router-dom";
import { catalogCategories, type CatalogLink } from "../data/catalog";
import Logo from "./Logo";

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
  children?: CatalogLink[];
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

const CatalogMegaPanel = ({
  categories,
}: {
  categories: CatalogLink[];
}) => {
  const [active, setActive] = useState<CatalogLink | null>(null);

  return (
    <div
      role="menu"
      className="invisible absolute top-[calc(100%+0.55rem)] left-0 z-50 w-[min(34rem,calc(100vw-2rem))] origin-top-left translate-y-1 rounded-md border border-aloewood/15 bg-[#fbf4f1] p-5 opacity-0 shadow-intense transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100"
      onMouseLeave={() => setActive(null)}
    >
      {active?.children ? (
        <div>
          <button
            type="button"
            onClick={() => setActive(null)}
            className="mb-4 inline-flex items-center gap-1.5 font-body text-[0.72rem] tracking-[0.14em] text-aloewood uppercase transition-colors duration-300 hover:text-sakura"
          >
            <span aria-hidden="true">←</span>
            Voltar
          </button>
          <p className="font-heading text-lg tracking-wide text-dark-chocolate">
            {active.label}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">
            {active.children.map((sub) => (
              <Link
                key={sub.href}
                to={sub.href}
                role="menuitem"
                className="rounded-md px-2 py-2 font-body text-[0.85rem] text-dark-chocolate transition-colors duration-300 hover:bg-sakura/35 hover:text-aloewood"
              >
                {sub.label}
              </Link>
            ))}
          </div>
          <Link
            to={active.href}
            className="mt-5 inline-flex font-body text-[0.72rem] tracking-[0.14em] text-sakura uppercase transition-colors duration-300 hover:text-aloewood"
          >
            Ver tudo em {active.label.toLowerCase()}
          </Link>
        </div>
      ) : (
        <div>
          <p className="mb-4 font-body text-[0.68rem] tracking-[0.28em] text-aloewood uppercase">
            Catálogo
          </p>
          <div className="grid grid-cols-2 gap-x-5 gap-y-1 sm:grid-cols-3">
            {categories.map((item) =>
              item.children?.length ? (
                <button
                  key={item.href}
                  type="button"
                  role="menuitem"
                  onClick={() => setActive(item)}
                  className="flex items-center justify-between gap-2 rounded-md px-2 py-2 text-left font-body text-[0.85rem] text-dark-chocolate transition-colors duration-300 hover:bg-sakura/35 hover:text-aloewood"
                >
                  <span>{item.label}</span>
                  <span className="text-aloewood/55" aria-hidden="true">
                    ›
                  </span>
                </button>
              ) : (
                <Link
                  key={item.href}
                  to={item.href}
                  role="menuitem"
                  className="rounded-md px-2 py-2 font-body text-[0.85rem] text-dark-chocolate transition-colors duration-300 hover:bg-sakura/35 hover:text-aloewood"
                >
                  {item.label}
                </Link>
              ),
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const NavItem = ({ label, href, icon, children }: NavLink) => {
  const hasDropdown = Boolean(children?.length);
  const isCatalog = label === "Catálogo";

  return (
    <div className="group relative flex min-w-[4.75rem] flex-col items-center px-1.5 xl:min-w-[5.25rem] xl:px-2">
      <Link
        to={href}
        className="flex flex-col items-center gap-1.5 text-dark-chocolate transition-colors duration-300 hover:text-aloewood"
        aria-haspopup={hasDropdown ? "menu" : undefined}
      >
        <span className="text-aloewood transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-sakura">
          <NavIcon name={icon} />
        </span>
        <span className="font-heading text-[0.78rem] font-medium tracking-[0.12em] uppercase xl:text-[0.82rem]">
          {label}
        </span>
      </Link>

      {hasDropdown && isCatalog && (
        <>
          <div className="absolute top-full left-0 z-40 h-3 w-full min-w-[34rem]" />
          <CatalogMegaPanel categories={children!} />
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
  const [mobileActiveCategory, setMobileActiveCategory] =
    useState<CatalogLink | null>(null);
  const menuId = useId();

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) {
      setCatalogOpen(false);
      setMobileActiveCategory(null);
    }
  }, [menuOpen]);

  useEffect(() => {
    if (!catalogOpen) setMobileActiveCategory(null);
  }, [catalogOpen]);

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

        <div className="relative flex justify-center px-4 pt-1 pb-8 lg:hidden">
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

          <nav
            aria-label="Menu mobile"
            className="flex flex-1 flex-col gap-1 overflow-y-auto p-4"
          >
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
                      <div className="mb-2 ml-4 rounded-md border border-aloewood/15 bg-[#fbf4f1] p-3">
                        {mobileActiveCategory?.children ? (
                          <div>
                            <button
                              type="button"
                              onClick={() => setMobileActiveCategory(null)}
                              className="mb-3 inline-flex items-center gap-1.5 font-body text-[0.7rem] tracking-[0.14em] text-aloewood uppercase"
                            >
                              <span aria-hidden="true">←</span>
                              Voltar
                            </button>
                            <p className="mb-2 font-heading text-base text-dark-chocolate">
                              {mobileActiveCategory.label}
                            </p>
                            <div className="grid grid-cols-2 gap-1">
                              {mobileActiveCategory.children.map((sub) => (
                                <Link
                                  key={sub.href}
                                  to={sub.href}
                                  className="rounded-md px-2 py-2 font-body text-sm text-dark-chocolate/90 transition-colors duration-300 hover:bg-sakura/30"
                                  onClick={() => setMenuOpen(false)}
                                >
                                  {sub.label}
                                </Link>
                              ))}
                            </div>
                            <Link
                              to={mobileActiveCategory.href}
                              className="mt-3 inline-flex font-body text-[0.7rem] tracking-[0.14em] text-sakura uppercase"
                              onClick={() => setMenuOpen(false)}
                            >
                              Ver tudo
                            </Link>
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 gap-1">
                            {item.children.map((child) =>
                              child.children?.length ? (
                                <button
                                  key={child.href}
                                  type="button"
                                  className="flex items-center justify-between rounded-md px-2 py-2 text-left font-body text-sm text-dark-chocolate/90 transition-colors duration-300 hover:bg-sakura/30"
                                  onClick={() =>
                                    setMobileActiveCategory(child)
                                  }
                                >
                                  <span>{child.label}</span>
                                  <span aria-hidden="true">›</span>
                                </button>
                              ) : (
                                <Link
                                  key={child.href}
                                  to={child.href}
                                  className="rounded-md px-2 py-2 font-body text-sm text-dark-chocolate/90 transition-colors duration-300 hover:bg-sakura/30"
                                  onClick={() => setMenuOpen(false)}
                                >
                                  {child.label}
                                </Link>
                              ),
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    to={item.href}
                    className="flex items-center gap-3 rounded-md px-3 py-3 text-dark-chocolate transition-colors duration-300 hover:bg-sakura/35"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="text-aloewood">
                      <NavIcon name={item.icon} />
                    </span>
                    <span className="font-heading text-base tracking-[0.12em] uppercase">
                      {item.label}
                    </span>
                  </Link>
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
