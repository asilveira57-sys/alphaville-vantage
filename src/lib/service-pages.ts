// Conteúdo das páginas de serviço (/administracao-de-imoveis, /financiamento-imobiliario, /documentacao-imobiliaria).
// Os formulários reutilizam submitRadarLead com conversion_context servico_*; o trigger leads_from_radar
// mapeia para a origem do CRM (SQL: supabase/sql/servicos-leads.sql, já aplicado no banco em 04/12/2026).

export type ServiceFaq = { q: string; a: string };
export type ServiceKind = "administracao" | "financiamento" | "documentacao";

export type ServicePage = {
  kind: ServiceKind;
  path: "/administracao-de-imoveis" | "/financiamento-imobiliario" | "/documentacao-imobiliaria";
  menuLabel: string;
  interest: string;
  context: "servico_administracao" | "servico_financiamento" | "servico_documentacao";
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  highlights: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  faq: ServiceFaq[];
  whatsappText: string;
  formTitle: string;
  submitLabel: string;
};

export const SA_WHATSAPP = "5511995515053";
export const waLink = (text: string) => `https://wa.me/${SA_WHATSAPP}?text=${encodeURIComponent(text)}`;

/** Taxa de referência informada pela S.A (dez/2026). Negociável. */
export const ADMIN_FEE_LABEL = "10% do aluguel por mês";

export const SERVICE_PAGES: ServicePage[] = [
  {
    kind: "administracao",
    path: "/administracao-de-imoveis",
    menuLabel: "Administração de aluguel",
    interest: "property_management",
    context: "servico_administracao",
    title: "Administração de imóveis alugados em Alphaville | S.A Imóveis",
    description:
      "Administração de aluguel em Alphaville, Tamboré, Barueri e Santana de Parnaíba: cobrança, repasse, reajuste, vistorias e manutenção. Também para imóveis que você mesmo alugou.",
    eyebrow: "Serviços · Administração",
    h1: "Administração de imóveis alugados em Alphaville",
    lead:
      "Cuidamos do seu aluguel do começo ao fim: cobrança, repasse, reajuste, manutenção e relação com o inquilino. Vale também para imóvel que você alugou por conta própria: traga o contrato e a gente assume a gestão.",
    highlights: [
      { title: "Não precisa ter alugado com a gente", text: "Alugou direto ou por outra imobiliária? Assumimos a administração do contrato que já está em vigor." },
      { title: "Cobrança e repasse", text: "Emissão da cobrança todo mês, acompanhamento de atrasos e repasse do valor para a sua conta." },
      { title: "Reajuste, IPTU e condomínio", text: "Reajuste anual pelo índice do contrato, controle de IPTU e condomínio e prestação de contas." },
      { title: "Vistorias e manutenção", text: "Vistoria de entrada e saída e intermediação dos reparos com profissionais de confiança." },
    ],
    steps: [
      { title: "Você cadastra o imóvel", text: "Conte no formulário o tipo, onde fica, o valor do aluguel e se já está alugado." },
      { title: "Conversamos", text: "Um corretor da S.A retorna pelo WhatsApp para entender o contrato e o que você precisa." },
      { title: "Proposta e contrato", text: "Enviamos a proposta de administração e formalizamos o contrato de prestação de serviço." },
      { title: "A gente assume", text: "Avisamos o inquilino, passamos a cobrar e repassar o aluguel e você acompanha tudo pelo extrato." },
    ],
    faq: [
      { q: "Quanto custa a administração de um imóvel alugado?", a: `A referência da S.A Imóveis é ${ADMIN_FEE_LABEL}, negociável conforme o imóvel e a quantidade de imóveis. O valor exato vem na proposta, antes de qualquer contrato.` },
      { q: "Vocês administram um imóvel que eu aluguei sozinho?", a: "Sim. A administração não depende de a locação ter sido feita pela S.A. Você traz o contrato vigente e nós assumimos a gestão, avisando o inquilino." },
      { q: "O que está incluído na administração?", a: "Cobrança mensal, acompanhamento de atrasos, repasse ao proprietário, reajuste anual, controle de IPTU e condomínio, vistorias e intermediação de manutenções, com prestação de contas." },
      { q: "A administração garante o aluguel se o inquilino atrasar?", a: "A taxa de referência não inclui garantia de aluguel. Nós cobramos o inquilino e acompanhamos o atraso; a proteção contra inadimplência depende da garantia do contrato (seguro fiança, caução ou fiador)." },
      { q: "Vocês também encontram o inquilino?", a: "Sim. Se o imóvel estiver vago, podemos anunciar e fazer a locação. Nesse caso, a intermediação é combinada à parte, na proposta." },
      { q: "Em quais regiões vocês administram imóveis?", a: "Alphaville, Tamboré, Barueri e Santana de Parnaíba, com foco em casas em condomínio, apartamentos e imóveis comerciais da região." },
    ],
    whatsappText: "Olá! Quero saber sobre a administração do meu imóvel alugado.",
    formTitle: "Cadastre seu imóvel para administração",
    submitLabel: "Quero uma proposta",
  },
  {
    kind: "financiamento",
    path: "/financiamento-imobiliario",
    menuLabel: "Financiamento imobiliário",
    interest: "financing_service",
    context: "servico_financiamento",
    title: "Financiamento imobiliário em Alphaville | S.A Imóveis",
    description:
      "Assessoria de financiamento imobiliário para comprar imóvel em Alphaville, Tamboré e região: simulação, comparação de bancos e acompanhamento com correspondente bancário parceiro.",
    eyebrow: "Serviços · Financiamento",
    h1: "Financiamento imobiliário para comprar em Alphaville",
    lead:
      "Você escolhe o imóvel e a gente organiza o crédito. O financiamento é conduzido por uma empresa parceira, correspondente bancária, que compara bancos e acompanha o processo até a assinatura do contrato.",
    highlights: [
      { title: "Correspondente bancário parceiro", text: "Empresa especializada que trabalha com vários bancos e cuida da análise de crédito e da aprovação." },
      { title: "Comparação de bancos", text: "Taxa, entrada mínima, prazo e custo efetivo total lado a lado, antes de você decidir." },
      { title: "Documentação encaminhada", text: "A equipe da S.A reúne os documentos do imóvel e do vendedor e envia para a parceira." },
      { title: "Simulador no portal", text: "Comece pelo simulador SAC e Price com as taxas cadastradas dos bancos." },
    ],
    steps: [
      { title: "Simule", text: "Use o simulador do portal ou nos diga o valor do imóvel e a entrada que você tem." },
      { title: "Análise de crédito", text: "A correspondente parceira faz a pré-análise com os bancos e indica as melhores condições." },
      { title: "Avaliação e documentos", text: "O banco avalia o imóvel; a S.A envia a documentação do imóvel e do vendedor para a parceira." },
      { title: "Contrato e registro", text: "Assinatura do contrato com o banco e registro no cartório para liberar o crédito ao vendedor." },
    ],
    faq: [
      { q: "Quem faz o financiamento?", a: "O financiamento é contratado com o banco. O processo é conduzido por uma empresa parceira da S.A, correspondente bancária, que faz a análise de crédito e acompanha a aprovação. A equipe da S.A encaminha a documentação." },
      { q: "Quanto preciso de entrada?", a: "Depende do banco, da modalidade e da análise de crédito. Use o simulador do portal para ver a entrada mínima de cada banco cadastrado e confirme as condições na análise." },
      { q: "Posso usar o FGTS?", a: "O uso do FGTS depende das regras vigentes para você, o imóvel e a operação. A correspondente parceira verifica se é possível no seu caso." },
      { q: "A simulação garante a aprovação?", a: "Não. A simulação é uma estimativa. Taxa, prazo e aprovação dependem da análise de crédito do banco." },
      { q: "Preciso já ter escolhido o imóvel?", a: "Não. Você pode fazer a pré-análise antes para saber quanto consegue financiar e procurar imóveis dentro desse valor." },
    ],
    whatsappText: "Olá! Quero ajuda com financiamento imobiliário para comprar um imóvel.",
    formTitle: "Fale sobre o financiamento",
    submitLabel: "Quero ajuda com o financiamento",
  },
  {
    kind: "documentacao",
    path: "/documentacao-imobiliaria",
    menuLabel: "Documentação e escritura",
    interest: "documentation_service",
    context: "servico_documentacao",
    title: "Documentação imobiliária, escritura e registro em Alphaville | S.A Imóveis",
    description:
      "Documentação para comprar ou vender imóvel em Alphaville e região: certidões, matrícula, ITBI, escritura e registro, com despachante parceiro.",
    eyebrow: "Serviços · Documentação",
    h1: "Documentação imobiliária, escritura e registro",
    lead:
      "Comprar ou vender imóvel envolve certidões, matrícula, ITBI, escritura e registro. A S.A organiza a documentação do negócio e conta com uma empresa parceira, despachante, para a emissão e o andamento nos órgãos e cartórios.",
    highlights: [
      { title: "Certidões e matrícula", text: "Levantamento das certidões do imóvel e das partes e conferência da matrícula atualizada." },
      { title: "ITBI e escritura", text: "Orientação sobre o ITBI da prefeitura e acompanhamento da escritura no tabelionato." },
      { title: "Registro no cartório", text: "Andamento do registro da escritura ou do contrato do banco no Registro de Imóveis." },
      { title: "Despachante parceiro", text: "Empresa especializada que cuida da emissão e do protocolo dos documentos." },
    ],
    steps: [
      { title: "Conte o seu caso", text: "Compra, venda, financiamento ou regularização: diga o que precisa no formulário." },
      { title: "Lista de documentos", text: "Informamos o que reunir de cada parte e do imóvel." },
      { title: "Emissão e conferência", text: "A parceira emite e protocola; a S.A confere tudo antes de seguir." },
      { title: "Escritura e registro", text: "Acompanhamos até o imóvel estar registrado no nome do comprador." },
    ],
    faq: [
      { q: "Quem cuida da documentação?", a: "A S.A organiza a documentação do negócio e encaminha para uma empresa parceira, despachante, que emite e protocola os documentos nos órgãos e cartórios." },
      { q: "Quais certidões são necessárias para comprar um imóvel?", a: "Em geral, a matrícula atualizada do imóvel, certidões de ônus e ações, certidões dos vendedores e a certidão de débitos do condomínio e do IPTU. A lista exata depende do negócio." },
      { q: "Quem paga o ITBI e a escritura?", a: "Normalmente o comprador, salvo acordo diferente entre as partes. O ITBI é pago à prefeitura da cidade do imóvel." },
      { q: "Quanto tempo leva o registro?", a: "Depende do cartório e da documentação estar completa. Com tudo em ordem, o prazo é o do próprio Registro de Imóveis." },
    ],
    whatsappText: "Olá! Quero ajuda com a documentação de um imóvel.",
    formTitle: "Conte o que você precisa",
    submitLabel: "Quero orientação",
  },
];

export const servicePage = (kind: ServiceKind) => SERVICE_PAGES.find((p) => p.kind === kind)!;
