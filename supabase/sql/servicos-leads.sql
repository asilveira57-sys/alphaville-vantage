-- Aplicado direto no banco em 04/12/2026 (fora das migrações do Drizzle). Referência apenas.
-- Páginas de serviço (/administracao-de-imoveis, /financiamento-imobiliario, /documentacao-imobiliaria):
-- os formulários gravam em real_estate_radar_leads com conversion_context servico_*; aqui o CRM ganha a origem certa.
CREATE OR REPLACE FUNCTION public.leads_from_radar()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE v_src text; v_label text; v_path text;
BEGIN
  v_path := split_part(coalesce(NEW.landing_page,''), '?', 1);
  IF NEW.conversion_context = 'captacao_venda' THEN
    v_src := 'captacao_venda'; v_label := 'Captação venda: ' || coalesce(nullif(v_path,''),'/vender-meu-imovel');
  ELSIF NEW.conversion_context = 'captacao_locacao' THEN
    v_src := 'captacao_locacao'; v_label := 'Captação locação: ' || coalesce(nullif(v_path,''),'/alugar-meu-imovel');
  ELSIF NEW.conversion_context = 'servico_administracao' THEN
    v_src := 'administracao'; v_label := 'Administração de imóvel: ' || coalesce(nullif(v_path,''),'/administracao-de-imoveis');
  ELSIF NEW.conversion_context = 'servico_financiamento' THEN
    v_src := 'financiamento'; v_label := 'Financiamento: ' || coalesce(nullif(v_path,''),'/financiamento-imobiliario');
  ELSIF NEW.conversion_context = 'servico_documentacao' THEN
    v_src := 'documentacao'; v_label := 'Documentação: ' || coalesce(nullif(v_path,''),'/documentacao-imobiliaria');
  ELSIF NEW.conversion_context LIKE 'partner\_%' THEN
    v_src := 'parceiro'; v_label := 'Parceiro: ' || substr(NEW.conversion_context, 9);
  ELSIF NEW.conversion_context LIKE 'empreendimento\_%' THEN
    v_src := 'empreendimento'; v_label := 'Empreendimento: ' || substr(NEW.conversion_context, 16);
  ELSIF v_path LIKE '/radar%' THEN
    v_src := 'radar'; v_label := 'Radar: ' || v_path;
  ELSE
    v_src := 'radar'; v_label := 'Radar';
  END IF;
  PERFORM public.upsert_lead(v_src, v_label,'real_estate_radar_leads',NEW.id,NEW.lead_name,NEW.lead_phone,NEW.lead_email,NEW.landing_page,
    COALESCE(NEW.profile_summary, NEW.interest_type), to_jsonb(NEW), NEW.created_at);
  RETURN NEW;
END $function$;
