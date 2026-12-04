import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Check, MessageCircle } from "lucide-react";
import { SiteLayout } from "@/components/site-layout";
import { GoogleReviewsSection } from "@/components/google-reviews";
import { submitRadarLead } from "@/lib/radar.functions";
import { readTracking, maskPhone, trackRadar } from "@/components/radar/radar-utils";
import { SITE_URL } from "@/lib/site";
import { SERVICE_PAGES, waLink, type ServicePage } from "@/lib/service-pages";

const field = "w-full border border-ink/20 bg-background px-3 py-2.5 text-sm focus:outline-none focus:border-ink";
const PERIODS = ["Manhã", "Tarde", "Noite", "Qualquer horário"];

type Choice = { name: string; label: string; options: string[]; required?: boolean };
type Text = { name: string; label: string; placeholder?: string; required?: boolean; money?: boolean };
type FormSpec = { selects: Choice[]; texts: Text[] };

const FORMS: Record<ServicePage["kind"], FormSpec> = {
  administracao: {
    selects: [
      { name: "property_type", label: "Tipo do imóvel*", required: true, options: ["Casa em condomínio", "Apartamento", "Imóvel comercial", "Outro"] },
      {
        name: "rental_situation",
        label: "Situação*",
        required: true,
        options: [
          "Já está alugado: quero que vocês administrem",
          "Está vago: quero alugar e administrar",
          "Vou alugar por conta própria e depois administrar",
        ],
      },
    ],
    texts: [
      { name: "property_location", label: "Condomínio ou bairro*", placeholder: "Ex.: Alphaville Residencial 3", required: true },
      { name: "rent_value", label: "Valor do aluguel (R$)*", placeholder: "Ex.: 8.500", required: true, money: true },
    ],
  },
  financiamento: {
    selects: [
      { name: "property_chosen", label: "Já escolheu o imóvel?*", required: true, options: ["Sim, um imóvel da S.A", "Sim, outro imóvel", "Ainda não"] },
    ],
    texts: [
      { name: "property_value", label: "Valor do imóvel (R$)", placeholder: "Ex.: 1.500.000", money: true },
      { name: "down_payment", label: "Entrada disponível (R$)", placeholder: "Ex.: 400.000", money: true },
    ],
  },
  documentacao: {
    selects: [
      { name: "documentation_need", label: "Do que você precisa?*", required: true, options: ["Compra de imóvel", "Venda de imóvel", "Financiamento", "Regularização", "Outro"] },
    ],
    texts: [{ name: "property_location", label: "Condomínio ou bairro do imóvel", placeholder: "Ex.: Tamboré 1" }],
  },
};

function maskMoney(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 12);
  return d ? Number(d).toLocaleString("pt-BR") : "";
}

function ServiceForm({ page }: { page: ServicePage }) {
  const spec = FORMS[page.kind];
  const [phone, setPhone] = useState("");
  const [money, setMoney] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "ok">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    if (get("website")) return; // isca para robôs
    const missing = [...spec.selects, ...spec.texts].find((q) => q.required && !get(q.name));
    if (get("name").length < 2) return setError("Informe seu nome.");
    if (phone.replace(/\D/g, "").length < 10) return setError("Informe um WhatsApp com DDD.");
    if (missing) return setError(`Preencha: ${missing.label.replace("*", "")}.`);
    if (!f.get("consent")) return setError("É preciso aceitar a Política de Privacidade.");
    setError(null);
    setState("sending");
    const answers: Record<string, string> = { servico: page.menuLabel };
    for (const q of spec.selects) {
      const v = get(q.name);
      if (v) answers[q.name] = v;
    }
    for (const q of spec.texts) {
      const v = get(q.name);
      if (v) answers[q.name] = q.money ? `R$ ${v}` : v;
    }
    if (get("notes")) answers.notes = get("notes").slice(0, 400);
    try {
      await submitRadarLead({
        data: {
          ...readTracking(),
          interest_type: page.interest,
          conversion_context: page.context,
          answers,
          lead_name: get("name"),
          lead_phone: phone,
          lead_email: get("email"),
          preferred_contact_channel: "WhatsApp",
          preferred_contact_period: get("period"),
          privacy_consent: true,
        },
      });
      trackRadar("service_lead_submitted", { service: page.kind });
      setState("ok");
    } catch (err) {
      setState("idle");
      setError(err instanceof Error ? err.message : "Não foi possível enviar. Tente novamente.");
    }
  }

  if (state === "ok") {
    return (
      <div className="bg-[#0D0D0D] text-white p-8" role="status">
        <p className="font-serif text-2xl mb-2">Recebemos seus dados.</p>
        <p className="text-white/70">Um corretor da S.A Imóveis vai falar com você pelo WhatsApp no horário escolhido.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="bg-white p-6 md:p-8 ring-1 ring-ink/10 space-y-4" noValidate>
      <p className="font-serif text-2xl">{page.formTitle}</p>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label className="block text-sm">Nome*<input name="name" required minLength={2} maxLength={120} className={field} /></label>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block text-sm">WhatsApp*<input required inputMode="tel" value={phone} onChange={(e) => setPhone(maskPhone(e.target.value))} placeholder="(11) 90000-0000" className={field} /></label>
        <label className="block text-sm">E-mail (opcional)<input name="email" type="email" maxLength={255} className={field} /></label>
      </div>
      {spec.selects.map((q) => (
        <label key={q.name} className="block text-sm">
          {q.label}
          <select name={q.name} required={q.required} defaultValue="" className={field}>
            <option value="" disabled>Selecione</option>
            {q.options.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
      ))}
      <div className="grid sm:grid-cols-2 gap-4">
        {spec.texts.map((q) => (
          <label key={q.name} className={`block text-sm ${spec.texts.length === 1 ? "sm:col-span-2" : ""}`}>
            {q.label}
            {q.money ? (
              <input name={q.name} inputMode="numeric" value={money[q.name] ?? ""} onChange={(e) => setMoney((m) => ({ ...m, [q.name]: maskMoney(e.target.value) }))} placeholder={q.placeholder} className={field} />
            ) : (
              <input name={q.name} maxLength={200} placeholder={q.placeholder} className={field} />
            )}
          </label>
        ))}
      </div>
      <label className="block text-sm">Algo mais que devemos saber? (opcional)<textarea name="notes" rows={2} maxLength={400} className={field} /></label>
      <label className="block text-sm">Melhor horário para contato
        <select name="period" defaultValue="Qualquer horário" className={field}>{PERIODS.map((p) => <option key={p}>{p}</option>)}</select>
      </label>
      <label className="flex gap-2 text-xs text-ink/70"><input type="checkbox" name="consent" className="mt-0.5" />
        <span>Aceito o contato da S.A Imóveis conforme a <Link to="/politica-de-privacidade" className="underline">Política de Privacidade</Link>.</span>
      </label>
      {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
      <button type="submit" disabled={state === "sending"} className="w-full bg-[#F2DA00] text-[#0D0D0D] font-semibold py-3 hover:brightness-95 disabled:opacity-60">
        {state === "sending" ? "Enviando…" : page.submitLabel}
      </button>
      <a href={waLink(page.whatsappText)} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 w-full border border-ink/20 py-3 text-sm font-semibold hover:border-ink">
        <MessageCircle className="h-4 w-4" /> Prefiro chamar no WhatsApp
      </a>
    </form>
  );
}

export function serviceHead(page: ServicePage) {
  const url = `${SITE_URL}${page.path}`;
  return {
    meta: [
      { title: page.title },
      { name: "description", content: page.description },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: page.h1,
          description: page.description,
          url,
          areaServed: ["Alphaville", "Tamboré", "Barueri", "Santana de Parnaíba"],
          provider: { "@type": "RealEstateAgent", name: "S.A Imóveis Alphaville", url: SITE_URL },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Serviços", item: `${SITE_URL}/servicos` },
            { "@type": "ListItem", position: 3, name: page.menuLabel, item: url },
          ],
        }),
      },
    ],
  };
}

export function ServiceLanding({ page, extra }: { page: ServicePage; extra?: ReactNode }) {
  const others = SERVICE_PAGES.filter((p) => p.path !== page.path);
  return (
    <SiteLayout>
      <section className="px-6 pt-14 md:pt-20 pb-16 border-b border-ink/8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-12 items-start">
          <div>
            <nav aria-label="breadcrumb" className="text-xs text-ink/60 mb-6">
              <Link to="/" className="hover:text-ink">Início</Link> / <Link to="/servicos" className="hover:text-ink">Serviços</Link> / {page.menuLabel}
            </nav>
            <p className="text-xs tracking-[0.2em] uppercase text-ink/60 mb-4">{page.eyebrow}</p>
            <h1 className="font-serif text-4xl md:text-5xl leading-tight mb-6">{page.h1}</h1>
            <p className="text-lg text-ink/80 leading-relaxed max-w-xl">{page.lead}</p>
            <ul className="mt-8 space-y-3 max-w-xl">
              {page.highlights.map((h) => (
                <li key={h.title} className="flex gap-3">
                  <Check className="h-5 w-5 shrink-0 text-[#0D0D0D] mt-0.5" />
                  <span className="text-ink/80 text-sm leading-relaxed"><strong className="text-ink">{h.title}.</strong> {h.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div id="formulario"><ServiceForm page={page} /></div>
        </div>
      </section>

      {extra}

      <section className="px-6 py-16 bg-[#0D0D0D] text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl mb-10">Como funciona</h2>
          <ol className="grid md:grid-cols-4 gap-8">
            {page.steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-[#F2DA00] pt-5">
                <span className="font-serif text-3xl text-white/30">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-serif text-xl mt-2 mb-2">{s.title}</h3>
                <p className="text-white/70 leading-relaxed text-sm">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <GoogleReviewsSection />

      <section className="px-6 py-16 border-t border-ink/8">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-3xl mb-8">Perguntas frequentes</h2>
          <div className="space-y-6">
            {page.faq.map((f) => (
              <div key={f.q} className="border-t border-ink/10 pt-4">
                <h3 className="font-serif text-lg mb-2">{f.q}</h3>
                <p className="text-ink/80 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#formulario" className="inline-block bg-[#F2DA00] text-[#0D0D0D] font-semibold px-6 py-3">{page.submitLabel}</a>
            <a href={waLink(page.whatsappText)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-ink/20 px-6 py-3 font-semibold hover:border-ink">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
          <p className="mt-10 text-sm text-ink/60">
            Outros serviços:{" "}
            {others.map((o, i) => (
              <span key={o.path}>
                {i > 0 && " · "}
                <Link to={o.path} className="underline underline-offset-4 hover:text-ink">{o.menuLabel}</Link>
              </span>
            ))}
            {" · "}<Link to="/servicos" className="underline underline-offset-4 hover:text-ink">todos os serviços</Link>
          </p>
        </div>
      </section>
    </SiteLayout>
  );
}
