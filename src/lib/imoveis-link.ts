/**
 * Link "Ver imóveis" filtrado pelo assunto da página.
 *
 * Cada post/guia pode ter editorial_pages.imoveis_url (e imoveis_label). Os CTAs
 * genéricos (/imoveis, /imoveis?city=..., /imoveis?neighborhood=...) passam a apontar
 * para esse link, para o leitor cair nos imóveis do tema do post e não na lista inteira.
 */

/** Busca de imóveis sem filtro do tema: /imoveis com ou sem query. Seleções (/imoveis-alphaville/...) e fichas não contam. */
export function isGenericImoveisUrl(url: string | null | undefined): boolean {
  const u = (url ?? "").trim();
  if (!u) return false;
  const path = u.replace(/^https?:\/\/[^/]+/i, "").split(/[?#]/)[0].replace(/\/+$/, "");
  return path === "/imoveis";
}

type AreaFilter = { neighborhoods?: string[] | null; cities?: string[] | null } | null | undefined;

/** Guia de bairro: bairros exatos (?neighborhood==A|B) e a cidade, quando é uma só. */
export function areaImoveisUrl(area: AreaFilter): string | null {
  const nb = (area?.neighborhoods ?? []).map((s) => s.trim()).filter(Boolean);
  if (!nb.length) return null;
  const params = new URLSearchParams();
  params.set("neighborhood", `=${nb.join("|")}`);
  const cities = (area?.cities ?? []).filter(Boolean);
  if (cities.length === 1) params.set("city", cities[0]);
  return `/imoveis?${params.toString()}`;
}

/** Link de imóveis da página: o escolhido no CMS ou, num guia de bairro, o do próprio bairro. */
export function pageImoveisUrl(page: Record<string, unknown> | null | undefined): string | null {
  const own = String(page?.["imoveis_url"] ?? "").trim();
  if (own) return own;
  return areaImoveisUrl(page?.["area_filter"] as AreaFilter);
}

type Button = { label: string | null | undefined; url: string | null | undefined };

/**
 * Aplica o link do tema aos botões de um CTA: troca o botão que leva à busca genérica;
 * se nenhum for genérico, o botão secundário vira "Ver imóveis" do tema.
 */
export function applyImoveisLink(
  primary: Button,
  secondary: Button | null,
  imoveisUrl: string | null | undefined,
  imoveisLabel: string | null | undefined,
): { primary: Button; secondary: Button | null } {
  const url = (imoveisUrl ?? "").trim();
  if (!url) return { primary, secondary };
  const label = (imoveisLabel ?? "").trim();
  if (isGenericImoveisUrl(primary.url)) {
    return { primary: { label: label || primary.label, url }, secondary };
  }
  if (secondary && isGenericImoveisUrl(secondary.url)) {
    return { primary, secondary: { label: label || secondary.label, url } };
  }
  return { primary, secondary: { label: label || "Ver imóveis", url } };
}
