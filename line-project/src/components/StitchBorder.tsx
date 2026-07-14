/**
 * Borda bordada de toalha — guardada para uso futuro.
 * CSS: .towel-rib-band, .towel-dash-line, .towel-dash-line-double (index.css)
 */
import { IconFlower } from "./icons/BrandIcons";

type StitchBorderProps = {
  className?: string;
};

const flowerCount = 28;
const scallopCount = 36;
const scallopStep = 40;
const scallopWidth = scallopCount * scallopStep;

const buildScallopWave = () => {
  let wave = "M0 6";
  for (let i = 0; i < scallopCount; i += 1) {
    const x = i * scallopStep;
    wave += ` Q${x + 10} 20 ${x + 20} 6 Q${x + 30} -6 ${x + scallopStep} 6`;
  }
  return wave;
};

const scallopWave = buildScallopWave();
const scallopFill = `${scallopWave} V28 H0 Z`;

const StitchBorder = ({ className = "" }: StitchBorderProps) => {
  return (
    <div className={`w-full bg-[#f7ebe8] ${className}`} aria-hidden="true">
      {/* faixa canelada — encosta na foto */}
      <div className="towel-rib-band h-3 border-b border-sakura/20 sm:h-3.5" />

      {/* costura tracejada */}
      <div className="towel-dash-line py-1.5 sm:py-2" />

      {/* florzinhas — ponta a ponta */}
      <div className="flex w-full items-center justify-between gap-0 overflow-hidden px-1 py-1.5 sm:gap-0.5 sm:px-2 sm:py-2">
        {Array.from({ length: flowerCount }, (_, index) => (
          <span
            key={index}
            className={`shrink-0 text-sakura ${
              index >= 12 && index < 16
                ? "hidden sm:inline-flex"
                : index >= 16 && index < 20
                  ? "hidden md:inline-flex"
                  : index >= 20
                    ? "hidden lg:inline-flex"
                    : "inline-flex"
            } items-center justify-center`}
          >
            <IconFlower
              className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
                index % 2 === 1 ? "scale-90 opacity-80" : ""
              }`}
            />
          </span>
        ))}
      </div>

      {/* costura tracejada dupla */}
      <div className="towel-dash-line towel-dash-line-double py-1 sm:py-1.5" />

      {/* ondinhas + linha final rente */}
      <div className="leading-0">
        <svg
          viewBox={`0 0 ${scallopWidth} 28`}
          preserveAspectRatio="none"
          className="block h-5 w-full text-sakura sm:h-6"
        >
          <path d={scallopFill} fill="#f2cfd2" fillOpacity="0.5" />
          <path
            d={scallopWave}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
          {Array.from({ length: scallopCount }, (_, i) => (
            <circle
              key={i}
              cx={i * scallopStep + 20}
              cy={16}
              r="1.2"
              fill="currentColor"
            />
          ))}
        </svg>
        <div className="towel-dash-line h-px border-t border-sakura/15" />
      </div>
    </div>
  );
};

export default StitchBorder;
