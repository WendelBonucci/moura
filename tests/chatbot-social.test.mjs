import test from "node:test";
import assert from "node:assert/strict";
import { getSocialResponse } from "../src/lib/chatbot/social.ts";

const cases = [
    [
        "Ok, obrigado.",
        "Por nada"
    ],
    [
        "OK, obrigada!!!",
        "Por nada"
    ],
    [
        "Muito obrigado pela ajuda!",
        "Por nada"
    ],
    [
        "Valeu, MIA!",
        "Por nada"
    ],
    [
        "obg",
        "Por nada"
    ],
    [
        "vlw",
        "Por nada"
    ],
    [
        "Certo, agradeço.",
        "Por nada"
    ],
    [
        "Entendi, muito obrigado.",
        "Por nada"
    ],
    [
        "Perfeito!",
        "Certo"
    ],
    [
        "Tá bom",
        "Certo"
    ],
    [
        "Blz 👍",
        "Certo"
    ],
    [
        "👍",
        "Certo"
    ],
    [
        "😊",
        "Certo"
    ],
    [
        "Bom dia, MIA!",
        "Bom dia"
    ],
    [
        "Olá, tudo bem?",
        "Tudo bem"
    ],
    [
        "Oi, boa tarde",
        "Boa tarde"
    ],
    [
        "Boa noite",
        "Boa noite"
    ],
    [
        "Até mais!",
        "Até a próxima"
    ],
    [
        "Obrigado, tchau!",
        "Por nada"
    ],
    [
        "Não, obrigado.",
        "Por nada"
    ],
    [
        "Por enquanto é só.",
        "Até a próxima"
    ],
    [
        "Ok, muito obrigado pela atenção. Até mais!",
        "Por nada"
    ],
    [
        "Obrigado, quanto custa o lote? ",
        null
    ],
    [
        "Bom dia, gostaria de comprar um terreno",
        null
    ],
    [
        "Ok, qual a parcela inicial?",
        null
    ],
    [
        "Valeu, me diga o preço",
        null
    ],
    [
        "Sim",
        null
    ],
    [
        "Não",
        null
    ],
    [
        "Pode ser",
        null
    ],
    [
        "Quero saber das vagas",
        null
    ],
    [
        "Caminhos da Praia",
        null
    ],
    [
        "Boa Vista II",
        null
    ],
    [
        "Não entendi",
        null
    ],
    [
        "Tudo bem com a documentação?",
        null
    ],
    [
        "Obrigado, mas tenho outra dúvida",
        null
    ],
    [
        "?",
        null
    ],
    [
        "🏠",
        null
    ],
    [
        "Ok, não tenho mais dúvidas",
        "Até a próxima"
    ],
    [
        "Muito obrigada pelas informações",
        "Por nada"
    ]
];

for (const [message, expected] of cases) {
    test(message, () => {
        const result = getSocialResponse(message, true);
        if (expected === null) assert.equal(result, null);
        else assert.ok(result?.startsWith(expected), result ?? "Resposta ausente");
    });
}
