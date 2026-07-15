export type CatalogLink = {
  label: string;
  href: string;
  children?: CatalogLink[];
};

export type CatalogCategory = CatalogLink & {
  slug: string;
  description: string;
};

/** Menu do header + links da página de catálogo */
export const catalogCategories: CatalogLink[] = [
  { label: "Ver tudo", href: "/catalogo" },
  {
    label: "Bolsas",
    href: "/catalogo/bolsas",
    children: [
      { label: "Tote bag", href: "/catalogo/bolsas/tote-bag" },
      { label: "Bolsa tiracolo", href: "/catalogo/bolsas/tiracolo" },
      { label: "Necessaire", href: "/catalogo/bolsas/necessaire" },
    ],
  },
  { label: "Gorros", href: "/catalogo/gorros" },
  { label: "Buckets", href: "/catalogo/buckets" },
  { label: "Bandanas", href: "/catalogo/bandanas" },
  { label: "Faixas", href: "/catalogo/faixas" },
  { label: "Xuxinhas", href: "/catalogo/xuxinhas" },
  { label: "Chaveiros", href: "/catalogo/chaveiros" },
  {
    label: "Acessórios",
    href: "/catalogo/acessorios",
    children: [
      { label: "Ver acessórios", href: "/catalogo/acessorios" },
      { label: "Faixas", href: "/catalogo/faixas" },
      { label: "Xuxinhas", href: "/catalogo/xuxinhas" },
      { label: "Chaveiros", href: "/catalogo/chaveiros" },
      { label: "Bandanas", href: "/catalogo/bandanas" },
    ],
  },
  {
    label: "Acessórios de bebê",
    href: "/catalogo/bebe",
    children: [
      { label: "Sapatinhos", href: "/catalogo/bebe/sapatinhos" },
      { label: "Varal", href: "/catalogo/bebe/varal" },
      { label: "Kit organizador", href: "/catalogo/bebe/kit-organizador" },
      { label: "Naninha", href: "/catalogo/bebe/naninha" },
    ],
  },
  {
    label: "Capinhas",
    href: "/catalogo/capinhas",
    children: [
      { label: "Capinha de iPad", href: "/catalogo/capinhas/ipad" },
      { label: "Capinha de notebook", href: "/catalogo/capinhas/notebook" },
    ],
  },
  {
    label: "Decoração",
    href: "/catalogo/decoracao",
    children: [
      { label: "Decoração para casa", href: "/catalogo/decoracao/casa" },
      { label: "Ver decoração", href: "/catalogo/decoracao" },
    ],
  },
  { label: "Personalizados", href: "/catalogo/personalizados" },
];

/** Categorias exibidas na página principal (sem "Ver tudo") */
export const catalogPageCategories: CatalogCategory[] = [
  {
    slug: "bolsas",
    label: "Bolsas",
    href: "/catalogo/bolsas",
    description: "Tote, tiracolo e necessaire — feitas à mão para o dia a dia.",
    children: [
      { label: "Tote bag", href: "/catalogo/bolsas/tote-bag" },
      { label: "Bolsa tiracolo", href: "/catalogo/bolsas/tiracolo" },
      { label: "Necessaire", href: "/catalogo/bolsas/necessaire" },
    ],
  },
  {
    slug: "gorros",
    label: "Gorros",
    href: "/catalogo/gorros",
    description: "Aconchego em fio, com acabamento macio e cores suaves.",
  },
  {
    slug: "buckets",
    label: "Buckets",
    href: "/catalogo/buckets",
    description: "Chapéus bucket em crochê para um visual leve e artesanal.",
  },
  {
    slug: "bandanas",
    label: "Bandanas",
    href: "/catalogo/bandanas",
    description: "Detalhes delicados para cabelo, looks e presentes.",
  },
  {
    slug: "faixas",
    label: "Faixas",
    href: "/catalogo/faixas",
    description: "Faixas artesanais para bebês e para quem ama um toque doce.",
  },
  {
    slug: "xuxinhas",
    label: "Xuxinhas",
    href: "/catalogo/xuxinhas",
    description: "Elásticos e laços em crochê para o cotidiano.",
  },
  {
    slug: "chaveiros",
    label: "Chaveiros",
    href: "/catalogo/chaveiros",
    description: "Miniatures florais e detalhes para levar o ateliê com você.",
  },
  {
    slug: "acessorios",
    label: "Acessórios",
    href: "/catalogo/acessorios",
    description: "Peças pequenas que completam o look com delicadeza.",
    children: [
      { label: "Faixas", href: "/catalogo/faixas" },
      { label: "Xuxinhas", href: "/catalogo/xuxinhas" },
      { label: "Chaveiros", href: "/catalogo/chaveiros" },
      { label: "Bandanas", href: "/catalogo/bandanas" },
    ],
  },
  {
    slug: "bebe",
    label: "Acessórios de bebê",
    href: "/catalogo/bebe",
    description: "Mimos feitos com carinho para os primeiros meses.",
    children: [
      { label: "Sapatinhos", href: "/catalogo/bebe/sapatinhos" },
      { label: "Varal", href: "/catalogo/bebe/varal" },
      { label: "Kit organizador", href: "/catalogo/bebe/kit-organizador" },
      { label: "Naninha", href: "/catalogo/bebe/naninha" },
    ],
  },
  {
    slug: "capinhas",
    label: "Capinhas",
    href: "/catalogo/capinhas",
    description: "Proteção artesanal para iPad e notebook.",
    children: [
      { label: "Capinha de iPad", href: "/catalogo/capinhas/ipad" },
      { label: "Capinha de notebook", href: "/catalogo/capinhas/notebook" },
    ],
  },
  {
    slug: "decoracao",
    label: "Decoração",
    href: "/catalogo/decoracao",
    description: "Toques em crochê para deixar a casa mais acolhedora.",
    children: [
      { label: "Decoração para casa", href: "/catalogo/decoracao/casa" },
    ],
  },
  {
    slug: "personalizados",
    label: "Personalizados",
    href: "/catalogo/personalizados",
    description: "Peças sob medida — cor, tamanho e detalhe do seu jeito.",
  },
];

export const getCategoryBySlug = (slug: string) =>
  catalogPageCategories.find((category) => category.slug === slug);

export type CatalogSection = {
  id: string;
  title: string;
  subtitle: string;
  categorySlugs: string[];
};

export const catalogSections: CatalogSection[] = [
  {
    id: "cabeca",
    title: "Para a cabeça",
    subtitle: "Gorros, buckets e acessórios que acompanham o look.",
    categorySlugs: ["gorros", "buckets", "bandanas", "faixas", "xuxinhas"],
  },
  {
    id: "bolsas-capinhas",
    title: "Para levar",
    subtitle: "Bolsas e capinhas feitas para o dia a dia.",
    categorySlugs: ["bolsas", "capinhas"],
  },
  {
    id: "pequenos",
    title: "Pequenos mimos",
    subtitle: "Chaveiros e acessórios com o charme do ateliê.",
    categorySlugs: ["chaveiros", "acessorios"],
  },
  {
    id: "bebe",
    title: "Para o bebê",
    subtitle: "Peças macias pensadas nos primeiros momentos.",
    categorySlugs: ["bebe"],
  },
  {
    id: "casa",
    title: "Casa e presentes",
    subtitle: "Decoração e personalizados para presentear com afeto.",
    categorySlugs: ["decoracao", "personalizados"],
  },
];
