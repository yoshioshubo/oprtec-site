import { VERSAO_POLITICA } from "./documentosLegais.js";

// Limites um pouco abaixo dos das regras do Firestore (200/200/30/2000).
export const LIMITES_LEAD = { nome: 190, estabelecimento: 190, whatsapp: 25, desafio: 1900 };

// De qual página o pedido veio. Serve pra saber, no Firebase, quem pediu proposta de BPO
// e quem só mandou um contato geral. Valor desconhecido vira "contato".
export const ORIGENS_LEAD = ["contato", "bpo"];

// Monta o documento do lead a partir do corpo recebido pela rota /api/lead.
// Devolve { erro } quando falta campo ou aceite, ou { lead } pronto para gravar.
export function montarLead(body, agora = new Date()) {
  const campos = {};
  for (const [campo, maximo] of Object.entries(LIMITES_LEAD)) {
    const valor = String(body?.[campo] ?? "").trim();
    if (!valor) return { erro: "campos-obrigatorios" };
    campos[campo] = valor.slice(0, maximo);
  }

  if (body?.aceitouPrivacidade !== true) return { erro: "aceite-obrigatorio" };

  const origem = ORIGENS_LEAD.includes(body?.origem) ? body.origem : "contato";

  return {
    lead: {
      ...campos,
      origem,
      // Prova do consentimento (LGPD): o que foi aceito, qual versão da política e quando.
      aceitouPrivacidade: true,
      versaoPolitica: VERSAO_POLITICA,
      status: "novo",
      criadoEm: agora,
    },
  };
}
