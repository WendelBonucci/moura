export function normalizeText(value: string): string {
    return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

const greeting = /^(?:(?:oi+|ola+|opa|e ai|bom dia|boa tarde|boa noite)(?: mia)?(?: (?:oi+|ola+|bom dia|boa tarde|boa noite|tudo bem|tudo bom|como vai|como voce esta|beleza))*|tudo bem|tudo bom|como vai|como voce esta|como esta voce)$/;
const gratitude = /^(?:(?:muito |muitissimo |super )?(?:obrigad[oa]+|obg|obgd|obrigadao|valeu+|vlw|agradeco|gratidao)(?: (?:mesmo|demais|mia|pela ajuda|pelo atendimento|pela atencao|pelas informacoes|pela informacao|pelo esclarecimento|pela resposta|por tudo|por ajudar|por esclarecer|por responder|de verdade))*)$/;
const farewell = /^(?:tchau+|ate mais|ate logo|ate breve|ate a proxima|ate depois|ate amanha|tenha um bom dia|tenha uma boa tarde|tenha uma boa noite|bom trabalho|fica com deus|fique com deus|deus te abencoe|por enquanto e so|era so isso|e so isso|so isso|nao preciso de mais nada|nao tenho mais duvidas|sem mais duvidas)$/;
const acknowledgment = /^(?:ok+|okay|okey|certo|certinho|ta|ta bom|esta bem|esta certo|tudo certo|entendi|entendido|compreendi|perfeito|otimo|excelente|maravilha|beleza|blz|show|legal|bacana|combinado|fechado|muito bom|muito boa|boa|tranquilo|tranquila|joia|tudo bem|sem problemas|sem problema|de acordo)$/;

type SocialKind = "greeting" | "gratitude" | "farewell" | "acknowledgment";

function classifyPhrase(value: string): SocialKind | null {
    if (gratitude.test(value)) return "gratitude";
    if (farewell.test(value)) return "farewell";
    if (greeting.test(value)) return "greeting";
    if (acknowledgment.test(value)) return "acknowledgment";
    return null;
}

function classifyMessage(value: string): SocialKind[] | null {
    if (value.length > 140) return null;
    const normalized = normalizeText(value);
    if (!normalized) return /^(?:[\s👍🙏👌🤝😊🙂❤️❤✨]+)$/u.test(value) ? ["acknowledgment"] : null;
    if (/^nao (?:muito )?(?:obrigad[oa]+|obg|valeu)$/.test(normalized)) return ["gratitude", "farewell"];
    const parts = normalized.split(" ");
    const kinds: SocialKind[] = [];
    let index = 0;
    while (index < parts.length) {
        let matched = false;
        for (let end = parts.length; end > index; end--) {
            const kind = classifyPhrase(parts.slice(index, end).join(" "));
            if (!kind) continue;
            kinds.push(kind);
            index = end;
            matched = true;
            break;
        }
        if (!matched) return null;
    }
    return kinds;
}

export function getSocialResponse(message: string, hasHistory = false): string | null {
    const kinds = classifyMessage(message);
    if (!kinds) return null;
    if (kinds.includes("farewell")) return kinds.includes("gratitude") ? "Por nada! Até a próxima." : "Até a próxima! A Moura Urbanismo agradece seu contato.";
    if (kinds.includes("gratitude")) return "Por nada! Fico à disposição.";
    if (kinds.includes("greeting")) {
        const normalized = normalizeText(message);
        const greetingText = /\bbom dia\b/.test(normalized) ? "Bom dia!" : /\bboa tarde\b/.test(normalized) ? "Boa tarde!" : /\bboa noite\b/.test(normalized) ? "Boa noite!" : "Olá!";
        if (/\b(?:tudo bem|tudo bom|como vai|como voce esta|como esta voce)\b/.test(normalized)) return "Tudo bem, obrigada por perguntar! Como posso ajudar?";
        return hasHistory ? greetingText + " Como posso ajudar?" : greetingText + " Sou a MIA, assistente virtual da Moura Urbanismo. Como posso ajudar?";
    }
    return "Certo! Fico à disposição.";
}
