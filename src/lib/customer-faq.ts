export type CustomerFaq = {
    question: string;
    aliases: string[];
    intro: string;
    steps?: string[];
    details: string[];
};

export const customerFaq: CustomerFaq[] = [
    {
        "question": "Termo de Construção",
        "aliases": [
            "termo de construcao",
            "como solicitar o termo de construcao",
            "como conseguir o termo de construcao"
        ],
        "intro": "Para solicitar o Termo de Construção do seu lote, é necessário cumprir os seguintes requisitos:",
        "steps": [
            "Ter no mínimo **12 parcelas pagas**.",
            "Agendar a visita de um encarregado de manutenção para demarcar o lote.",
            "Entrar em contato com a empresa pelo telefone (85) 3467-5705, solicitando o termo."
        ],
        "details": [
            "**Prazo médio:** 30 dias após o agendamento."
        ]
    },
    {
        "question": "Termo de Minuta",
        "aliases": [
            "termo de minuta",
            "minuta",
            "como solicitar o termo de minuta"
        ],
        "intro": "Para solicitar o Termo de Minuta, é necessário:",
        "steps": [
            "Estar com o financiamento do terreno quitado.",
            "Efetuar o pagamento da taxa para confecção do termo.",
            "Entrar em contato com a Moura pelos telefones (85) 3467-5705 ou (85) 3108-5454 e solicitar o documento."
        ],
        "details": [
            "**Prazo médio de confecção:** 7 dias úteis após a solicitação.",
            "**Validade da minuta:** 30 dias."
        ]
    },
    {
        "question": "Transferência de Titularidade",
        "aliases": [
            "transferencia de titularidade",
            "transferir titularidade",
            "como transferir a titularidade"
        ],
        "intro": "Para realizar a transferência de titularidade do seu lote, é necessário:",
        "steps": [
            "Estar com o financiamento do lote em dia.",
            "Efetuar o pagamento da taxa para confecção do termo.",
            "Apresentar cópias do RG, CPF, comprovante de endereço, certidão de casamento e documentação do cônjuge.",
            "Entrar em contato com a Moura pelos telefones (85) 3467-5705 ou (85) 3108-5454."
        ],
        "details": [
            "**Prazo médio:** 7 dias úteis após a solicitação."
        ]
    },
    {
        "question": "2ª Via de Boleto",
        "aliases": [
            "2a via de boleto",
            "2 via de boleto",
            "segunda via de boleto",
            "segunda via do boleto",
            "como solicitar a segunda via do boleto"
        ],
        "intro": "Os boletos do seu carnê têm validade de **30 dias após o vencimento**.",
        "details": [
            "Para solicitar a impressão da segunda via, entre em contato com a empresa pelo telefone (85) 3467-5705 ou pelo WhatsApp (85) 3467-5705."
        ]
    },
    {
        "question": "IPTU",
        "aliases": [
            "iptu",
            "transferencia de iptu",
            "como transferir o iptu"
        ],
        "intro": "É obrigação do cliente transferir o IPTU para seu nome. Com a cópia autenticada do contrato e os documentos pessoais, solicite a alteração de proprietário na SEFIN.",
        "details": [
            "O cliente também é responsável por manter o pagamento dos impostos do terreno em dia."
        ]
    },
    {
        "question": "Reajuste de Carnê",
        "aliases": [
            "reajuste de carne",
            "reajuste do carne",
            "igpm",
            "igp m"
        ],
        "intro": "Os carnês são emitidos a cada **12 meses**, com reajuste pelo índice **IGP-M**.",
        "details": [
            "Para evitar atrasos na entrega, mantenha seu cadastro sempre atualizado. Caso o carnê não chegue em até 5 dias úteis, entre em contato com a Moura."
        ]
    },
    {
        "question": "Contrato",
        "aliases": [
            "contrato",
            "assinatura do contrato",
            "como assinar o contrato",
            "clicksign"
        ],
        "intro": "Nossos contratos são assinados digitalmente pela plataforma **ClickSign**. Você receberá o link de acesso por WhatsApp ou e-mail.",
        "details": [
            "Após a assinatura de todas as partes, será possível baixar o contrato assinado."
        ]
    }
];

export function formatCustomerFaq({ intro, steps, details }: CustomerFaq): string {
    return [intro, ...(steps?.map((step) => `- ${step}`) ?? []), ...details].join("\n\n");
}
