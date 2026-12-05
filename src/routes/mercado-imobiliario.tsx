import { createFileRoute } from "@tanstack/react-router";
import { HubPageView, hubQO } from "@/components/hub-page";

const SLUG = "mercado-imobiliario";
const DEFAULTS = {
  eyebrow: "Mercado",
  title: "Mercado imobiliário da região",
  lead: "Análises, dados e perspectivas sobre o mercado imobiliário de alto padrão em Alphaville e arredores. Valorização, liquidez e movimentos do segmento residencial e corporativo.",
  cards: [
    { eyebrow: "Relatório do mês", title: "Os números de dezembro de 2026", lead: "Preço médio, m², aluguel e rentabilidade de casas e apartamentos.", to: "/blog/mercado-imobiliario-alphaville-tambore-dezembro-2026" },
    { eyebrow: "Valorização", title: "Condomínios mais valorizados", lead: "Ranking pelo preço médio do m² das casas à venda.", to: "/blog/mercado-condominios-valorizados" },
    { eyebrow: "Locação", title: "Locação de alto padrão", lead: "Cenário, tickets e perfis de inquilino.", to: "/guia/locacao-de-alto-padrao-em-alphaville" },
    { eyebrow: "Corporativo", title: "Mercado corporativo", lead: "Salas comerciais, galpões e o eixo Castelo Branco.", to: "/blog/mercado-corporativo-eixo-castelo-branco" },
    { eyebrow: "Tamboré", title: "Preço do m² em cada Tamboré", lead: "Do Tamboré 1 ao 11: casas, terrenos e faixas de preço.", to: "/blog/tambore-mercado" },
    { eyebrow: "Decisão", title: "Comprar ou alugar em Alphaville", lead: "Quando vale comprar e quando faz mais sentido alugar.", to: "/blog/comprar-ou-alugar-em-alphaville-descubra-qual-opcao-vale-mais-a-pena" },
  ],
};

export const Route = createFileRoute("/mercado-imobiliario")({
  loader: ({ context }) => context.queryClient.ensureQueryData(hubQO(SLUG)),
  head: () => ({
    meta: [
      { title: "Mercado Imobiliário de Alphaville — S.A Imóveis Alphaville" },
      { name: "description", content: "Análises de mercado imobiliário em Alphaville, Tamboré, Barueri e Santana de Parnaíba: valorização, liquidez e oportunidades." },
      { property: "og:title", content: "Mercado Imobiliário de Alphaville" },
      { property: "og:description", content: "Análises do mercado imobiliário regional." },
      { property: "og:url", content: "/mercado-imobiliario" },
    ],
    links: [{ rel: "canonical", href: "/mercado-imobiliario" }],
  }),
  component: () => <HubPageView slug={SLUG} defaults={DEFAULTS} breadcrumbs={[{ label: "Mercado Imobiliário" }]} />,
});
