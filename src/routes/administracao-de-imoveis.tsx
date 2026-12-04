import { createFileRoute, Link } from "@tanstack/react-router";
import { ServiceLanding, serviceHead } from "@/components/services/service-landing";
import { ADMIN_FEE_LABEL, servicePage } from "@/lib/service-pages";

const PAGE = servicePage("administracao");

export const Route = createFileRoute("/administracao-de-imoveis")({
  head: () => serviceHead(PAGE),
  component: () => <ServiceLanding page={PAGE} extra={<FeeBlock />} />,
});

function FeeBlock() {
  return (
    <section className="px-6 py-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-1">
          <p className="text-xs tracking-[0.2em] uppercase text-ink/60 mb-3">Quanto custa</p>
          <p className="font-serif text-4xl leading-tight">{ADMIN_FEE_LABEL}</p>
          <p className="mt-3 text-sm text-ink/70">Taxa de referência, negociável conforme o imóvel e a quantidade de imóveis. O valor exato vem na proposta, antes de qualquer contrato.</p>
        </div>
        <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
          <div className="border-t border-ink/10 pt-4">
            <h3 className="font-serif text-xl mb-2">Alugou por conta própria?</h3>
            <p className="text-sm text-ink/75 leading-relaxed">Você pode alugar direto com o inquilino e trazer só a administração para a S.A. Assumimos o contrato em vigor.</p>
          </div>
          <div className="border-t border-ink/10 pt-4">
            <h3 className="font-serif text-xl mb-2">Imóvel vago?</h3>
            <p className="text-sm text-ink/75 leading-relaxed">Anunciamos, encontramos o inquilino e depois administramos. Veja também <Link to="/alugar-meu-imovel" className="underline underline-offset-4">alugar meu imóvel</Link>.</p>
          </div>
          <div className="border-t border-ink/10 pt-4">
            <h3 className="font-serif text-xl mb-2">Prestação de contas</h3>
            <p className="text-sm text-ink/75 leading-relaxed">Extrato com o que foi recebido, descontado e repassado, para você acompanhar e declarar no Imposto de Renda.</p>
          </div>
          <div className="border-t border-ink/10 pt-4">
            <h3 className="font-serif text-xl mb-2">Garantia de aluguel</h3>
            <p className="text-sm text-ink/75 leading-relaxed">A taxa de referência não inclui garantia de aluguel. A proteção contra atraso vem da garantia do contrato: seguro fiança, caução ou fiador.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
