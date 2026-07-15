import polaroidBolsa from "../assets/polaroid-bolsa.png";
import polaroidBorboleta from "../assets/polaroid-borboleta.png";
import polaroidChaveiros from "../assets/polaroid-chaveiros.png";
import polaroidMesa from "../assets/polaroid-mesa.png";
import heroLacos from "../assets/hero-lacos.png";

/** Imagem de fundo / capa de cada categoria */
export const categoryHeroImages: Record<string, string> = {
  bolsas: polaroidBolsa,
  gorros: heroLacos,
  buckets: polaroidMesa,
  bandanas: polaroidBorboleta,
  faixas: polaroidBorboleta,
  xuxinhas: polaroidChaveiros,
  chaveiros: polaroidChaveiros,
  acessorios: polaroidBorboleta,
  bebe: polaroidMesa,
  capinhas: polaroidBolsa,
  decoracao: polaroidMesa,
  personalizados: heroLacos,
};

export const defaultCategoryHero = heroLacos;
