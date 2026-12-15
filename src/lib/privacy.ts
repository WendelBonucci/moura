export const privacySections = [
    {
        "id": "abrangencia",
        "title": "Sobre esta política",
        "paragraphs": [
            "Esta política descreve as práticas de privacidade da versão demonstrativa do site Moura Urbanismo, incluindo a navegação, o catálogo, o blog, os canais de contato, a página Trabalhe Conosco e a assistente virtual MIA.",
            "A versão ainda não possui autenticação funcional, banco de dados de clientes ou envio de formulários. Não utilize o ambiente demonstrativo para fornecer dados pessoais reais. A identificação da pessoa jurídica controladora e do canal específico de privacidade deverá ser confirmada pela empresa antes da publicação oficial."
        ]
    },
    {
        "id": "dados",
        "title": "Dados tratados e finalidades",
        "paragraphs": [
            "Ao navegar, os serviços de hospedagem podem processar informações técnicas, como endereço IP, navegador, horários e registros de acesso, para disponibilizar o site, diagnosticar falhas e proteger a infraestrutura.",
            "O formulário de contato contém campos de nome, CPF opcional, e-mail, telefone, assunto e mensagem. Nesta versão, a validação ocorre no navegador, sem envio ao servidor ou gravação em banco de dados. O recurso deve ser testado apenas com informações fictícias.",
            "A página Trabalhe Conosco permite testar o preenchimento de nome, e-mail, telefone, vaga desejada, apresentação opcional e seleção de currículo em PDF de até 5 MB. O arquivo selecionado e os campos são tratados localmente no navegador, sem transmissão ao servidor ou armazenamento em banco próprio. Use somente dados e arquivos fictícios. Antes de receber candidaturas reais, a empresa deverá definir finalidade, base legal, acesso restrito, retenção e descarte dos documentos.",
            "As mensagens enviadas à MIA são processadas para responder a perguntas sobre a empresa, os empreendimentos e os procedimentos de atendimento. O histórico recente da conversa pode acompanhar a solicitação para preservar o contexto. Não informe CPF, documentos, senhas, dados bancários ou informações sensíveis no chat."
        ]
    },
    {
        "id": "servicos",
        "title": "Serviços de terceiros e compartilhamento",
        "paragraphs": [
            "O site utiliza a Vercel para hospedagem. Quando uma resposta não é atendida pelas regras locais da MIA, a mensagem e o contexto recente podem ser encaminhados à API da Groq para geração de resposta. O site não grava um histórico de conversas em banco de dados próprio, mas os fornecedores podem realizar tratamento e retenção conforme seus serviços e configurações.",
            "A página de contato incorpora o Google Maps. O mapa pode estabelecer conexões com o Google, inclusive para tratar informações técnicas do navegador. Links para WhatsApp, redes sociais e outros sites levam a serviços externos, sujeitos às respectivas políticas de privacidade.",
            "Esses fornecedores podem processar informações fora do Brasil. Antes da publicação oficial, deverão ser avaliados os contratos, os prazos de retenção e os mecanismos legais aplicáveis às transferências internacionais de dados."
        ]
    },
    {
        "id": "cookies",
        "title": "Cookies e tecnologias de navegação",
        "paragraphs": [
            "Serviços de hospedagem e conteúdos incorporados podem utilizar cookies ou tecnologias semelhantes para funcionamento, segurança e preferências. Não foi implementada nesta versão uma ferramenta própria de rastreamento publicitário ou um gerenciador de consentimento.",
            "O visitante pode gerenciar cookies nas configurações do navegador. Algumas funções de terceiros podem ser afetadas. Antes do lançamento oficial, deverá ser realizado um inventário dos cookies e definidos os mecanismos de escolha aplicáveis."
        ]
    },
    {
        "id": "retencao",
        "title": "Armazenamento e retenção",
        "paragraphs": [
            "Os dados dos formulários de contato e candidatura, inclusive o PDF selecionado, não são enviados nem armazenados pela aplicação. O histórico exibido no chat permanece no estado da página durante a sessão e não é gravado em banco de dados próprio. Reiniciar a conversa limpa o histórico exibido, mas não elimina eventuais registros já tratados pelos fornecedores.",
            "Registros técnicos de hospedagem e dados processados por serviços externos podem seguir prazos próprios. A política definitiva deverá identificar os períodos ou critérios de retenção, inclusive para os futuros recursos de autenticação e atendimento."
        ]
    },
    {
        "id": "direitos",
        "title": "Seus direitos",
        "paragraphs": [
            "A Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018) prevê direitos que podem ser exercidos perante o controlador, conforme o contexto e os requisitos legais."
        ],
        "bullets": [
            "Confirmar a existência de tratamento e acessar os dados pessoais.",
            "Solicitar correção de informações incompletas, inexatas ou desatualizadas.",
            "Solicitar anonimização, bloqueio ou eliminação de dados nas hipóteses previstas em lei.",
            "Solicitar informações sobre compartilhamento, portabilidade e, quando aplicável, revogar o consentimento ou opor-se ao tratamento.",
            "Solicitar revisão de decisões exclusivamente automatizadas que afetem seus interesses, quando aplicável, e apresentar petição à ANPD."
        ]
    },
    {
        "id": "seguranca",
        "title": "Segurança e proteção de dados",
        "paragraphs": [
            "A integração da MIA utiliza credenciais no servidor, sem disponibilizar a chave da Groq ao navegador. A aplicação também valida a estrutura das solicitações do chat e orienta o visitante a não compartilhar informações pessoais.",
            "Nenhum sistema pode garantir segurança absoluta. Antes de disponibilizar contas, armazenamento de dados e painel administrativo, deverão ser implementados controles de acesso, regras de autorização, monitoramento, testes de segurança e procedimentos de resposta a incidentes."
        ]
    },
    {
        "id": "contato",
        "title": "Contato e atualizações",
        "paragraphs": [
            "Para informações sobre a privacidade desta versão, utilize os canais de atendimento indicados abaixo. Não encaminhe documentos pessoais em uma primeira mensagem; solicite orientação sobre o canal adequado.",
            "Esta política é preliminar e deverá ser revisada pela empresa antes da publicação oficial e sempre que houver alterações relevantes no tratamento de dados, inclusive com a integração de serviços de autenticação, banco de dados ou envio de mensagens."
        ]
    }
] satisfies { id: string; title: string; paragraphs: string[]; bullets?: string[] }[];

export const privacySummary = "A política de privacidade está na página /politica-de-privacidade e descreve esta versão demonstrativa. Os formulários de contato e candidatura apenas validam dados localmente; não enviam nem armazenam informações ou currículos. Login e banco de dados ainda não estão ativos. A MIA envia a mensagem e o histórico recente ao servidor e, quando necessário, à Groq para responder; não possui histórico em banco de dados próprio. A hospedagem e serviços externos, como Google Maps, podem tratar dados técnicos. Não afirme que não há coleta por terceiros, não prometa retenção zero ou segurança absoluta. O usuário pode consultar os direitos previstos na LGPD e pedir orientação pelo atendimento oficial, sem enviar documentos no chat. A política é preliminar, pendente de validação pela empresa.";
