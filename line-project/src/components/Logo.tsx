import { Link } from "react-router-dom";
import logoSrc from "../assets/logo-line.png";

type LogoProps = {
  className?: string;
  /** Visual height of the full logo mark + wordmark */
  heightClassName?: string;
};

const Logo = ({
  className = "",
  heightClassName = "h-28 sm:h-32 lg:h-36",
}: LogoProps) => {
  return (
    <Link
      to="/"
      className={`inline-flex items-center justify-center transition-opacity duration-300 hover:opacity-85 ${className}`}
      aria-label="Linê Ateliê — início"
    >
      <img
        src={logoSrc}
        alt="Linê Ateliê"
        className={`w-auto object-contain ${heightClassName}`}
        decoding="async"
      />
    </Link>
  );
};

export default Logo;
