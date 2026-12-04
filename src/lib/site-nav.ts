/**
 * Menu principal do portal (cabeçalho desktop e mobile). Os submenus são links renderizados no HTML
 * (abrem por hover/foco em CSS), então o Google continua rastreando todos eles. Mudar um item aqui
 * não muda nenhuma URL.
 */
import { LISTING_NAV } from "@/lib/listing-pages-nav";
import { SERVICE_PAGES } from "@/lib/service-pages";

export type NavLink = { label: string; to: string; params?: Record<string, string> };
export type NavColumn = { title: string; links: NavLink[] };
export type NavItem = { label: string; to: string; columns?: NavColumn[]; highlight?: boolean; footer?: NavLink };

const listing = (group: string): NavLink[] =>
  LISTING_NAV.filter((i) => i.group === group).map((i) => ({
    label: i.label,
    to: "/imoveis-alphaville/$slug",
    params: { slug: i.slug },
  }));

const service = (kind: string) => {
  const p = SERVICE_PAGES.find((s) => s.kind === kind)!;
  return { label: p.menuLabel, to: p.path };
};

export const SITE_NAV: NavItem[] = [
  {
    label: "Imóveis",
    to: "/imoveis",
    columns: [
      { title: "Comprar", links: listing("Comprar") },
      { title: "Alugar", links: listing("Alugar") },
      { title: "Comercial", links: listing("Comercial") },
      {
        title: "Ferramentas",
        links: [
          { label: "Oportunidades", to: "/oportunidades" },
          { label: "Ativar meu Radar", to: "/radar" },
          { label: "Mapa de imóveis", to: "/mapa" },
          { label: "Simulador de financiamento", to: "/simulador-de-financiamento" },
        ],
      },
    ],
    footer: { label: "Ver todos os imóveis →", to: "/imoveis" },
  },
  {
    label: "Condomínios",
    to: "/condominios",
    columns: [
      {
        title: "Explorar",
        links: [
          { label: "Todos os condomínios", to: "/condominios" },
          { label: "Mapa de condomínios", to: "/mapa" },
        ],
      },
      { title: "Imóveis por condomínio", links: listing("Condomínios") },
    ],
  },
  {
    label: "Alphaville",
    to: "/alphaville",
    columns: [
      {
        title: "Guias da região",
        links: [
          { label: "Alphaville", to: "/guia-alphaville" },
          { label: "Tamboré", to: "/guia-tambore" },
          { label: "Barueri", to: "/guia-barueri" },
          { label: "Santana de Parnaíba", to: "/guia-santana-de-parnaiba" },
          { label: "Todos os guias", to: "/guia" },
        ],
      },
      {
        title: "Explore",
        links: [
          { label: "Sobre Alphaville", to: "/alphaville" },
          { label: "Bairros", to: "/bairros" },
          { label: "Ruas e avenidas", to: "/guia-de-ruas" },
          { label: "História", to: "/historia" },
        ],
      },
      {
        title: "Viver na região",
        links: [
          { label: "Escolas", to: "/temas/educacao" },
          { label: "Restaurantes", to: "/temas/gastronomia" },
          { label: "Lazer e passeios", to: "/temas/lazer-e-passeios" },
          { label: "Meio ambiente", to: "/meio-ambiente" },
        ],
      },
    ],
  },
  { label: "Mapa", to: "/mapa", highlight: true },
  {
    label: "Serviços",
    to: "/servicos",
    columns: [
      {
        title: "Para quem compra",
        links: [
          service("financiamento"),
          { label: "Simulador de financiamento", to: "/simulador-de-financiamento" },
          service("documentacao"),
        ],
      },
      {
        title: "Para proprietários",
        links: [
          service("administracao"),
          { label: "Vender meu imóvel", to: "/vender-meu-imovel" },
          { label: "Alugar meu imóvel", to: "/alugar-meu-imovel" },
        ],
      },
    ],
    footer: { label: "Todos os serviços →", to: "/servicos" },
  },
  {
    label: "Blog",
    to: "/blog",
    columns: [
      {
        title: "Temas",
        links: [
          { label: "Mercado imobiliário", to: "/mercado-imobiliario" },
          { label: "Educação", to: "/temas/educacao" },
          { label: "Gastronomia", to: "/temas/gastronomia" },
          { label: "Lazer e passeios", to: "/temas/lazer-e-passeios" },
          { label: "Negócios", to: "/temas/negocios" },
        ],
      },
    ],
    footer: { label: "Todos os posts →", to: "/blog" },
  },
];
