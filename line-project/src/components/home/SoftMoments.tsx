import { useEffect, useRef, useState } from "react";
import heroLacos from "../../assets/hero-lacos.png";
import polaroidBolsa from "../../assets/polaroid-bolsa.png";
import polaroidBorboleta from "../../assets/polaroid-borboleta.png";
import polaroidChaveiros from "../../assets/polaroid-chaveiros.png";
import polaroidMesa from "../../assets/polaroid-mesa.png";

const products = [
  { label: "Gorros", src: heroLacos, alt: "Peças em crochê do ateliê" },
  { label: "Buckets", src: polaroidMesa, alt: "Peças de mesa e acessórios" },
  { label: "Bolsas", src: polaroidBolsa, alt: "Bolsa de crochê" },
  {
    label: "Chaveiros",
    src: polaroidChaveiros,
    alt: "Chaveiros em flor de crochê",
  },
  {
    label: "Faixas",
    src: polaroidBorboleta,
    alt: "Peça decorativa com borboleta",
  },
  {
    label: "Xuxinhas",
    src: polaroidChaveiros,
    alt: "Detalhes em crochê",
  },
];

const carouselSlides = [...products, ...products];
const SLIDE_W = "clamp(15.5rem, 70vw, 22rem)";
const AUTO_SPEED = 38;

/**
 * Carrossel infinito logo abaixo do hero
 */
const SoftMoments = () => {
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const loopWidthRef = useRef(0);
  const pausedRef = useRef(false);
  const readyRef = useRef(false);

  pausedRef.current = paused;
  readyRef.current = ready;

  const measure = () => {
    const track = trackRef.current;
    if (!track || track.children.length < products.length * 2) return;
    const first = track.children[0] as HTMLElement;
    const twin = track.children[products.length] as HTMLElement;
    loopWidthRef.current = twin.offsetLeft - first.offsetLeft;
  };

  const paint = () => {
    const track = trackRef.current;
    if (!track) return;
    const loopW = loopWidthRef.current;
    if (loopW > 0) {
      offsetRef.current = ((offsetRef.current % loopW) + loopW) % loopW;
    }
    track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    measure();
    paint();

    const imgs = Array.from(track.querySelectorAll("img"));
    void Promise.all(
      imgs.map((img) => {
        if (img.complete) return img.decode().catch(() => undefined);
        return new Promise<void>((resolve) => {
          const done = () => {
            void img.decode().then(() => resolve()).catch(() => resolve());
          };
          img.addEventListener("load", done, { once: true });
          img.addEventListener("error", () => resolve(), { once: true });
        });
      }),
    ).then(() => setReady(true));

    const ro = new ResizeObserver(() => {
      const before = loopWidthRef.current;
      const ratio = before > 0 ? offsetRef.current / before : 0;
      measure();
      if (loopWidthRef.current > 0) {
        offsetRef.current = ratio * loopWidthRef.current;
      }
      paint();
    });
    ro.observe(track);

    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!ready) return;
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = now - last;
      last = now;

      if (!pausedRef.current && readyRef.current) {
        offsetRef.current += (AUTO_SPEED * dt) / 1000;
        paint();
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ready]);

  return (
    <section
      className="relative overflow-hidden bg-[#f7ebe8] py-10 sm:py-14 lg:py-16"
      aria-label="Peças do ateliê"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.9) 1.2px, transparent 1.3px)",
          backgroundSize: "14px 14px",
        }}
        aria-hidden="true"
      />

      <div
        className="relative z-10"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="flex gap-4 will-change-transform"
            style={{
              opacity: ready ? 1 : 0.35,
              ["--slide-w" as string]: SLIDE_W,
              paddingLeft: "1rem",
            }}
          >
            {carouselSlides.map(({ label, src, alt }, slideIndex) => (
              <figure
                key={`${label}-${slideIndex}`}
                className="group relative shrink-0 overflow-hidden bg-misty-rose"
                style={{ width: "var(--slide-w)" }}
              >
                <img
                  src={src}
                  alt={alt}
                  className="aspect-4/5 w-full object-cover"
                  draggable={false}
                  decoding="sync"
                />
                <figcaption className="absolute inset-0 flex items-end justify-center bg-linear-to-t from-dark-chocolate/55 via-dark-chocolate/20 to-transparent px-4 pb-6 transition-opacity duration-500 ease-out group-hover:opacity-0 sm:pb-8">
                  <span className="font-script text-3xl font-normal tracking-wide text-white sm:text-4xl">
                    {label}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SoftMoments;
