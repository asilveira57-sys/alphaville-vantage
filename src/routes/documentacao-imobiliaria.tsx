import { createFileRoute } from "@tanstack/react-router";
import { ServiceLanding, serviceHead } from "@/components/services/service-landing";
import { servicePage } from "@/lib/service-pages";

const PAGE = servicePage("documentacao");

export const Route = createFileRoute("/documentacao-imobiliaria")({
  head: () => serviceHead(PAGE),
  component: () => <ServiceLanding page={PAGE} />,
});
