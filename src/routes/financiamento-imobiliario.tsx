import { createFileRoute, Link } from "@tanstack/react-router";
import { Calculator } from "lucide-react";
import { ServiceLanding, serviceHead } from "@/components/services/service-landing";
import { servicePage } from "@/lib/service-pages";

const PAGE = servicePage("financiamento");

export const Route = createFileRoute("/financiamento-imobiliario")({
  head: () => serviceHead(PAGE),
  component: () => <ServiceLanding page={PAGE} extra={<SimulatorBlock />} />,
});

function SimulatorBlock() {
  return (
    <section className="px-6 py-12">
      <div className="max-w-7xl mx-auto bg-[#F2DA00] text-[#0D0D0D] p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex gap-4">
          <Calculator className="h-8 w-8 shrink-0" />
          <div>
            <h2 className="font-serif text-2xl mb-1">Simule antes de conversar</h2>
            <p className="text-[#0D0D0D]/75">Compare SAC e Price com as taxas cadastradas dos bancos e veja a entrada mínima de cada um.</p>
          </div>
        </div>
        <Link to="/simulador-de-financiamento" className="shrink-0 bg-[#0D0D0D] text-white font-semibold px-6 py-3">Abrir o simulador</Link>
      </div>
    </section>
  );
}
