-- Link "Ver imóveis" filtrado pelo tema de cada post/guia (CTA e bloco de ajuda).
-- Aplicado direto no banco em 2026-12-05 (não é migração do drizzle).
alter table public.editorial_pages add column if not exists imoveis_url text;
alter table public.editorial_pages add column if not exists imoveis_label text;
