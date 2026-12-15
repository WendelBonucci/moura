export const careerRoles = [
    { id: "auxiliar-administrativo", title: "Auxiliar Administrativo", area: "Administrativo", description: "Apoio à organização de documentos, cadastros e rotinas administrativas." },
    { id: "auxiliar-contabil", title: "Auxiliar Contábil", area: "Contabilidade", description: "Apoio à conferência de documentos, lançamentos e rotinas contábeis." },
    { id: "cobranca", title: "Cobrança", area: "Financeiro", description: "Apoio ao acompanhamento de pagamentos, negociação e atendimento aos clientes." },
    { id: "recepcionista", title: "Recepcionista", area: "Atendimento", description: "Recepção de visitantes, atendimento telefônico e encaminhamento de solicitações." },
] as const;

export type CareerRole = typeof careerRoles[number];
export const maxResumeBytes = 5 * 1024 * 1024;
export const careerNotice = "Área demonstrativa: as funções apresentadas são exemplos para avaliação da empresa. A existência de vagas abertas e as condições de contratação ainda precisam ser confirmadas. O formulário não envia nem armazena candidaturas ou currículos.";
export const careerSummary = "A página Trabalhe Conosco fica no rodapé, na rota /trabalhe-conosco. Funções apresentadas: " + careerRoles.map(({ title }) => title).join(", ") + ". " + careerNotice + " O formulário permite testar a seleção de currículo em PDF de até 5 MB. Não solicite currículos, documentos ou dados pessoais pelo chat; não informe salários, requisitos, prazos de seleção ou contratação que não foram confirmados.";
