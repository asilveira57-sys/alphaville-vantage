import { SITE_URL } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionPage } from "@/components/section-page";

const URL = `${SITE_URL}/servicos`;
const TITLE = "Serviços — S.A Imóveis Alphaville";
const DESC =
  "Venda, locação, administração de aluguel, financiamento, documentação, permuta e reforma de imóveis em Alphaville, Tamboré, Barueri e Santana de Parnaíba.";

const SERVICES: { title: string; text: string; to?: string; cta?: string }[] = [
  { title: "Venda", text: "Assessoria completa de venda: precificação baseada em dados reais, marketing dirigido ao público certo, visitas qualificadas e negociação estruturada.", to: "/vender-meu-imovel", cta: "Vender meu imóvel" },
  { title: "Locação", text: "Locação residencial e comercial com curadoria de imóveis, análise cadastral criteriosa, contratos revisados e acompanhamento durante toda a vigência.", to: "/alugar-meu-imovel", cta: "Alugar meu imóvel" },
  { title: "Administração de aluguel", text: "Cobrança, repasse, reajuste, vistorias e manutenção do imóvel alugado. Também para quem alugou por conta própria e quer trazer só a administração.", to: "/administracao-de-imoveis", cta: "Ver administração" },
  { title: "Financiamento imobiliário", text: "Comparação de bancos, análise de crédito e acompanhamento até o contrato, com correspondente bancária parceira.", to: "/financiamento-imobiliario", cta: "Ver financiamento" },
  { title: "Documentação e escritura", text: "Certidões, matrícula, ITBI, escritura e registro, com despachante parceiro e conferência da equipe S.A.", to: "/documentacao-imobiliaria", cta: "Ver documentação" },
  { title: "Permuta", text: "Estruturação de operações de permuta entre imóveis residenciais e comerciais, incluindo avaliação, equalização financeira e formalização jurídica." },
  { title: "Reforma", text: "Coordenação de reformas em parceria com profissionais de confiança, do projeto ao entregue-chave, alinhado ao padrão da região." },
];

const FAQ = [
  { q: "Vocês atendem fora de Alphaville?", a: "Nossa atuação é focada em Alphaville, Tamboré, Barueri e Santana de Parnaíba. Para outras regiões, avaliamos caso a caso." },
  { q: "Como é definido o valor de venda ou aluguel?", a: "Utilizamos comparativos de mercado, características do imóvel, condomínio, momento do ciclo e análise de demanda para chegar a um preço realista." },
  { q: "Vocês trabalham com imóveis de terceiros?", a: "Sim, trabalhamos com carteira própria e parcerias, sempre com autorização formal do proprietário." },
  { q: "Como funciona a administração de imóveis?", a: "Cuidamos de cobrança, repasse, manutenções, vistorias, renovação contratual e comunicação com o inquilino, com relatórios periódicos. Administramos também imóveis que o proprietário alugou por conta própria." },
];

export const Route = createFileRoute("/servicos")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Servicos,
});

function Servicos() {
  return (
    <SectionPage
      eyebrow="O que oferecemos"
      title="Serviços"
      lead="Do primeiro contato à escritura e à administração do aluguel: venda, locação, financiamento, documentação, permuta e reforma em um só lugar."
      breadcrumbs={[{ label: "Serviços" }]}
    >
      <div className="grid gap-10 md:grid-cols-2 max-w-5xl">
        {SERVICES.map((s) => (
          <article key={s.title} className="border-t border-ink/10 pt-6">
            <h2 className="font-serif text-2xl mb-3">{s.title}</h2>
            <p className="text-ink/85 leading-relaxed">{s.text}</p>
            {s.to && (
              <Link to={s.to as "/servicos"} className="mt-4 inline-block text-sm font-semibold underline underline-offset-4 hover:text-ink">
                {s.cta} →
              </Link>
            )}
          </article>
        ))}
      </div>

      <div className="mt-16 max-w-5xl bg-[#0D0D0D] text-white p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-serif text-2xl mb-2">Tem um imóvel para vender ou alugar?</h2>
          <p className="text-white/70">Avaliação, fotos e divulgação no portal com a S.A Imóveis.</p>
        </div>
        <Link to="/anuncie-seu-imovel" className="shrink-0 bg-[#F2DA00] text-[#0D0D0D] font-semibold px-6 py-3">Anuncie seu imóvel</Link>
      </div>

      <div className="mt-20 max-w-3xl">
        <h2 className="font-serif text-3xl mb-6">Diferenciais</h2>
        <ul className="space-y-2 text-ink/85 leading-relaxed list-disc list-inside">
          <li>Foco regional exclusivo e profundo.</li>
          <li>Portal editorial com guias de bairros e condomínios.</li>
          <li>Consultores com vivência local.</li>
          <li>Atendimento integrado do início ao pós-venda.</li>
        </ul>
      </div>

      <div className="mt-20 max-w-3xl">
        <h2 className="font-serif text-3xl mb-6">Perguntas frequentes</h2>
        <div className="space-y-6">
          {FAQ.map((f) => (
            <div key={f.q} className="border-t border-ink/10 pt-4">
              <h3 className="font-serif text-lg mb-2">{f.q}</h3>
              <p className="text-ink/85 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Veja todas as{" "}
          <Link to="/perguntas-frequentes" className="underline underline-offset-4 hover:text-ink">perguntas frequentes</Link> ou{" "}
          <Link to="/contato" className="underline underline-offset-4 hover:text-ink">fale conosco</Link>.
        </p>
      </div>
    </SectionPage>
  );
}
