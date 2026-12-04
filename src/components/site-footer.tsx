import { useState, type ReactNode } from "react";
import { RADAR_PAGES } from "@/lib/radar-pages";
import { interestLabel } from "@/lib/radar-config";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { LOGO_URL } from "@/lib/brand";

import { SeloMLFacil } from "@/components/SeloMLFacil";

function FooterGroup({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between text-left md:pointer-events-none md:cursor-default"
      >
        <span className="text-[10px] uppercase tracking-[0.25em] text-brand-yellow font-semibold">
          {title}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-brand-yellow transition-transform md:hidden ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`${open ? "block" : "hidden"} pt-5 md:block md:pt-0`}
      >
        <ul className="space-y-3 text-sm">{children}</ul>
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-brand-dark text-white/80">
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-10 md:gap-12 mb-16">
          <div className="md:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <img
                src={LOGO_URL}
                alt="S.A Imóveis Alphaville"
                width={115}
                height={56}
                loading="lazy"
                decoding="async"
                className="h-14 w-auto"
              />
            </Link>
            <p className="text-sm leading-relaxed text-white/60 max-w-[34ch]">
              Imobiliária especializada em Alphaville, Tamboré, Barueri e Santana de Parnaíba.
              Aluga, vende, permuta, administra e reforma.
            </p>
          </div>

          <FooterGroup title="Institucional" defaultOpen>
            <li><Link to="/quem-somos" className="hover:text-brand-yellow">Quem somos</Link></li>
            <li><Link to="/historia" className="hover:text-brand-yellow">Nossa história</Link></li>
            <li><Link to="/como-trabalhamos" className="hover:text-brand-yellow">Como trabalhamos</Link></li>
            <li><Link to="/servicos" className="hover:text-brand-yellow">Serviços</Link></li>
            <li><Link to="/administracao-de-imoveis" className="hover:text-brand-yellow">Administração de imóveis</Link></li>
            <li><Link to="/anuncie-seu-imovel" className="hover:text-brand-yellow">Anuncie seu imóvel</Link></li>
            <li><Link to="/simulador-de-financiamento" className="hover:text-brand-yellow">Simulador de financiamento</Link></li>
            <li><Link to="/areas-de-atuacao" className="hover:text-brand-yellow">Áreas de atuação</Link></li>
            <li><Link to="/transparencia" className="hover:text-brand-yellow">Transparência</Link></li>
            <li><Link to="/perguntas-frequentes" className="hover:text-brand-yellow">FAQ</Link></li>
            <li><Link to="/contato" className="hover:text-brand-yellow">Contato</Link></li>
          </FooterGroup>

          <FooterGroup title="Legal">
            <li><Link to="/politica-de-privacidade" className="hover:text-brand-yellow">Política de Privacidade</Link></li>
            <li><Link to="/politica-de-cookies" className="hover:text-brand-yellow">Política de Cookies</Link></li>
            <li><Link to="/lgpd" className="hover:text-brand-yellow">LGPD</Link></li>
            <li><Link to="/termos-de-uso" className="hover:text-brand-yellow">Termos de Uso</Link></li>
            <li><Link to="/aviso-legal" className="hover:text-brand-yellow">Aviso Legal</Link></li>
            <li><Link to="/politica-de-atendimento" className="hover:text-brand-yellow">Política de Atendimento</Link></li>
            <li><Link to="/mapa-do-site" className="hover:text-brand-yellow">Mapa do site</Link></li>
          </FooterGroup>

          <FooterGroup title="Guias da região">
            <li><Link to="/guia-alphaville" className="hover:text-brand-yellow">Alphaville</Link></li>
            <li><Link to="/guia-tambore" className="hover:text-brand-yellow">Tamboré</Link></li>
            <li><Link to="/guia-barueri" className="hover:text-brand-yellow">Barueri</Link></li>
            <li><Link to="/guia-santana-de-parnaiba" className="hover:text-brand-yellow">Santana de Parnaíba</Link></li>
            <li><Link to="/guia-de-ruas" className="hover:text-brand-yellow">Guia de ruas e avenidas</Link></li>
          </FooterGroup>

          <FooterGroup title="Radar S.A.">
            <li><Link to="/radar" className="hover:text-brand-yellow">Ativar meu Radar</Link></li>
            {RADAR_PAGES.map((p) => (
              <li key={p.slug}><Link to="/radar/$objetivo" params={{ objetivo: p.slug }} className="hover:text-brand-yellow">{interestLabel(p.interest)}</Link></li>
            ))}
          </FooterGroup>

          <FooterGroup title="Fale conosco" defaultOpen>
            <li>
              <a href="tel:+5511947888299" className="inline-flex items-center gap-2 hover:text-brand-yellow">
                <Phone className="h-3.5 w-3.5" /> (11) 94788-8299
              </a>
            </li>
            <li>
              <a href="https://wa.me/5511995515053" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-brand-yellow">
                <MessageCircle className="h-3.5 w-3.5" /> (11) 99551-5053
              </a>
            </li>
            <li>
              <a href="mailto:contato@saimoveisalpha.com.br" className="inline-flex items-center gap-2 hover:text-brand-yellow">
                <Mail className="h-3.5 w-3.5 shrink-0" /> <span className="break-all">contato@saimoveisalpha.com.br</span>
              </a>
            </li>
            <li className="inline-flex items-start gap-2 text-white/60">
              <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0" />
              <address className="not-italic leading-relaxed">
                Av. Marcos Penteado de Ulhôa Rodrigues, 4053 – Loja 4<br />
                Tamboré · Santana de Parnaíba/SP<br />
                CEP 06543-001
              </address>
            </li>
          </FooterGroup>
        </div>
      </div>

      <div className="bg-brand-yellow text-brand-dark">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-center sm:text-left">
            © {new Date().getFullYear()} S.A Imóveis Alphaville · CRECI 26075-J · CNPJ 13.349.385/0001-49
          </p>
          <p className="text-[11px] uppercase tracking-[0.2em] font-medium">
            Aluga · Vende · Permuta · Administra · Reforma
          </p>
          <SeloMLFacil projeto="sa-imoveis-alphaville" origem="saimoveisalpha.com.br" />
        </div>
      </div>
    </footer>
  );
}
