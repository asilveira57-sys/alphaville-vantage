import { createFileRoute, Link, useRouter, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SiteLayout } from "@/components/site-layout";
import { HtmlEditor } from "@/components/html-editor";
import { SeoPanel } from "@/components/seo-panel";
import { EditorialContent } from "@/components/editorial-content";
import { ImageUpload, ImageGalleryUpload } from "@/components/image-upload";
import { RelatedSelect } from "@/components/related-select";
import { CondoPropertiesPicker } from "@/components/cms/condo-properties-picker";
import { useAutosave } from "@/components/editor/use-autosave";
import { TagsInput } from "@/components/editor/tags-input";
import { HubCardsEditor, type HubCardDraft } from "@/components/editor/hub-cards-editor";

import { PostHelpBlock } from "@/components/post-help-block";
import { PostCtaBlock } from "@/components/post-cta-block";
import { CtaSelector } from "@/components/cta-selector";
import { resolveImage } from "@/lib/image-fallbacks";
import { checkIsAdmin } from "@/lib/admin.functions";
import {
  getEditorialByIdAdmin,
  upsertEditorialPage,
  listBairroOptions,
  listCondominioOptions,
  generateSeoMetadata,
} from "@/lib/editorial.functions";
import { hasH1, hasInternalLink, wordCount } from "@/lib/sanitize-html";


export const Route = createFileRoute("/_authenticated/cms/$id")({
  head: () => ({ meta: [{ title: "Editar página — CMS" }, { name: "robots", content: "noindex,nofollow" }] }),
  component: CmsEditorPage,
});

type HubCard = { eyebrow: string; title: string; lead: string; to: string; image: string };
type FaqItem = { question: string; answer: string };
type DevelopmentDetails = {
  construction: string;
  realization: string;
  address: string;
  delivery: string;
  land_area: string;
  units: string;
  architecture: string;
  decoration: string;
  landscaping: string;
  sizes: string;
  parking: string;
  typologies: Array<{ title: string; description: string; detail: string }>;
  moment_title: string;
  moment_text: string;
  location_title: string;
  location_text: string;
  analysis_title: string;
  analysis_text: string;
};

const EMPTY_DEVELOPMENT_DETAILS: DevelopmentDetails = {
  construction: "", realization: "", address: "", delivery: "", land_area: "", units: "",
  architecture: "", decoration: "", landscaping: "", sizes: "", parking: "", typologies: [],
  moment_title: "Momento do empreendimento", moment_text: "",
  location_title: "Localização", location_text: "",
  analysis_title: "Análise da S.A. Imóveis", analysis_text: "",
};

type FormState = {
  id?: string;
  title: string;
  slug: string;
  content_type: "condominio" | "bairro" | "cidade" | "guia" | "blog" | "institucional" | "hub" | "empreendimento" | "parceiro";
  excerpt: string;
  html_content: string;
  featured_image: string;
  gallery_images: string[];
  status: "draft" | "published" | "archived";
  is_featured: boolean;
  display_order: number;
  tags: string[];
  related_neighborhood: string;
  related_condominium: string;
  meta_title: string;
  meta_description: string;
  focus_keyword: string;
  secondary_keywords: string[];
  canonical_url: string;
  og_title: string;
  og_description: string;
  og_image: string;
  schema_type: "Article" | "BlogPosting" | "Place" | "Residence" | "LocalBusiness";
  hero_eyebrow: string;
  cards: HubCard[];
  development_details: DevelopmentDetails;
  // Bloco de ajuda
  help_title: string;
  help_text: string;
  help_button_label: string;
  help_button_url: string;
  // CTA
  cta_title: string;
  cta_text: string;
  cta_button_label: string;
  cta_button_url: string;
  imoveis_url: string;
  imoveis_label: string;
  // Classificações
  cidade: string;
  regiao: string;
  bairro: string;
  condominio: string;
  categoria_editorial: string;
  perfil_publico: string;
  intencao_imobiliaria: string;
  tipos_imovel_relacionados: string[];
  tags_contextuais: string[];
  // Radar
  conversion_context: string;
  personalization_enabled: boolean;
  // Metadados
  reading_minutes: number | null;
  faq: FaqItem[];
  meta_keywords: string;
  social_image: string;
  robots_index: boolean;
  robots_follow: boolean;
  cta_id: string | null;
  cta_hidden: boolean;
  // Bloco de imóveis (condomínio)
  properties_block_enabled: boolean;
  properties_block_title: string;
  properties_condo_terms: string[];
  properties_included_ids: string[];
  properties_excluded_ids: string[];
  // Vídeo do YouTube (player + VideoObject)
  video: { url: string; title: string; description: string; upload_date: string; duration: string; chapters: string; had?: boolean };
};

const EMPTY_VIDEO = { url: "", title: "", description: "", upload_date: "", duration: "", chapters: "" };
// Sem link: não envia a coluna (null só se a página já tinha vídeo), assim o
// CMS continua salvando mesmo antes de rodar supabase/sql/videos-youtube.sql.
function videoPayload(v: FormState["video"]) {
  const { had, ...rest } = v;
  if (rest.url.trim()) return { ...rest, url: rest.url.trim() };
  return had ? null : undefined;
}

const EMPTY: FormState = {
  title: "", slug: "", content_type: "blog", excerpt: "", html_content: "",
  featured_image: "", gallery_images: [], status: "draft", is_featured: false,
  display_order: 0, tags: [], related_neighborhood: "", related_condominium: "",
  meta_title: "", meta_description: "", focus_keyword: "", secondary_keywords: [],
  canonical_url: "", og_title: "", og_description: "", og_image: "", schema_type: "Article",
  hero_eyebrow: "", cards: [],
  development_details: EMPTY_DEVELOPMENT_DETAILS,
  help_title: "", help_text: "", help_button_label: "", help_button_url: "",
  cta_title: "", cta_text: "", cta_button_label: "", cta_button_url: "",
  imoveis_url: "", imoveis_label: "",
  cidade: "", regiao: "", bairro: "", condominio: "",
  categoria_editorial: "", perfil_publico: "", intencao_imobiliaria: "",
  tipos_imovel_relacionados: [], tags_contextuais: [],
  conversion_context: "", personalization_enabled: false,
  reading_minutes: null, faq: [],
  meta_keywords: "", social_image: "", robots_index: true, robots_follow: true,
  cta_id: null, cta_hidden: false,
  properties_block_enabled: true, properties_block_title: "",
  properties_condo_terms: [], properties_included_ids: [], properties_excluded_ids: [],
  video: EMPTY_VIDEO,
};

const slugify = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);

function isMeaningfullyEmptyHtml(html: string | null | undefined) {
  const raw = html ?? "";
  if (/<(img|iframe|video|audio|table)\b/i.test(raw)) return false;
  const text = raw
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length === 0;
}

function toFormState(p: any): FormState {
  return {
    id: p.id,
    title: p.title ?? "",
    slug: p.slug ?? "",
    content_type: p.content_type,
    excerpt: p.excerpt ?? "",
    html_content: p.html_content ?? "",
    featured_image: p.featured_image ?? "",
    gallery_images: p.gallery_images ?? [],
    status: p.status,
    is_featured: !!p.is_featured,
    display_order: p.display_order ?? 0,
    tags: p.tags ?? [],
    related_neighborhood: p.related_neighborhood ?? "",
    related_condominium: p.related_condominium ?? "",
    properties_block_enabled: p.properties_block_enabled !== false,
    properties_block_title: p.properties_block_title ?? "",
    properties_condo_terms: p.properties_condo_terms ?? [],
    properties_included_ids: p.properties_included_ids ?? [],
    properties_excluded_ids: p.properties_excluded_ids ?? [],
    video: { ...EMPTY_VIDEO, ...(p.video && typeof p.video === "object" ? { ...p.video, had: true } : {}) },
    meta_title: p.meta_title ?? "",
    meta_description: p.meta_description ?? "",
    focus_keyword: p.focus_keyword ?? "",
    secondary_keywords: p.secondary_keywords ?? [],
    canonical_url: p.canonical_url ?? "",
    og_title: p.og_title ?? "",
    og_description: p.og_description ?? "",
    og_image: p.og_image ?? "",
    schema_type: p.schema_type ?? "Article",
    meta_keywords: p.meta_keywords ?? "",
    social_image: p.social_image ?? "",
    robots_index: p.robots_index !== false,
    robots_follow: p.robots_follow !== false,
    cta_id: p.cta_id ?? null,
    cta_hidden: !!p.cta_hidden,
    hero_eyebrow: p.hero_eyebrow ?? "",
    cards: Array.isArray(p.cards)
      ? p.cards.map((c: any) => ({
          eyebrow: c?.eyebrow ?? "",
          title: c?.title ?? "",
          lead: c?.lead ?? "",
          to: c?.to ?? "",
          image: c?.image ?? "",
        }))
      : [],
    development_details: {
      ...EMPTY_DEVELOPMENT_DETAILS,
      ...(p.development_details && typeof p.development_details === "object" ? p.development_details : {}),
      typologies: Array.isArray(p.development_details?.typologies) ? p.development_details.typologies : [],
    },
    help_title: p.help_title ?? "",
    help_text: p.help_text ?? "",
    help_button_label: p.help_button_label ?? "",
    help_button_url: p.help_button_url ?? "",
    cta_title: p.cta_title ?? "",
    cta_text: p.cta_text ?? "",
    cta_button_label: p.cta_button_label ?? "",
    cta_button_url: p.cta_button_url ?? "",
    imoveis_url: p.imoveis_url ?? "",
    imoveis_label: p.imoveis_label ?? "",
    cidade: p.cidade ?? "",
    regiao: p.regiao ?? "",
    bairro: p.bairro ?? "",
    condominio: p.condominio ?? "",
    categoria_editorial: p.categoria_editorial ?? "",
    perfil_publico: p.perfil_publico ?? "",
    intencao_imobiliaria: p.intencao_imobiliaria ?? "",
    tipos_imovel_relacionados: p.tipos_imovel_relacionados ?? [],
    tags_contextuais: p.tags_contextuais ?? [],
    conversion_context: p.conversion_context ?? "",
    personalization_enabled: !!p.personalization_enabled,
    reading_minutes: typeof p.reading_minutes === "number" ? p.reading_minutes : null,
    faq: Array.isArray(p.faq)
      ? p.faq.map((f: any) => ({ question: f?.question ?? "", answer: f?.answer ?? "" }))
      : [],
  };
}

function CmsEditorPage() {
  const { id } = Route.useParams();
  const isNew = id === "novo";
  const router = useRouter();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const checkFn = useServerFn(checkIsAdmin);
  const getFn = useServerFn(getEditorialByIdAdmin);
  const upsertFn = useServerFn(upsertEditorialPage);
  const bairrosFn = useServerFn(listBairroOptions);
  const condosFn = useServerFn(listCondominioOptions);
  const seoFn = useServerFn(generateSeoMetadata);

  const adminQ = useQuery({ queryKey: ["isAdmin"], queryFn: () => checkFn() });
  const pageQ = useQuery({
    queryKey: ["cms", id],
    queryFn: () => getFn({ data: { id } }),
    enabled: !isNew && !!adminQ.data?.isAdmin,
  });
  const bairrosQ = useQuery({
    queryKey: ["cms-bairros"],
    queryFn: () => bairrosFn(),
    enabled: !!adminQ.data?.isAdmin,
  });
  const condosQ = useQuery({
    queryKey: ["cms-condos"],
    queryFn: () => condosFn(),
    enabled: !!adminQ.data?.isAdmin,
  });

  const [form, setForm] = useState<FormState>(EMPTY);
  const [tab, setTab] = useState<"conteudo" | "post" | "imoveis" | "seo">("conteudo");
  const [preview, setPreview] = useState(false);
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [loadedKey, setLoadedKey] = useState(isNew ? "novo" : "");
  const dbContentRef = useRef("");
  const snapKey = `cms:snapshot:${id}`;

  useEffect(() => {
    if (isNew) {
      if (loadedKey !== "novo") {
        setForm(EMPTY);
        dbContentRef.current = "";
        setSlugTouched(false);
        setLoadedKey("novo");
      }
      return;
    }
    if (!pageQ.data || loadedKey === id || (pageQ.data as any).id !== id) return;

    const dbForm = toFormState(pageQ.data);
    let nextForm = dbForm;

    try {
      const raw = sessionStorage.getItem(snapKey);
      if (raw) {
        const snap = JSON.parse(raw) as FormState;
        const safeSnapshot =
          snap.id === dbForm.id &&
          (!isMeaningfullyEmptyHtml(snap.html_content) || isMeaningfullyEmptyHtml(dbForm.html_content));

        if (safeSnapshot && snap.html_content !== dbForm.html_content) {
          if (window.confirm("Encontramos alterações não salvas desta página. Deseja restaurá-las?")) {
            nextForm = snap;
          } else {
            sessionStorage.removeItem(snapKey);
          }
        } else if (!safeSnapshot) {
          sessionStorage.removeItem(snapKey);
        }
      }
    } catch { /* ignore */ }

    setForm(nextForm);
    dbContentRef.current = dbForm.html_content;
    setSlugTouched(true);
    setLoadedKey(id);
  }, [pageQ.data, isNew, id, snapKey, loadedKey]);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function onTitleChange(v: string) {
    set("title", v);
    if (!slugTouched) setForm((f) => ({ ...f, title: v, slug: slugify(v) }));
  }

  const score = useMemo(() => {
    const checks = [
      { id: "Meta title", ok: !!form.meta_title },
      { id: "Meta description", ok: !!form.meta_description },
      { id: "Slug", ok: !!form.slug },
      { id: "H1 no conteúdo", ok: hasH1(form.html_content) },
      { id: "600+ palavras", ok: wordCount(form.html_content) >= 600 },
      { id: "Link interno", ok: hasInternalLink(form.html_content) },
    ];
    return { checks, passed: checks.filter((c) => c.ok).length };
  }, [form]);

  const saveMut = useMutation({
    mutationFn: async () => {
      // Salvamento manual é intencional: se o editor está vazio, o conteúdo é apagado de fato.
      const htmlContent = form.html_content;
      return upsertFn({
        data: {
          id: form.id,
          title: form.title,
          slug: form.slug || slugify(form.title),
          content_type: form.content_type,
          excerpt: form.excerpt || null,
          html_content: htmlContent,
          allow_empty_content: true,
          featured_image: form.featured_image || null,
          gallery_images: form.gallery_images,
          status: form.status,
          is_featured: form.is_featured,
          display_order: form.display_order,
          tags: form.tags,
          related_neighborhood: form.related_neighborhood || null,
          related_condominium: form.related_condominium || null,
          meta_title: form.meta_title || null,
          meta_description: form.meta_description || null,
          focus_keyword: form.focus_keyword || null,
          secondary_keywords: form.secondary_keywords,
          canonical_url: form.canonical_url || null,
          og_title: form.og_title || null,
          og_description: form.og_description || null,
          og_image: form.og_image || null,
          schema_type: form.schema_type,
          meta_keywords: form.meta_keywords || null,
          social_image: form.social_image || null,
          robots_index: form.robots_index,
          robots_follow: form.robots_follow,
          cta_id: form.cta_id,
          cta_hidden: form.cta_hidden,
          hero_eyebrow: form.hero_eyebrow || null,
          cards: form.cards,
          development_details: form.development_details,
          help_title: form.help_title || null,
          help_text: form.help_text || null,
          help_button_label: form.help_button_label || null,
          help_button_url: form.help_button_url || null,
          cta_title: form.cta_title || null,
          cta_text: form.cta_text || null,
          cta_button_label: form.cta_button_label || null,
          cta_button_url: form.cta_button_url || null,
          imoveis_url: form.imoveis_url || null,
          imoveis_label: form.imoveis_label || null,
          cidade: form.cidade || null,
          regiao: form.regiao || null,
          bairro: form.bairro || null,
          condominio: form.condominio || null,
          categoria_editorial: form.categoria_editorial || null,
          perfil_publico: form.perfil_publico || null,
          intencao_imobiliaria: form.intencao_imobiliaria || null,
          tipos_imovel_relacionados: form.tipos_imovel_relacionados,
          tags_contextuais: form.tags_contextuais,
          conversion_context: form.conversion_context || null,
          personalization_enabled: form.personalization_enabled,
          reading_minutes: form.reading_minutes,
          faq: form.faq,
          properties_block_enabled: form.properties_block_enabled,
          properties_block_title: form.properties_block_title || null,
          properties_condo_terms: form.properties_condo_terms,
          properties_included_ids: form.properties_included_ids,
          properties_excluded_ids: form.properties_excluded_ids,
          video: videoPayload(form.video),
        } as any,
      });
    },
    onSuccess: (row: any) => {
      dbContentRef.current = row?.html_content ?? form.html_content;
      queryClient.invalidateQueries({ queryKey: ["editorial"] });
      if (isNew && row?.id) {
        navigate({ to: "/cms/$id", params: { id: row.id } });
      } else {
        router.invalidate();
      }
    },
  });

  // -------- Session storage snapshot (recovery from accidental reload) --------
  useEffect(() => {
    if (isNew || !form.id || loadedKey !== id) return;
    if (isMeaningfullyEmptyHtml(form.html_content) && !isMeaningfullyEmptyHtml(dbContentRef.current)) return;
    try { sessionStorage.setItem(snapKey, JSON.stringify(form)); } catch { /* quota */ }
  }, [form, isNew, snapKey, loadedKey, id]);

  // -------- Auto-save (debounced) --------
  const autoSave = useCallback(async (f: FormState) => {
    if (!f.id || !f.title) return;
    if (isMeaningfullyEmptyHtml(f.html_content) && !isMeaningfullyEmptyHtml(dbContentRef.current)) return;
    await upsertFn({
      data: {
        id: f.id,
        title: f.title,
        slug: f.slug || slugify(f.title),
        content_type: f.content_type,
        excerpt: f.excerpt || null,
        html_content: f.html_content,
        featured_image: f.featured_image || null,
        gallery_images: f.gallery_images,
        status: f.status,
        is_featured: f.is_featured,
        display_order: f.display_order,
        tags: f.tags,
        related_neighborhood: f.related_neighborhood || null,
        related_condominium: f.related_condominium || null,
        meta_title: f.meta_title || null,
        meta_description: f.meta_description || null,
        focus_keyword: f.focus_keyword || null,
        secondary_keywords: f.secondary_keywords,
        canonical_url: f.canonical_url || null,
        og_title: f.og_title || null,
        og_description: f.og_description || null,
        og_image: f.og_image || null,
        schema_type: f.schema_type,
        meta_keywords: f.meta_keywords || null,
        social_image: f.social_image || null,
        robots_index: f.robots_index,
        robots_follow: f.robots_follow,
        cta_id: f.cta_id,
        cta_hidden: f.cta_hidden,
        hero_eyebrow: f.hero_eyebrow || null,
        cards: f.cards,
        development_details: f.development_details,
        help_title: f.help_title || null,
        help_text: f.help_text || null,
        help_button_label: f.help_button_label || null,
        help_button_url: f.help_button_url || null,
        cta_title: f.cta_title || null,
        cta_text: f.cta_text || null,
        cta_button_label: f.cta_button_label || null,
        cta_button_url: f.cta_button_url || null,
        imoveis_url: f.imoveis_url || null,
        imoveis_label: f.imoveis_label || null,
        cidade: f.cidade || null,
        regiao: f.regiao || null,
        bairro: f.bairro || null,
        condominio: f.condominio || null,
        categoria_editorial: f.categoria_editorial || null,
        perfil_publico: f.perfil_publico || null,
        intencao_imobiliaria: f.intencao_imobiliaria || null,
        tipos_imovel_relacionados: f.tipos_imovel_relacionados,
        tags_contextuais: f.tags_contextuais,
        conversion_context: f.conversion_context || null,
        personalization_enabled: f.personalization_enabled,
        reading_minutes: f.reading_minutes,
        faq: f.faq,
        properties_block_enabled: f.properties_block_enabled,
        properties_block_title: f.properties_block_title || null,
        properties_condo_terms: f.properties_condo_terms,
        properties_included_ids: f.properties_included_ids,
        properties_excluded_ids: f.properties_excluded_ids,
        video: videoPayload(f.video),
      } as any,
    });
    dbContentRef.current = f.html_content;
    try { sessionStorage.removeItem(snapKey); } catch { /* ignore */ }
  }, [upsertFn, snapKey]);

  const autosaveEnabled = !isNew && loadedKey === id && !!form.id && form.status !== "published";
  const { state: saveState } = useAutosave({
    data: form,
    save: autoSave,
    enabled: autosaveEnabled,
    debounceMs: 2000,
    resetKey: loadedKey,
  });


  const seoMut = useMutation({
    mutationFn: async () => {
      return seoFn({
        data: {
          title: form.title,
          excerpt: form.excerpt || null,
          html_content: form.html_content || null,
          content_type: form.content_type,
          related_neighborhood: form.related_neighborhood || null,
        },
      });
    },
    onSuccess: (res: any) => {
      setForm((f) => ({
        ...f,
        meta_title: res.meta_title || f.meta_title,
        meta_description: res.meta_description || f.meta_description,
        focus_keyword: res.focus_keyword || f.focus_keyword,
        secondary_keywords: res.secondary_keywords?.length ? res.secondary_keywords : f.secondary_keywords,
      }));
    },
  });

  const bairroOpts = (bairrosQ.data ?? []).map((b) => ({ value: b.slug, label: b.title, hint: b.slug }));
  const condoOpts = (condosQ.data ?? []).map((c) => ({ value: c.id, label: c.name, hint: c.region ?? undefined }));

  if (adminQ.isLoading) return <SiteLayout><div className="px-6 py-24 text-sm">Carregando…</div></SiteLayout>;
  if (!adminQ.data?.isAdmin) return <SiteLayout><div className="px-6 py-24 text-sm">Acesso restrito.</div></SiteLayout>;
  if (!isNew && (pageQ.isLoading || loadedKey !== id)) return <SiteLayout><div className="px-6 py-24 text-sm">Carregando página…</div></SiteLayout>;

  return (
    <SiteLayout>
      <div className="max-w-6xl mx-auto px-6 py-10 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <Link to="/cms" className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground hover:text-ink">← CMS</Link>
            <h1 className="font-serif text-3xl text-ink mt-2">{isNew ? "Nova página" : "Editar página"}</h1>
          </div>
          <div className="flex gap-3 items-center">
            <AutoSaveIndicator state={saveState} enabled={autosaveEnabled} status={form.status} />
            <button onClick={() => setPreview((p) => !p)} className="text-xs uppercase tracking-widest border border-ink/20 px-4 py-2 hover:bg-ink/5">
              {preview ? "Editor" : "Pré-visualizar"}
            </button>
            <button
              onClick={() => saveMut.mutate()}
              disabled={saveMut.isPending || !form.title}
              className="bg-ink text-canvas px-5 py-2.5 text-xs uppercase tracking-widest font-medium hover:bg-ink/85 disabled:opacity-50"
            >
              {saveMut.isPending ? "Salvando…" : "Salvar"}
            </button>
          </div>

        </div>

        {saveMut.error && <p className="text-xs text-red-600">{(saveMut.error as Error).message}</p>}
        {saveMut.data && <p className="text-xs text-emerald-700">Salvo.</p>}

        {/* SEO score */}
        <div className="border border-ink/10 px-4 py-3 flex gap-4 flex-wrap items-center text-xs">
          <strong className="text-[10px] uppercase tracking-widest text-muted-foreground">SEO {score.passed}/{score.checks.length}</strong>
          {score.checks.map((c) => (
            <span key={c.id} className={c.ok ? "text-emerald-700" : "text-amber-700"}>{c.ok ? "✓" : "○"} {c.id}</span>
          ))}
        </div>

        <div className="flex gap-2 text-xs uppercase tracking-widest border-b border-ink/10">
          {((form.content_type === "condominio"
            ? (["conteudo", "post", "imoveis", "seo"] as const)
            : (["conteudo", "post", "seo"] as const)) as readonly ("conteudo" | "post" | "imoveis" | "seo")[]).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`px-4 py-2 -mb-px border-b-2 ${tab === t ? "border-ink text-ink" : "border-transparent text-muted-foreground"}`}>
              {form.content_type === "empreendimento"
                ? t === "conteudo" ? "Apresentação" : t === "post" ? "Ficha e projeto" : "SEO & Open Graph"
                : t === "conteudo" ? "Conteúdo" : t === "post" ? "Post & CTA" : t === "imoveis" ? "Imóveis" : "SEO & Open Graph"}
            </button>
          ))}
        </div>

        {tab === "conteudo" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <Field label="Título">
                <input value={form.title} onChange={(e) => onTitleChange(e.target.value)} className={inputCls} />
              </Field>
              <Field label="Slug">
                <input
                  value={form.slug}
                  onChange={(e) => { setSlugTouched(true); set("slug", e.target.value); }}
                  className={`${inputCls} font-mono`}
                  placeholder="ex: residencial-1"
                />
              </Field>
              <Field label={form.content_type === "empreendimento" ? "Chamada principal" : "Resumo curto"}>
                <textarea value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)} rows={2} className={inputCls} />
              </Field>
              <Field label={form.content_type === "empreendimento" ? "Visão geral" : "Conteúdo (HTML)"}>
                {preview ? (
                  <FullPostPreview form={form} />
                ) : (
                  <HtmlEditor value={form.html_content} onChange={(v) => set("html_content", v)} documentKey={id} />
                )}
              </Field>
            </div>


            <div className="space-y-4">
              <Field label="Tipo de conteúdo">
                <select value={form.content_type} onChange={(e) => set("content_type", e.target.value as any)} className={inputCls}>
                  <option value="condominio">Condomínio</option>
                  <option value="bairro">Bairro</option>
                  <option value="cidade">Cidade</option>
                  <option value="guia">Guia local</option>
                  <option value="blog">Blog</option>
                  <option value="institucional">Institucional</option>
                  <option value="empreendimento">Empreendimento</option>
                  <option value="parceiro">Parceiro</option>
                  <option value="hub">Hub / Guia regional</option>
                </select>
              </Field>
              <Field label="Status">
                <select value={form.status} onChange={(e) => set("status", e.target.value as any)} className={inputCls}>
                  <option value="draft">Rascunho</option>
                  <option value="published">Publicado</option>
                  <option value="archived">Arquivado</option>
                </select>
              </Field>
              <Field label="Destaque">
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={form.is_featured} onChange={(e) => set("is_featured", e.target.checked)} />
                  Marcar como destaque
                </label>
              </Field>
              <Field label="Ordem de exibição">
                <input type="number" value={form.display_order} onChange={(e) => set("display_order", Number(e.target.value))} className={inputCls} />
              </Field>
              {form.content_type === "empreendimento" && (
                <div className="border border-ink/10 bg-ink/[0.02] p-4">
                  <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
                    Estes dados alimentam automaticamente a apresentação e a ficha técnica da página no modelo premium.
                  </p>
                  <Field label="Status do empreendimento">
                    <input value={form.hero_eyebrow} onChange={(e) => set("hero_eyebrow", e.target.value)} className={inputCls} placeholder="Ex.: Lançamento, Em construção, Unidades prontas" />
                  </Field>
                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                    <Field label="Cidade"><input value={form.cidade} onChange={(e) => set("cidade", e.target.value)} className={inputCls} placeholder="Ex.: Barueri" /></Field>
                    <Field label="Região"><input value={form.regiao} onChange={(e) => set("regiao", e.target.value)} className={inputCls} placeholder="Ex.: Alphaville" /></Field>
                    <Field label="Bairro"><input value={form.bairro} onChange={(e) => set("bairro", e.target.value)} className={inputCls} placeholder="Ex.: Alphaville Empresarial" /></Field>
                  </div>
                  <p className="mt-3 text-[11px] text-muted-foreground">Metragens, vagas, entrega, tipologias e análise ficam na aba Ficha e projeto.</p>
                </div>
              )}
              {form.content_type === "hub" && (
                <>
                  <Field label="Eyebrow do hero (ex.: Guia Regional)">
                    <input value={form.hero_eyebrow} onChange={(e) => set("hero_eyebrow", e.target.value)} className={inputCls} />
                  </Field>
                  <HubCardsEditor
                    cards={form.cards as HubCardDraft[]}
                    onChange={(next: HubCardDraft[]) => set("cards", next as any)}
                  />


                </>
              )}
              <Field label="Imagem principal">
                <ImageUpload
                  value={form.featured_image}
                  onUploaded={(url) => set("featured_image", url)}
                  folder="featured"
                />
              </Field>
              <Field label="Galeria de imagens">
                <ImageGalleryUpload
                  value={form.gallery_images}
                  onChange={(urls) => set("gallery_images", urls)}
                />
              </Field>
              {<Field label={form.content_type === "empreendimento" ? "Destaques do empreendimento (vírgula ou Enter)" : "Tags (vírgula ou Enter)"}>
                <TagsInput
                  value={form.tags}
                  onChange={(v) => set("tags", v)}
                  placeholder="Ex.: Santana de Parnaíba, Gastronomia"
                />
              </Field>}
              {form.content_type !== "empreendimento" && <Field label="Bairro relacionado">
                <RelatedSelect
                  value={form.related_neighborhood}
                  onChange={(v) => set("related_neighborhood", v)}
                  options={bairroOpts}
                  loading={bairrosQ.isLoading}
                  placeholder={bairroOpts.length ? "Selecionar bairro…" : "Nenhuma página de bairro cadastrada"}
                />
              </Field>}
              {form.content_type !== "empreendimento" && <Field label="Condomínio relacionado">
                <RelatedSelect
                  value={form.related_condominium}
                  onChange={(v) => set("related_condominium", v)}
                  options={condoOpts}
                  loading={condosQ.isLoading}
                  placeholder={condoOpts.length ? "Selecionar condomínio…" : "Nenhum condomínio cadastrado"}
                />
              </Field>}
            </div>
          </div>
        )}

        {tab === "imoveis" && (
          <div className="space-y-8 max-w-4xl">
            <section className="space-y-4">
              <h3 className="text-sm font-medium text-ink">Bloco de imóveis do condomínio</h3>
              <p className="text-xs text-muted-foreground">
                Exibe na página do condomínio os imóveis à venda e para alugar, com CTA para a busca filtrada.
              </p>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.properties_block_enabled}
                  onChange={(e) => set("properties_block_enabled", e.target.checked)}
                  className="h-4 w-4"
                />
                Exibir o bloco de imóveis nesta página
              </label>
              <Field label="Título do bloco (opcional)">
                <input
                  value={form.properties_block_title}
                  onChange={(e) => set("properties_block_title", e.target.value)}
                  className={inputCls}
                  placeholder={`Imóveis no ${form.title || "condomínio"}`}
                />
              </Field>
              <Field label="Condomínio relacionado (fonte dos imóveis)">
                <RelatedSelect
                  value={form.related_condominium}
                  onChange={(v) => set("related_condominium", v)}
                  options={condoOpts}
                  loading={condosQ.isLoading}
                  placeholder={condoOpts.length ? "Selecionar condomínio…" : "Nenhum condomínio cadastrado"}
                />
              </Field>
            </section>

            <CondoPropertiesPicker
              condominiumId={form.related_condominium || null}
              condoTerms={form.properties_condo_terms}
              onChangeTerms={(t) => set("properties_condo_terms", t)}
              includedIds={form.properties_included_ids}
              excludedIds={form.properties_excluded_ids}
              onChangeIncluded={(ids) => set("properties_included_ids", ids)}
              onChangeExcluded={(ids) => set("properties_excluded_ids", ids)}
            />
          </div>
        )}



        {tab === "post" && (
          form.content_type === "empreendimento" ? <DevelopmentProjectFields form={form} setForm={setForm} /> : <div className="space-y-8 max-w-4xl">
            <section className="space-y-4">
              <h3 className="text-sm font-medium text-ink">Bloco "Como a S.A. Imóveis pode ajudar"</h3>
              <p className="text-xs text-muted-foreground">Aparece próximo ao final do post. Se ficar em branco, usa a versão padrão.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Título">
                  <input value={form.help_title} onChange={(e) => set("help_title", e.target.value)} className={inputCls} placeholder="Como a S.A. Imóveis pode ajudar" />
                </Field>
                <Field label="Texto do botão">
                  <input value={form.help_button_label} onChange={(e) => set("help_button_label", e.target.value)} className={inputCls} placeholder="Ver imóveis disponíveis" />
                </Field>
                <Field label="Texto">
                  <textarea value={form.help_text} onChange={(e) => set("help_text", e.target.value)} rows={3} className={inputCls} />
                </Field>
                <Field label="Link do botão">
                  <input value={form.help_button_url} onChange={(e) => set("help_button_url", e.target.value)} className={`${inputCls} font-mono`} placeholder="/imoveis" />
                </Field>
              </div>
            </section>

            <section className="space-y-4 border-t border-ink/10 pt-6">
              <h3 className="text-sm font-medium text-ink">CTA contextual (final do post)</h3>
              <p className="text-xs text-muted-foreground">Ex.: "Ver imóveis próximos às escolas", "Ver oportunidades de investimento". Vazio = CTA padrão.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="cta_title"><input value={form.cta_title} onChange={(e) => set("cta_title", e.target.value)} className={inputCls} /></Field>
                <Field label="cta_button_label"><input value={form.cta_button_label} onChange={(e) => set("cta_button_label", e.target.value)} className={inputCls} /></Field>
                <Field label="cta_text"><textarea value={form.cta_text} onChange={(e) => set("cta_text", e.target.value)} rows={3} className={inputCls} /></Field>
                <Field label="cta_button_url"><input value={form.cta_button_url} onChange={(e) => set("cta_button_url", e.target.value)} className={`${inputCls} font-mono`} placeholder="/imoveis?..." /></Field>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Link de imóveis do tema">
                  <input value={form.imoveis_url} onChange={(e) => set("imoveis_url", e.target.value)} className={`${inputCls} font-mono`} placeholder="/imoveis-alphaville/... ou /imoveis?condo=residencial-1" />
                </Field>
                <Field label="Texto do botão de imóveis">
                  <input value={form.imoveis_label} onChange={(e) => set("imoveis_label", e.target.value)} className={inputCls} placeholder="Ver casas no Residencial 1" />
                </Field>
              </div>
              <p className="text-xs text-muted-foreground">O botão "Ver imóveis" do CTA (e o do bloco de ajuda) passa a levar para este link filtrado, em vez da lista inteira. Vazio: guia de bairro usa os bairros do guia; post usa a lista geral.</p>
              <CtaSelector
                contentType={form.content_type}
                ctaId={form.cta_id}
                hidden={form.cta_hidden}
                onChange={(patch) =>
                  setForm((f) => ({
                    ...f,
                    ...(patch.ctaId !== undefined ? { cta_id: patch.ctaId } : {}),
                    ...(patch.hidden !== undefined ? { cta_hidden: patch.hidden } : {}),
                  }))
                }
              />
            </section>

            <section className="space-y-4 border-t border-ink/10 pt-6">
              <h3 className="text-sm font-medium text-ink">Vídeo do YouTube</h3>
              <p className="text-xs text-muted-foreground">Cole o link do vídeo publicado. O player aparece no topo da página e o Google recebe os dados do vídeo. Use em uma página só por vídeo; nas outras, mostre um card com link para ela.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Link do YouTube"><input value={form.video.url} onChange={(e) => set("video", { ...form.video, url: e.target.value })} className={`${inputCls} font-mono`} placeholder="https://youtu.be/..." /></Field>
                <Field label="Título do vídeo"><input value={form.video.title} onChange={(e) => set("video", { ...form.video, title: e.target.value })} className={inputCls} placeholder="Igual ao do YouTube" /></Field>
                <Field label="Data de publicação"><input type="date" value={form.video.upload_date} onChange={(e) => set("video", { ...form.video, upload_date: e.target.value })} className={inputCls} /></Field>
                <Field label="Duração"><input value={form.video.duration} onChange={(e) => set("video", { ...form.video, duration: e.target.value })} className={inputCls} placeholder="1:52" /></Field>
                <Field label="Resumo (aparece embaixo do vídeo)"><textarea value={form.video.description} onChange={(e) => set("video", { ...form.video, description: e.target.value })} rows={3} className={inputCls} /></Field>
                <Field label="Capítulos (um por linha)"><textarea value={form.video.chapters} onChange={(e) => set("video", { ...form.video, chapters: e.target.value })} rows={5} className={`${inputCls} font-mono`} placeholder={"0:00 Abertura\n0:11 Residencial 1"} /></Field>
              </div>
            </section>

            <section className="space-y-4 border-t border-ink/10 pt-6">
              <h3 className="text-sm font-medium text-ink">Perguntas frequentes</h3>
              <div className="space-y-3">
                {form.faq.map((item, i) => (
                  <div key={i} className="border border-ink/10 p-3 space-y-2 bg-ink/[0.02]">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-widest text-muted-foreground">#{i + 1}</span>
                      <button type="button" onClick={() => set("faq", form.faq.filter((_, j) => j !== i))} className="text-[10px] uppercase tracking-widest text-red-600 hover:underline">excluir</button>
                    </div>
                    <input placeholder="Pergunta" value={item.question} onChange={(e) => { const n = [...form.faq]; n[i] = { ...item, question: e.target.value }; set("faq", n); }} className={inputCls} />
                    <textarea placeholder="Resposta" rows={2} value={item.answer} onChange={(e) => { const n = [...form.faq]; n[i] = { ...item, answer: e.target.value }; set("faq", n); }} className={inputCls} />
                  </div>
                ))}
                <button type="button" onClick={() => set("faq", [...form.faq, { question: "", answer: "" }])} className="text-[10px] uppercase tracking-widest border border-ink/20 px-3 py-1 hover:bg-ink/5">+ Pergunta</button>
              </div>
            </section>

            <section className="space-y-4 border-t border-ink/10 pt-6">
              <h3 className="text-sm font-medium text-ink">Classificações internas</h3>
              <p className="text-xs text-muted-foreground">Não aparecem no post. Usadas para organização e futura personalização.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="Cidade"><input value={form.cidade} onChange={(e) => set("cidade", e.target.value)} className={inputCls} /></Field>
                <Field label="Região"><input value={form.regiao} onChange={(e) => set("regiao", e.target.value)} className={inputCls} /></Field>
                <Field label="Bairro"><input value={form.bairro} onChange={(e) => set("bairro", e.target.value)} className={inputCls} /></Field>
                <Field label="Condomínio"><input value={form.condominio} onChange={(e) => set("condominio", e.target.value)} className={inputCls} /></Field>
                <Field label="Categoria editorial"><input value={form.categoria_editorial} onChange={(e) => set("categoria_editorial", e.target.value)} className={inputCls} placeholder="coworking, escolas, condomínios…" /></Field>
                <Field label="Perfil do público"><input value={form.perfil_publico} onChange={(e) => set("perfil_publico", e.target.value)} className={inputCls} placeholder="família, executivo, investidor…" /></Field>
                <Field label="Intenção imobiliária"><input value={form.intencao_imobiliaria} onChange={(e) => set("intencao_imobiliaria", e.target.value)} className={inputCls} placeholder="morar, investir, comercial…" /></Field>
                <Field label="Tempo de leitura (min)"><input type="number" min={0} value={form.reading_minutes ?? ""} onChange={(e) => set("reading_minutes", e.target.value ? Number(e.target.value) : null)} className={inputCls} /></Field>
                <Field label="Tipos de imóvel relacionados (vírgula ou Enter)">
                  <TagsInput value={form.tipos_imovel_relacionados} onChange={(v) => set("tipos_imovel_relacionados", v)} placeholder="casa, apartamento, terreno" />
                </Field>
                <Field label="Tags contextuais (vírgula ou Enter)">
                  <TagsInput value={form.tags_contextuais} onChange={(v) => set("tags_contextuais", v)} />
                </Field>
              </div>
            </section>

            <section className="space-y-4 border-t border-ink/10 pt-6">
              <h3 className="text-sm font-medium text-ink">Radar (armazenado, sem ação automática)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="conversion_context">
                  <select value={form.conversion_context} onChange={(e) => set("conversion_context", e.target.value)} className={inputCls}>
                    <option value="">—</option>
                    <option value="morar_perto_trabalho">morar_perto_trabalho</option>
                    <option value="morar_perto_escola">morar_perto_escola</option>
                    <option value="buscar_condominio">buscar_condominio</option>
                    <option value="buscar_bairro">buscar_bairro</option>
                    <option value="mudar_para_alphaville">mudar_para_alphaville</option>
                    <option value="buscar_imovel_comercial">buscar_imovel_comercial</option>
                    <option value="investir_em_imovel">investir_em_imovel</option>
                    <option value="investir_em_terreno">investir_em_terreno</option>
                    <option value="comparar_regioes">comparar_regioes</option>
                  </select>
                </Field>
                <Field label="Personalização futura">
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={form.personalization_enabled} onChange={(e) => set("personalization_enabled", e.target.checked)} />
                    Ativar espaço personalizado (desligado por padrão)
                  </label>
                </Field>
              </div>
            </section>
          </div>
        )}


        {tab === "seo" && (
          <div className="space-y-4 max-w-4xl">
            <div className="border border-ink/15 p-4 bg-ink/[0.02] flex items-center justify-between gap-3 flex-wrap">
              <div>
                <h3 className="text-sm font-medium text-ink">Geração automática de SEO</h3>
                <p className="text-xs text-muted-foreground mt-0.5">A IA usa o título, resumo e conteúdo para sugerir meta title, description e palavras-chave.</p>
                {seoMut.error && <p className="text-xs text-red-600 mt-1">{(seoMut.error as Error).message}</p>}
              </div>
              <button
                type="button"
                onClick={() => seoMut.mutate()}
                disabled={seoMut.isPending || !form.title}
                className="bg-ink text-canvas px-4 py-2 text-xs uppercase tracking-widest font-medium hover:bg-ink/85 disabled:opacity-50 whitespace-nowrap"
              >
                {seoMut.isPending ? "Gerando…" : "✨ Gerar SEO com IA"}
              </button>
            </div>

            <SeoPanel
              values={{
                title: form.meta_title,
                description: form.meta_description,
                keywords: form.meta_keywords,
                slug: form.slug,
                path: `/${form.content_type === "blog" ? "blog" : "artigos"}/${form.slug}`,
                canonical: form.canonical_url,
                ogTitle: form.og_title,
                ogDescription: form.og_description,
                socialImage: form.social_image,
                robotsIndex: form.robots_index,
                robotsFollow: form.robots_follow,
              }}
              onChange={(patch) =>
                setForm((f) => ({
                  ...f,
                  ...(patch.title !== undefined ? { meta_title: patch.title } : {}),
                  ...(patch.description !== undefined ? { meta_description: patch.description } : {}),
                  ...(patch.keywords !== undefined ? { meta_keywords: patch.keywords } : {}),
                  ...(patch.canonical !== undefined ? { canonical_url: patch.canonical } : {}),
                  ...(patch.ogTitle !== undefined ? { og_title: patch.ogTitle } : {}),
                  ...(patch.ogDescription !== undefined ? { og_description: patch.ogDescription } : {}),
                  ...(patch.socialImage !== undefined ? { social_image: patch.socialImage } : {}),
                  ...(patch.robotsIndex !== undefined ? { robots_index: patch.robotsIndex } : {}),
                  ...(patch.robotsFollow !== undefined ? { robots_follow: patch.robotsFollow } : {}),
                }))
              }
              fallbackTitle={form.title}
              fallbackDescription={form.excerpt}
              fallbackImage={form.og_image || form.featured_image || null}
              imageSlot={
                <ImageUpload
                  value={form.social_image}
                  onUploaded={(url) => set("social_image", url)}
                  folder="og"
                />
              }
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Field label="Focus keyword">
                  <input value={form.focus_keyword} onChange={(e) => set("focus_keyword", e.target.value)} className={inputCls} />
                </Field>
                <Field label="Palavras-chave secundárias (vírgula ou Enter)">
                  <TagsInput
                    value={form.secondary_keywords}
                    onChange={(v) => set("secondary_keywords", v)}
                    placeholder="onde comer em Santana de Parnaíba"
                  />
                </Field>
                <Field label="Schema.org type">
                  <select value={form.schema_type} onChange={(e) => set("schema_type", e.target.value as any)} className={inputCls}>
                    <option>Article</option><option>BlogPosting</option><option>Place</option><option>Residence</option><option>LocalBusiness</option>
                  </select>
                </Field>
                <Field label="OG image (legado)">
                  <ImageUpload
                    value={form.og_image}
                    onUploaded={(url) => set("og_image", url)}
                    folder="og"
                  />
                </Field>
              </div>
            </SeoPanel>
          </div>
        )}
      </div>
    </SiteLayout>
  );
}

const inputCls = "w-full border border-ink/15 px-3 py-2 text-sm bg-transparent focus:outline-none focus:border-ink";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1.5">{label}</span>
      {children}
    </label>
  );
}

function DevelopmentProjectFields({ form, setForm }: { form: FormState; setForm: React.Dispatch<React.SetStateAction<FormState>> }) {
  const d = form.development_details;
  const setDetail = (key: keyof DevelopmentDetails, value: string) => setForm((current) => ({ ...current, development_details: { ...current.development_details, [key]: value } }));
  const fields: Array<[keyof DevelopmentDetails, string, string]> = [
    ["construction", "Construção", "Ex.: MPD Engenharia"], ["realization", "Realização", "Ex.: Incorporadora e parceiros"],
    ["address", "Endereço", "Ex.: Avenida Sagitário, 215"], ["delivery", "Entrega", "Ex.: Outubro de 2028"],
    ["land_area", "Área do terreno", "Ex.: 5.184,62 m²"], ["units", "Total de unidades", "Ex.: 115"],
    ["architecture", "Arquitetura", "Ex.: MCAA"], ["decoration", "Decoração", "Ex.: Carlos Rossi"],
    ["landscaping", "Paisagismo", "Ex.: Beth Miyazaki"], ["sizes", "Metragens", "Ex.: 90 m² e 123 m²"],
    ["parking", "Vagas", "Ex.: 2 vagas"],
  ];
  const updateTypology = (index: number, patch: Partial<DevelopmentDetails["typologies"][number]>) => setForm((current) => ({ ...current, development_details: { ...current.development_details, typologies: current.development_details.typologies.map((item, i) => i === index ? { ...item, ...patch } : item) } }));
  return <div className="max-w-5xl space-y-10">
    <section className="space-y-4"><div><h3 className="text-base font-medium text-ink">Ficha técnica</h3><p className="mt-1 text-xs text-muted-foreground">Campos vazios não aparecem na página pública.</p></div><div className="grid gap-4 md:grid-cols-2">{fields.map(([key, label, placeholder]) => <Field key={key} label={label}><input value={String(d[key] ?? "")} onChange={(e) => setDetail(key, e.target.value)} className={inputCls} placeholder={placeholder} /></Field>)}</div></section>
    <section className="space-y-4 border-t border-ink/10 pt-8"><div className="flex items-center justify-between gap-4"><div><h3 className="text-base font-medium text-ink">Tipologias do projeto</h3><p className="mt-1 text-xs text-muted-foreground">Cadastre plantas, metragens e configurações separadamente.</p></div><button type="button" onClick={() => setForm((current) => ({ ...current, development_details: { ...current.development_details, typologies: [...current.development_details.typologies, { title: "", description: "", detail: "" }] } }))} className="border border-ink/20 px-4 py-2 text-[10px] uppercase tracking-widest">+ Tipologia</button></div><div className="grid gap-4 md:grid-cols-2">{d.typologies.map((item, index) => <div key={index} className="space-y-3 border border-ink/10 bg-ink/[0.02] p-4"><div className="flex justify-between"><span className="text-[10px] uppercase tracking-widest text-muted-foreground">Tipologia {index + 1}</span><button type="button" onClick={() => setForm((current) => ({ ...current, development_details: { ...current.development_details, typologies: current.development_details.typologies.filter((_, i) => i !== index) } }))} className="text-[10px] uppercase text-red-600">Excluir</button></div><Field label="Nome"><input value={item.title} onChange={(e) => updateTypology(index, { title: e.target.value })} className={inputCls} placeholder="Ex.: Apartamento de 123 m²" /></Field><Field label="Descrição"><textarea value={item.description} onChange={(e) => updateTypology(index, { description: e.target.value })} rows={3} className={inputCls} /></Field><Field label="Detalhes"><input value={item.detail} onChange={(e) => updateTypology(index, { detail: e.target.value })} className={inputCls} placeholder="Ex.: 3 suítes e 2 vagas" /></Field></div>)}</div></section>
    <section className="space-y-4 border-t border-ink/10 pt-8"><h3 className="text-base font-medium text-ink">Contexto comercial e localização</h3><div className="grid gap-5 md:grid-cols-2"><div className="space-y-3"><Field label="Título do momento"><input value={d.moment_title} onChange={(e) => setDetail("moment_title", e.target.value)} className={inputCls} /></Field><Field label="Momento do empreendimento"><textarea value={d.moment_text} onChange={(e) => setDetail("moment_text", e.target.value)} rows={6} className={inputCls} /></Field></div><div className="space-y-3"><Field label="Título da localização"><input value={d.location_title} onChange={(e) => setDetail("location_title", e.target.value)} className={inputCls} /></Field><Field label="Texto sobre a localização"><textarea value={d.location_text} onChange={(e) => setDetail("location_text", e.target.value)} rows={6} className={inputCls} /></Field></div><div className="space-y-3 md:col-span-2"><Field label="Título da análise"><input value={d.analysis_title} onChange={(e) => setDetail("analysis_title", e.target.value)} className={inputCls} /></Field><Field label="Análise da S.A. Imóveis"><textarea value={d.analysis_text} onChange={(e) => setDetail("analysis_text", e.target.value)} rows={6} className={inputCls} /></Field></div></div></section>
    <section className="space-y-4 border-t border-ink/10 pt-8"><h3 className="text-base font-medium text-ink">Contato e perguntas frequentes</h3><div className="grid gap-4 md:grid-cols-2"><Field label="Título do contato"><input value={form.cta_title} onChange={(e) => setForm((current) => ({ ...current, cta_title: e.target.value }))} className={inputCls} /></Field><Field label="Texto do contato"><textarea value={form.cta_text} onChange={(e) => setForm((current) => ({ ...current, cta_text: e.target.value }))} rows={3} className={inputCls} /></Field></div><div className="space-y-3">{form.faq.map((item, index) => <div key={index} className="space-y-2 border border-ink/10 p-4"><button type="button" onClick={() => setForm((current) => ({ ...current, faq: current.faq.filter((_, i) => i !== index) }))} className="float-right text-[10px] uppercase text-red-600">Excluir</button><input value={item.question} onChange={(e) => setForm((current) => ({ ...current, faq: current.faq.map((entry, i) => i === index ? { ...entry, question: e.target.value } : entry) }))} className={inputCls} placeholder="Pergunta" /><textarea value={item.answer} onChange={(e) => setForm((current) => ({ ...current, faq: current.faq.map((entry, i) => i === index ? { ...entry, answer: e.target.value } : entry) }))} rows={3} className={inputCls} placeholder="Resposta" /></div>)}<button type="button" onClick={() => setForm((current) => ({ ...current, faq: [...current.faq, { question: "", answer: "" }] }))} className="border border-ink/20 px-4 py-2 text-[10px] uppercase tracking-widest">+ Pergunta</button></div></section>
  </div>;
}

function AutoSaveIndicator({
  state,
  enabled,
  status,
}: {
  state: import("@/components/editor/use-autosave").SaveState;
  enabled: boolean;
  status: string;
}) {
  if (!enabled) {
    return (
      <span className="text-[11px] uppercase tracking-widest text-muted-foreground">
        {status === "published" ? "Auto-save pausado (publicado)" : "Auto-save desativado"}
      </span>
    );
  }
  if (state.kind === "saving") return <span className="text-[11px] uppercase tracking-widest text-amber-700">Salvando…</span>;
  if (state.kind === "dirty") return <span className="text-[11px] uppercase tracking-widest text-muted-foreground">Alterações pendentes…</span>;
  if (state.kind === "saved") {
    const t = new Date(state.at).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    return <span className="text-[11px] uppercase tracking-widest text-emerald-700">✓ Salvo às {t}</span>;
  }
  if (state.kind === "error") return <span className="text-[11px] uppercase tracking-widest text-red-600" title={state.message}>Erro ao salvar</span>;
  return <span className="text-[11px] uppercase tracking-widest text-muted-foreground">Pronto</span>;
}

function FullPostPreview({ form }: { form: FormState }) {
  const isBlog = form.content_type === "blog";
  if (!isBlog) {
    return (
      <div className="border border-ink/15 p-6 min-h-[420px] bg-canvas">
        <EditorialContent html={form.html_content} />
      </div>
    );
  }
  const cover = resolveImage(form.featured_image);
  const category = form.categoria_editorial || form.tags?.[0] || "Editorial";
  const text = form.html_content.replace(/<[^>]+>/g, " ").trim();
  const words = text.split(/\s+/).filter(Boolean).length;
  const readMin = form.reading_minutes ?? (words ? Math.max(1, Math.round(words / 220)) : null);
  const faqItems = (form.faq ?? []).filter((f) => f.question && f.answer);

  return (
    <div className="border border-ink/15 bg-canvas overflow-hidden">
      <div className="bg-[10px] uppercase tracking-widest text-amber-700 px-4 py-2 border-b border-ink/10 text-[10px]">
        Pré-visualização — não publicada
      </div>
      <header className="relative isolate bg-navy-deep text-canvas">
        {cover ? <img width={800} height={600} loading="lazy" decoding="async" src={cover} alt={form.title} className="absolute inset-0 h-full w-full object-cover opacity-60" /> : null}
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,28,0.35)_0%,rgba(8,14,28,0.75)_60%,rgba(8,14,28,0.95)_100%)]" />
        <div className="relative max-w-3xl mx-auto px-6 pt-16 pb-14">
          <span className="inline-flex items-center rounded-full bg-navy/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold ring-1 ring-gold/30 backdrop-blur">
            {category}
          </span>
          <h1 className="mt-5 font-serif text-3xl md:text-5xl font-medium leading-[1.05] text-balance">
            {form.title || "Sem título"}
          </h1>
          {form.excerpt && (
            <p className="mt-5 text-base md:text-lg text-canvas/80 leading-relaxed max-w-[62ch]">{form.excerpt}</p>
          )}
          {readMin && (
            <p className="mt-6 text-[11px] uppercase tracking-[0.22em] text-canvas/60">{readMin} min de leitura</p>
          )}
        </div>
      </header>
      <article className="bg-canvas px-6 py-12">
        <div className="max-w-2xl mx-auto">
          <EditorialContent html={form.html_content} />
          <PostHelpBlock
            title={form.help_title}
            text={form.help_text}
            buttonLabel={form.help_button_label}
            buttonUrl={form.help_button_url}
          />
          {faqItems.length > 0 && (
            <section className="mt-12">
              <h2 className="font-serif text-2xl md:text-3xl text-ink mb-6">Perguntas frequentes</h2>
              <div className="divide-y divide-ink/10 border-y border-ink/10">
                {faqItems.map((f, i) => (
                  <details key={i} className="group py-4">
                    <summary className="cursor-pointer list-none flex items-start justify-between gap-4 text-ink font-medium">
                      <span>{f.question}</span>
                      <span aria-hidden className="text-ink/40 group-open:rotate-45 transition-transform">+</span>
                    </summary>
                    <div className="mt-3 text-ink/75 leading-relaxed whitespace-pre-line">{f.answer}</div>
                  </details>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
      {!form.personalization_enabled && (
        <PostCtaBlock
          title={form.cta_title}
          text={form.cta_text}
          buttonLabel={form.cta_button_label}
          buttonUrl={form.cta_button_url}
        />
      )}
    </div>
  );
}

