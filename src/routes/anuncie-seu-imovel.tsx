import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, MessageCircle, Star, MapPin, Search, Instagram, Building2 } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { GoogleReviewsSection } from "@/components/google-reviews";
import { OwnerForm } from "@/components/owner/owner-landing";
import { SITE_URL } from "@/lib/site";
import { OWNER_BROKERS, OWNER_HUB, OWNER_PAGES } from "@/lib/owner-pages";
import { waLink } from "@/lib/service-pages";

const URL = `${SITE_URL}/anuncie-seu-imovel`;
type Goal = "vender" | "alugar";

const STATS = [
  { value: "15+", label: "anos em Alphaville" },
  { value: "2.500+", label: "famílias atendidas" },
  { value: "98%", label: "de satisfação" },
  { value: "5,0", label: "estrelas no Google", star: true },
];

const EXPOSURE = [
  { icon: Search, title: "Portal S.A Imóveis Alphaville", text: "Anúncio próprio, escrito para aparecer no Google, com fotos, ficha técnica e link no guia do seu condomínio e da sua rua." },
  { icon: MapPin, title: "Mapa de condomínios", text: "Seu imóvel aparece no mapa do portal, sem mostrar o número da casa ou do apartamento." },
  { icon: Instagram, title: "Instagram da S.A", text: `Vídeos e posts com os corretores ${OWNER_BROKERS.join(" e ")}, para quem acompanha o mercado da região.` },
  { icon: Building2, title: "Site oficial e carteira de clientes", text: "Divulgação no site da imobiliária e para quem já procura imóvel com a gente, incluindo quem ativou o Radar S.A." },
];

const STEPS = [
  { title: "Você conta sobre o imóvel", text: "Formulário curto: tipo, condomínio ou bairro e situação. Leva menos de 1 minuto." },
  { title: "Avaliação de mercado", text: "Comparamos com negócios e anúncios do mesmo condomínio e da região para chegar ao preço certo." },
  { title: "Fotos e anúncio", text: "Produzimos as fotos e publicamos no portal, no site oficial e nas redes da S.A." },
  { title: "Visitas e fechamento", text: "Filtramos os interessados, acompanhamos as visitas e conduzimos a negociação até o contrato." },
];

const FAQ = [
  { q: "Quanto custa anunciar meu imóvel com a S.A Imóveis?", a: "A avaliação e o cadastro não têm custo. Na venda, a comissão só é cobrada quando o negócio é concluído. Na locação, os honorários são combinados com você antes do anúncio." },
  { q: "Preciso dar exclusividade?", a: "Conversamos sobre isso na avaliação. O mais importante é o imóvel estar com preço certo e bem apresentado." },
  { q: "O imóvel precisa estar vazio?", a: "Não. Informe no formulário se está vazio, ocupado ou alugado e combinamos as visitas respeitando quem está no imóvel." },
  { q: "Vocês divulgam o endereço exato?", a: "Não. No portal mostramos o condomínio e a região; o número da casa ou do apartamento não é divulgado." },
  { q: "Em quais regiões vocês atuam?", a: "Alphaville, Tamboré e as áreas nobres de Barueri e Santana de Parnaíba, com foco em imóveis em condomínio e imóveis comerciais." },
  { q: "Já tenho inquilino. Vocês podem só administrar?", a: "Sim. A administração não depende de a locação ter sido feita pela S.A. Veja a página de administração de imóveis." },
];

export const Route = createFileRoute("/anuncie-seu-imovel")({
  validateSearch: (s: Record<string, unknown>): { objetivo?: Goal } =>
    s.objetivo === "alugar" ? { objetivo: "alugar" } : s.objetivo === "vender" ? { objetivo: "vender" } : {},
  head: () => ({
    meta: [
      { title: OWNER_HUB.title },
      { name: "description", content: OWNER_HUB.description },
      { property: "og:title", content: OWNER_HUB.title },
      { property: "og:description", content: OWNER_HUB.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }),
      },
    ],
  }),
  component: AnunciePage,
});

function AnunciePage() {
  const { objetivo } = Route.useSearch();
  const [goal, setGoal] = useState<Goal>(objetivo ?? "vender");
  const page = OWNER_PAGES[goal === "vender" ? 0 : 1];

  return (
    <SiteLayout>
      {/* Hero com formulário */}
      <section className="bg-[#0D0D0D] text-white px-6 pt-12 md:pt-16 pb-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-14 items-start">
          <div>
            <nav aria-label="breadcrumb" className="text-xs text-white/50 mb-6">
              <Link to="/" className="hover:text-white">Início</Link> / Anuncie seu imóvel
            </nav>
            <p className="text-xs tracking-[0.2em] uppercase text-[#F2DA00] mb-4">Para proprietários</p>
            <h1 className="font-serif text-4xl md:text-[3.4rem] leading-[1.08] mb-6">
              Anuncie seu imóvel em Alphaville com quem <span className="text-[#F2DA00]">vende aqui há mais de 15 anos</span>
            </h1>
            <p className="text-lg text-white/75 leading-relaxed max-w-xl">
              Avaliação de mercado sem custo, fotos profissionais e divulgação no portal S.A Imóveis Alphaville, no site oficial e nas nossas redes. Conte sobre o seu imóvel e um corretor retorna pelo WhatsApp.
            </p>

            <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-xl">
              {STATS.map((s) => (
                <div key={s.label} className="border-t border-white/15 pt-3">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-serif text-3xl text-[#F2DA00] flex items-center gap-1">
                    {s.value}
                    {s.star && <Star className="h-5 w-5 fill-[#F2DA00] text-[#F2DA00]" />}
                  </dd>
                  <dd className="text-xs text-white/60 mt-1">{s.label}</dd>
                </div>
              ))}
            </dl>

            <ul className="mt-10 space-y-2.5 text-sm text-white/80">
              {["Avaliação e cadastro sem custo", "Endereço exato nunca divulgado", `Atendimento direto com ${OWNER_BROKERS.join(" e ")}`].map((t) => (
                <li key={t} className="flex gap-2.5"><Check className="h-4 w-4 text-[#F2DA00] mt-0.5 shrink-0" />{t}</li>
              ))}
            </ul>
          </div>

          <div id="formulario" className="text-ink">
            <div className="grid grid-cols-2 bg-white/10 p-1 mb-3" role="tablist" aria-label="O que você quer fazer com o imóvel">
              {(["vender", "alugar"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  role="tab"
                  aria-selected={goal === g}
                  onClick={() => setGoal(g)}
                  className={`py-3 text-[12px] font-bold uppercase tracking-widest transition ${goal === g ? "bg-[#F2DA00] text-[#0D0D0D]" : "text-white/80 hover:text-white"}`}
                >
                  Quero {g}
                </button>
              ))}
            </div>
            <OwnerForm key={page.path} page={page} />
            <a
              href={waLink(`Olá! Quero ${goal} meu imóvel com a S.A Imóveis.`)}
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-center justify-center gap-2 border border-white/25 text-white py-3 text-sm font-semibold hover:border-[#F2DA00] hover:text-[#F2DA00]"
            >
              <MessageCircle className="h-4 w-4" /> Prefiro falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Onde o imóvel aparece */}
      <section className="px-6 py-16 md:py-20">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs tracking-[0.2em] uppercase text-ink/60 mb-3">Divulgação</p>
          <h2 className="font-serif text-3xl md:text-4xl mb-10 max-w-2xl">Onde o seu imóvel vai aparecer</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {EXPOSURE.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-white ring-1 ring-ink/10 p-6">
                <Icon className="h-6 w-6 mb-4" />
                <h3 className="font-serif text-xl mb-2">{title}</h3>
                <p className="text-sm text-ink/75 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="px-6 py-16 bg-[#0D0D0D] text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl mb-10">Como funciona</h2>
          <ol className="grid md:grid-cols-4 gap-8">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t-2 border-[#F2DA00] pt-5">
                <span className="font-serif text-3xl text-white/30">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-serif text-xl mt-2 mb-2">{s.title}</h3>
                <p className="text-white/70 leading-relaxed text-sm">{s.text}</p>
              </li>
            ))}
          </ol>
          <a href="#formulario" className="mt-12 inline-block bg-[#F2DA00] text-[#0D0D0D] font-semibold px-6 py-3">Começar agora</a>
        </div>
      </section>

      {/* Caminhos */}
      <section className="px-6 py-16 md:py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl mb-10">Escolha o caminho</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { to: "/vender-meu-imovel" as const, eyebrow: "Venda", title: "Vender meu imóvel", text: OWNER_PAGES[0].description },
              { to: "/alugar-meu-imovel" as const, eyebrow: "Locação", title: "Alugar meu imóvel", text: OWNER_PAGES[1].description },
              { to: "/administracao-de-imoveis" as const, eyebrow: "Administração", title: "Já tenho inquilino", text: "Alugou por conta própria? Traga só a administração: cobrança, repasse, reajuste e manutenção." },
            ].map((c) => (
              <Link key={c.to} to={c.to} className="group block border border-ink/15 p-8 hover:border-[#0D0D0D] hover:bg-white transition">
                <p className="text-xs tracking-[0.2em] uppercase text-ink/55 mb-3">{c.eyebrow}</p>
                <h3 className="font-serif text-2xl mb-3">{c.title}</h3>
                <p className="text-sm text-ink/70 leading-relaxed mb-6">{c.text}</p>
                <span className="text-sm font-semibold underline underline-offset-4">Ver detalhes →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GoogleReviewsSection />

      {/* FAQ */}
      <section className="px-6 py-16 border-t border-ink/8">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl mb-8">Perguntas frequentes</h2>
          <div className="space-y-6">
            {FAQ.map((f) => (
              <div key={f.q} className="border-t border-ink/10 pt-4">
                <h3 className="font-serif text-lg mb-2">{f.q}</h3>
                <p className="text-ink/80 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#formulario" className="inline-block bg-[#F2DA00] text-[#0D0D0D] font-semibold px-6 py-3">Quero uma avaliação</a>
            <a href={waLink("Olá! Quero anunciar meu imóvel com a S.A Imóveis.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-ink/20 px-6 py-3 font-semibold hover:border-ink">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
