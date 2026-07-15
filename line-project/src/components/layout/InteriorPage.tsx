import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import heroBg from "../../assets/bg.png";
import SiteNav from "./SiteNav";

type Crumb = {
  label: string;
  href?: string;
};

type InteriorPageProps = {
  title: string;
  description: string;
  crumbs: Crumb[];
  children: ReactNode;
  heroId?: string;
};

const InteriorPage = ({
  title,
  description,
  crumbs,
  children,
  heroId = "page-hero-title",
}: InteriorPageProps) => {
  return (
    <div className="min-h-screen bg-[#fceee8]">
      <SiteNav />

      <section
        className="relative isolate overflow-hidden"
        aria-labelledby={heroId}
      >
        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt=""
            className="h-full w-full object-cover object-[72%_top] animate-hero-image sm:object-[68%_top] lg:object-[100%_top]"
            decoding="async"
          />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[32vh] max-w-6xl flex-col justify-center px-4 py-10 sm:min-h-[38vh] sm:px-6 sm:py-12 lg:px-8 lg:py-14">
          <nav
            aria-label="Breadcrumb"
            className="animate-rise font-body text-[0.62rem] tracking-[0.14em] text-aloewood/80 uppercase sm:text-[0.65rem]"
          >
            <ol className="flex flex-wrap items-center gap-1.5">
              {crumbs.map((crumb, index) => {
                const isLast = index === crumbs.length - 1;
                return (
                  <li
                    key={`${crumb.label}-${index}`}
                    className="flex items-center gap-1.5"
                  >
                    {index > 0 ? (
                      <span aria-hidden="true" className="text-aloewood/35">
                        /
                      </span>
                    ) : null}
                    {isLast || !crumb.href ? (
                      <span
                        className="text-dark-chocolate/80"
                        aria-current={isLast ? "page" : undefined}
                      >
                        {crumb.label}
                      </span>
                    ) : (
                      <Link
                        to={crumb.href}
                        className="transition-colors duration-300 hover:text-sakura"
                      >
                        {crumb.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <h1
            id={heroId}
            className="animate-rise-delayed mt-3 max-w-xl font-script text-5xl leading-[1.15] font-normal text-dark-chocolate sm:mt-4 sm:text-6xl lg:text-[4.25rem]"
          >
            {title}
          </h1>
          <p className="animate-rise-delayed-2 mt-3 max-w-md font-body text-base leading-relaxed text-aloewood sm:mt-4 sm:text-lg">
            {description}
          </p>
        </div>

        <div
          className="relative z-10 border-t border-aloewood/25"
          aria-hidden="true"
        />
      </section>

      <main className="relative">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.28]"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.9) 1.1px, transparent 1.3px)",
            backgroundSize: "14px 14px",
          }}
          aria-hidden="true"
        />
        <div className="relative">{children}</div>
      </main>
    </div>
  );
};

export default InteriorPage;
