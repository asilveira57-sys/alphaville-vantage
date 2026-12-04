import { useInstallPrompt } from "@/components/pwa-prompts";
import { useState, type ComponentType } from "react";
import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle, Search, Menu, X, ChevronDown, MapPin, Home } from "lucide-react";
import { LOGO_URL } from "@/lib/brand";
import { SITE_NAV, type NavItem, type NavLink } from "@/lib/site-nav";

// Os tipos de rota do TanStack são literais; o menu vem de dados, então o Link recebe a rota como string.
const AnyLink = Link as unknown as ComponentType<Record<string, unknown>>;

function NavA({ link, className, onClick }: { link: NavLink; className?: string; onClick?: () => void }) {
  const L = AnyLink;
  return <L to={link.to} params={link.params} className={className} onClick={onClick}>{link.label}</L>;
}

function DesktopItem({ item, alignRight }: { item: NavItem; alignRight: boolean }) {
  const L = AnyLink;
  if (!item.columns) {
    return (
      <L
        to={item.to}
        className={item.highlight
          ? "inline-flex items-center gap-1.5 border border-[#F2DA00]/60 text-[#F2DA00] px-2.5 py-1.5 hover:bg-[#F2DA00] hover:text-[#0D0D0D] transition-colors"
          : "hover:text-[#F2DA00] transition-colors"}
        activeProps={{ className: "text-[#F2DA00]" }}
      >
        {item.highlight && <MapPin className="h-3.5 w-3.5" />}
        {item.label}
      </L>
    );
  }
  const wide = item.columns.length >= 3;
  return (
    <div className="relative group">
      <L to={item.to} className="inline-flex items-center gap-1 hover:text-[#F2DA00] transition-colors py-6" activeProps={{ className: "text-[#F2DA00]" }} aria-haspopup="true">
        {item.label}
        <ChevronDown className="h-3 w-3 opacity-60 transition-transform group-hover:rotate-180" />
      </L>
      <div className={`invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition absolute top-full pt-3 z-50 ${alignRight ? "right-0" : "left-0"}`}>
        <div
          className={`bg-[#0D0D0D] border border-white/10 shadow-xl p-6 grid gap-6 normal-case tracking-normal text-[13px] ${wide ? "w-[880px]" : item.columns.length === 2 ? "w-[520px]" : "w-[280px]"}`}
          style={{ gridTemplateColumns: `repeat(${item.columns.length}, minmax(0, 1fr))` }}
        >
          {item.columns.map((c) => (
            <div key={c.title}>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#F2DA00] mb-3">{c.title}</p>
              <ul className="space-y-2">
                {c.links.map((l) => (
                  <li key={l.to + (l.params?.slug ?? "")}>
                    <NavA link={l} className="text-white/80 hover:text-[#F2DA00]" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {item.footer && (
            <div className="border-t border-white/10 pt-4" style={{ gridColumn: "1 / -1" }}>
              <NavA link={item.footer} className="text-[11px] uppercase tracking-[0.2em] text-white hover:text-[#F2DA00]" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MobileItem({ item, close }: { item: NavItem; close: () => void }) {
  const base = "block py-3.5 text-[12px] tracking-[0.2em] uppercase font-medium hover:text-[#F2DA00]";
  if (!item.columns) {
    return <NavA link={item} onClick={close} className={`${base} ${item.highlight ? "text-[#F2DA00]" : "text-white/85"}`} />;
  }
  return (
    <details className="group">
      <summary className={`${base} text-white/85 flex items-center justify-between cursor-pointer list-none`}>
        {item.label}
        <ChevronDown className="h-4 w-4 opacity-60 transition-transform group-open:rotate-180" />
      </summary>
      <div className="pb-4 pl-3 space-y-4">
        {item.columns.map((c) => (
          <div key={c.title}>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#F2DA00] mb-2">{c.title}</p>
            <ul className="space-y-2">
              {c.links.map((l) => (
                <li key={l.to + (l.params?.slug ?? "")}>
                  <NavA link={l} onClick={close} className="text-[13px] text-white/75 hover:text-[#F2DA00]" />
                </li>
              ))}
            </ul>
          </div>
        ))}
        <NavA link={item.footer ?? { label: `Ver ${item.label.toLowerCase()} →`, to: item.to }} onClick={close} className="block text-[11px] uppercase tracking-[0.2em] text-white hover:text-[#F2DA00]" />
      </div>
    </details>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full">
      {/* Faixa fina de contato — fundo preto, acento amarelo */}
      <div className="bg-[#0D0D0D] text-white/70 text-[10px] sm:text-[11px] tracking-[0.18em] uppercase border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-between gap-3">
          <span className="hidden sm:inline">S.A Imóveis Alphaville · Há mais de 15 anos em Alphaville</span>
          <div className="flex items-center gap-4 sm:gap-5 ml-auto">
            <a href="tel:+5511947888299" className="inline-flex items-center gap-1.5 hover:text-[#F2DA00] transition-colors">
              <Phone className="h-3 w-3 shrink-0" /> (11) 94788-8299
            </a>
            <a
              href="https://wa.me/5511995515053"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#F2DA00] transition-colors"
            >
              <MessageCircle className="h-3 w-3 shrink-0" /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Barra principal — preta, sticky */}
      <div className="sticky top-0 z-50 bg-[#0D0D0D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 lg:h-20 grid grid-cols-[minmax(0,1fr)_auto] lg:flex items-center justify-between gap-4 lg:gap-6">
          <Link to="/" aria-label="S.A Imóveis Alphaville — Início" className="flex min-w-0 items-center gap-3 shrink-0">
            <img
              src={LOGO_URL}
              alt="S.A Imóveis Alphaville"
              width={100}
              height={49}
              className="h-10 lg:h-12 w-auto"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </Link>

          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-[11px] tracking-[0.18em] uppercase font-medium text-white/85"
          >
            {SITE_NAV.map((item, i) => (
              <DesktopItem key={item.to} item={item} alignRight={i >= SITE_NAV.length - 2} />
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              to="/anuncie-seu-imovel"
              className="hidden lg:inline-flex items-center gap-2 border border-[#F2DA00] text-[#F2DA00] px-3 xl:px-4 py-2.5 text-[11px] font-bold uppercase tracking-widest whitespace-nowrap hover:bg-[#F2DA00] hover:text-[#0D0D0D] transition"
              activeProps={{ className: "bg-[#F2DA00] !text-[#0D0D0D]" }}
            >
              <Home className="h-3.5 w-3.5 shrink-0" />
              <span className="xl:hidden">Anunciar</span>
              <span className="hidden xl:inline">Anunciar imóvel</span>
            </Link>
            <Link
              to="/imoveis"
              aria-label="Pesquisar imóveis"
              className="inline-flex items-center gap-2 bg-[#F2DA00] text-[#0D0D0D] px-3 lg:px-4 py-2.5 text-[11px] font-bold uppercase tracking-widest whitespace-nowrap hover:brightness-95 transition"
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline lg:hidden xl:inline">Pesquisar imóveis</span>
            </Link>
            <a
              href="https://wa.me/5511995515053"
              target="_blank"
              rel="noreferrer"
              aria-label="Falar no WhatsApp"
              className="lg:hidden inline-flex items-center justify-center border border-white/20 text-white p-2.5 hover:border-[#F2DA00] hover:text-[#F2DA00] transition"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              className="lg:hidden inline-flex items-center justify-center border border-white/20 text-white p-2.5 hover:border-[#F2DA00] hover:text-[#F2DA00] transition"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        {open && (
          <nav
            aria-label="Navegação"
            className="lg:hidden border-t border-white/10 bg-[#0D0D0D] max-h-[70svh] overflow-y-auto"
          >
            <div className="px-4 sm:px-6 py-2 divide-y divide-white/10">
              {SITE_NAV.map((item) => (
                <MobileItem key={item.to} item={item} close={() => setOpen(false)} />
              ))}
              <Link
                to="/anuncie-seu-imovel"
                onClick={() => setOpen(false)}
                className="block py-3.5 text-[12px] tracking-[0.2em] uppercase font-bold text-[#F2DA00]"
              >
                Anunciar meu imóvel
              </Link>
              <InstallAppItem />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

function InstallAppItem() {
  const { canInstall, install } = useInstallPrompt();
  if (!canInstall) return null;
  return (
    <button
      type="button"
      onClick={() => void install()}
      className="block w-full text-left py-3.5 text-[12px] tracking-[0.2em] uppercase font-medium text-[#F2DA00]"
    >
      Instalar app
    </button>
  );
}
