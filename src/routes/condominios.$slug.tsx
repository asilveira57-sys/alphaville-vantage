import { SITE_URL } from "@/lib/site";
import { absoluteImageUrl, firstRealImage, largeVariant } from "@/lib/image-fallbacks";
import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { getRedirectFor } from "@/lib/seo.functions";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { SiteLayout } from "@/components/site-layout";
import { InstitutionalBlock } from "@/components/section-page";
import { EditorialContent } from "@/components/editorial-content";
import { PremiumCondoCard } from "@/components/premium-cards/condo-card";
import { CondoPropertiesBlock } from "@/components/condominios/condo-properties-block";
import { CondoMarketStats } from "@/components/condominios/condo-market-stats";
import { getListingLinksForCondo } from "@/lib/listing-pages.functions";
import { ResolvedCta } from "@/components/resolved-cta";
import { getCondoDetails, type CondoDetailsDTO } from "@/lib/condo-details.functions";
import { CondoFacts, CondoAmenities, CondoGallery, CondoMap, CondoNearbyTable, CondoFaqBlock, CondoToc, mapQuery, buildCondoFaq } from "@/components/condominios/condo-details";
import { resized } from "@/lib/img-resize";
import { YouTubeVideo } from "@/components/youtube-video";
import { videoObjectScript } from "@/lib/youtube";

import { getEditorialBySlug, listRelated } from "@/lib/editorial.functions";
import { listCondoProperties } from "@/lib/condo-properties.functions";


const pageQO = (slug: string) => queryOptions({
  queryKey: ["editorial", "condominio", slug],
  queryFn: () => getEditorialBySlug({ data: { slug } }),
});
const relatedQO = (slug: string) => queryOptions({
  queryKey: ["editorial", "condominio", "related", slug],
  queryFn: () => listRelated({ data: { type: "condominio", excludeSlug: slug, limit: 3 } }),
});
type PropsArgs = { condominiumId: string | null; condoTerms: string[]; includedIds: string[]; excludedIds: string[]; titleFallback: string };
const propsQO = (slug: string, a: PropsArgs) => queryOptions({
  queryKey: ["condominio", "properties", slug, a],
  queryFn: () => listCondoProperties({ data: a }),
});
const linksQO = (condominiumId: string | null) => queryOptions({
  queryKey: ["condominio", "listing-links", condominiumId],
  queryFn: () => getListingLinksForCondo({ data: { condominiumId } }),
});
const detailsQO = (condominiumId: string | null) => queryOptions({
  queryKey: ["condominio", "details", condominiumId],
  queryFn: () => getCondoDetails({ data: { id: condominiumId } }),
});
const propsArgsFrom = (page: Record<string, unknown> | null | undefined): PropsArgs => ({
  condominiumId: (page?.["related_condominium"] as string | null) ?? null,
  condoTerms: (page?.["properties_condo_terms"] as string[] | null) ?? [],
  includedIds: (page?.["properties_included_ids"] as string[] | null) ?? [],
  excludedIds: (page?.["properties_excluded_ids"] as string[] | null) ?? [],
  titleFallback: (page?.["title"] as string | null) ?? "",
});

export const Route = createFileRoute("/condominios/$slug")({
  loader: async ({ params, context }) => {
    const page = await context.queryClient.ensureQueryData(pageQO(params.slug));
    if (!page || page.content_type !== "condominio") {
      // Condomínio desativado/separado: 301 cadastrado (ex.: Acqua Park genérico → busca).
      const r = await getRedirectFor({ data: { path: `/condominios/${params.slug}` } }).catch(() => null);
      if (r?.new_url) throw redirect({ href: r.new_url, statusCode: r.redirect_type === 302 ? 302 : 301 });
      throw notFound();
    }
    await context.queryClient.ensureQueryData(relatedQO(params.slug));
    const propsLoaded = await context.queryClient.ensureQueryData(propsQO(params.slug, propsArgsFrom(page as never)));
    await context.queryClient.ensureQueryData(linksQO(propsArgsFrom(page as never).condominiumId)).catch(() => []);
    const details = await context.queryClient.ensureQueryData(detailsQO(propsArgsFrom(page as never).condominiumId)).catch(() => null);
    const faq = buildCondoFaq(details, propsLoaded.items, page.title);
    return { page, details, faq };
  },

  head: ({ params, loaderData }) => {
    const p = loaderData?.page;
    const url = `${SITE_URL}/condominios/${params.slug}`;
    if (!p) return { meta: [{ title: "Condomínio — S.A Imóveis Alphaville" }] };
    const title = p.meta_title ?? `${p.title} — S.A Imóveis Alphaville`;
    const description = p.meta_description ?? p.excerpt ?? "";
    // Same photo order as the cards: guide photo → condominium photo → latest active property photo.
    const d = (loaderData as { details?: CondoDetailsDTO | null } | undefined)?.details ?? null;
    const faqAll = (loaderData as { faq?: Array<{ question: string; answer: string }> } | undefined)?.faq ?? [];
    const galleryImg = d?.gallery?.[0]?.url ? resized(d.gallery[0].url, 1200) : null;
    const image = absoluteImageUrl(firstRealImage(p.og_image, galleryImg, largeVariant(p.card_image)), SITE_URL) ?? undefined;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: p.og_title ?? p.title },
        { property: "og:description", content: p.og_description ?? description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        ...(image ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
        { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
      ],
      links: [{ rel: "canonical", href: p.canonical_url || url }],
      scripts: [
        ...videoObjectScript((p as { video?: unknown }).video, { title: p.title, description: description || null, pageUrl: url }),
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": d ? "ApartmentComplex" : (p.schema_type ?? "Place"),
            ...(d?.parent ? { containedInPlace: { "@type": "Place", name: d.parent } } : {}),
            name: d?.official_name || p.title,
            alternateName: d?.official_name && d.official_name !== p.title ? p.title : undefined,
            description: description || undefined,
            image: d?.gallery?.length ? d.gallery.slice(0, 6).map((g) => absoluteImageUrl(resized(g.url, 1200), SITE_URL)) : (image ?? undefined),
            url,
            address: {
              "@type": "PostalAddress",
              ...(d?.address ? { streetAddress: d.address } : {}),
              ...(p.related_neighborhood ? { addressLocality: p.related_neighborhood } : {}),
              ...(d?.postal_code ? { postalCode: d.postal_code } : {}),
              addressRegion: "SP",
              addressCountry: "BR",
            },
            ...(d?.lat != null && d?.lng != null ? { geo: { "@type": "GeoCoordinates", latitude: d.lat, longitude: d.lng } } : {}),
            ...(d?.amenities?.length ? { amenityFeature: d.amenities.map((a) => ({ "@type": "LocationFeatureSpecification", name: a, value: true })) } : {}),
            ...(d?.units_count ? { numberOfAccommodationUnits: d.units_count } : {}),
            ...(d?.year_built ? { yearBuilt: d.year_built } : {}),
            ...(d ? { hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery(d))}` } : {}),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "Condomínios", item: `${SITE_URL}/condominios` },
              { "@type": "ListItem", position: 3, name: p.title, item: url },
            ],
          }),
        },
        ...(faqAll.length ? [{
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqAll.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
          }),
        }] : []),
      ],
    };
  },
  component: CondoPage,
  errorComponent: ({ error }) => (
    <SiteLayout>
      <section className="px-6 py-24 max-w-3xl mx-auto">
        <p className="text-sm text-muted-foreground">Erro: {(error as Error).message}</p>
        <Link to="/condominios" className="mt-6 inline-block text-sm underline">Voltar à lista</Link>
      </section>
    </SiteLayout>
  ),
  notFoundComponent: () => (
    <SiteLayout>
      <section className="px-6 py-24 max-w-3xl mx-auto">
        <h1 className="font-serif text-3xl mb-4">Condomínio não encontrado</h1>
        <p className="text-sm text-muted-foreground mb-6">
          Ainda não publicamos esta página. Volte em breve ou explore a lista completa.
        </p>
        <Link to="/condominios" className="text-sm underline">Ver condomínios</Link>
      </section>
    </SiteLayout>
  ),
});

function CondoPage() {
  const { slug } = Route.useParams();
  const { data: page } = useSuspenseQuery(pageQO(slug));
  const { data: related } = useSuspenseQuery(relatedQO(slug));
  const { data: propsData } = useSuspenseQuery(propsQO(slug, propsArgsFrom(page as never)));
  const { data: listingLinks } = useSuspenseQuery(linksQO(propsArgsFrom(page as never).condominiumId));
  const { data: details } = useSuspenseQuery(detailsQO(propsArgsFrom(page as never).condominiumId));
  const city = propsData.items.find((i) => i.city)?.city ?? null;
  const parentName = details?.parent ?? null;
  if (!page) return null;
  const blockEnabled = (page as { properties_block_enabled?: boolean }).properties_block_enabled !== false;
  const blockTitle =
    (page as { properties_block_title?: string | null }).properties_block_title?.trim() ||
    `Imóveis no ${page.title}`;


  return (
    <SiteLayout>
      <section className="px-6 pt-16 md:pt-24 pb-12 border-b border-ink/8">
        <div className="max-w-5xl mx-auto">
          <nav aria-label="Trilha" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              <li><Link to="/" className="hover:text-ink">Início</Link></li>
              <li className="flex items-center gap-2"><span aria-hidden>/</span><Link to="/condominios" className="hover:text-ink">Condomínios</Link></li>
              <li className="flex items-center gap-2"><span aria-hidden>/</span><span className="text-ink">{page.title}</span></li>
            </ol>
          </nav>
          {page.related_neighborhood && (
            <p className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-6">
              Condomínio · {page.related_neighborhood}
            </p>
          )}
          <h1 className="font-serif text-5xl md:text-6xl font-medium leading-[1.05] tracking-tight text-balance max-w-[22ch]">{details?.official_name || page.title}</h1>
          {page.excerpt && (
            <p className="mt-8 text-lg text-muted-foreground leading-relaxed max-w-[60ch] text-pretty">{page.excerpt}</p>
          )}
          {details && <CondoToc d={details} hasProps={blockEnabled && propsData.items.length > 0} />}
        </div>
      </section>

      {details?.gallery.length ? (
        <CondoGallery d={details} />
      ) : page.card_image && (
        <section className="px-6 py-12 bg-ink/[0.02]">
          <div className="max-w-5xl mx-auto">
            <img width={1200} height={675} decoding="async" src={largeVariant(page.card_image) ?? page.card_image} alt={page.title} className="w-full h-auto" loading="lazy" />
          </div>
        </section>
      )}

      <YouTubeVideo video={(page as { video?: unknown }).video} fallbackTitle={page.title} className="border-t border-ink/8" />

      <section className="px-6 py-16 border-t border-ink/8">
        <div className="max-w-3xl mx-auto">
          <EditorialContent html={page.html_content} />
        </div>
      </section>

      {details && <CondoFacts d={details} items={propsData.items} neighborhood={page.related_neighborhood} city={city} parentName={parentName} />}
      {details && <CondoAmenities d={details} />}
      {details && <CondoMap d={details} city={city} />}
      {details && <CondoNearbyTable d={details} />}

      {blockEnabled && (
        <CondoMarketStats name={page.title} items={propsData.items} links={listingLinks} />
      )}

      {blockEnabled && (
        <div id="imoveis" className="scroll-mt-28">
        <CondoPropertiesBlock
          title={blockTitle}
          condominiumName={propsData.condominiumName ?? page.title}
          items={propsData.items}
          rentItems={propsData.rentItems}
          saleItems={propsData.saleItems}
        />
        </div>
      )}

      <CondoFaqBlock items={buildCondoFaq(details, propsData.items, page.title)} />

      <ResolvedCta
        contentType="condominio"
        keys={[details?.usage === "comercial" ? "condominio:comercial" : "condominio:residencial"]}
        vars={{ condominio: propsData.condominiumName ?? page.title, titulo: page.title }}
        ctaId={(page as { cta_id?: string | null }).cta_id ?? null}
        hidden={(page as { cta_hidden?: boolean | null }).cta_hidden ?? false}
        legacy={{
          title: (page as { cta_title?: string | null }).cta_title,
          text: (page as { cta_text?: string | null }).cta_text,
          buttonLabel: (page as { cta_button_label?: string | null }).cta_button_label,
          buttonUrl: (page as { cta_button_url?: string | null }).cta_button_url,
        }}
      />







      {related.length > 0 && (
        <section className="px-6 py-16 border-t border-ink/8 bg-ink/[0.02]">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-serif text-2xl mb-8">Veja também</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {related.map((r) => (
                <PremiumCondoCard
                  key={r.id}
                  slug={r.slug}
                  title={r.title}
                  image={r.card_image}
                  neighborhood={r.related_neighborhood}
                  excerpt={r.excerpt}
                />
              ))}
            </div>

          </div>
        </section>
      )}

      <section className="px-6 py-14 border-t border-ink/8">
        <div className="max-w-7xl mx-auto bg-[#0D0D0D] text-white p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl mb-2">Tem um imóvel neste condomínio?</h2>
            <p className="text-white/70">Venda ou alugue com avaliação de mercado e divulgação no portal da S.A Imóveis.</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link to="/vender-meu-imovel" className="bg-[#F2DA00] text-[#0D0D0D] font-semibold px-5 py-3">Vender meu imóvel</Link>
            <Link to="/alugar-meu-imovel" className="border border-white/40 px-5 py-3 hover:border-[#F2DA00]">Alugar meu imóvel</Link>
          </div>
        </div>
      </section>

      <InstitutionalBlock />
    </SiteLayout>
  );
}
