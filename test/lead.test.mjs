import test from "node:test";
import assert from "node:assert/strict";
import { montarLead } from "../src/lib/lead.js";
import { VERSAO_POLITICA } from "../src/lib/documentosLegais.js";

const base = {
  nome: " Ana ",
  estabelecimento: "Bar da Ana",
  whatsapp: "32999999999",
  desafio: "Contas atrasadas",
  aceitouPrivacidade: true,
};

test("montarLead grava a prova do aceite e a versão da política", () => {
  const agora = new Date("2026-12-19T12:00:00Z");
  const { lead } = montarLead(base, agora);
  assert.equal(lead.nome, "Ana");
  assert.equal(lead.aceitouPrivacidade, true);
  assert.equal(lead.versaoPolitica, VERSAO_POLITICA);
  assert.equal(lead.status, "novo");
  assert.equal(lead.criadoEm, agora);
});

test("montarLead guarda a origem bpo e trata valor estranho como contato", () => {
  assert.equal(montarLead({ ...base, origem: "bpo" }).lead.origem, "bpo");
  assert.equal(montarLead({ ...base }).lead.origem, "contato");
  assert.equal(montarLead({ ...base, origem: "hack" }).lead.origem, "contato");
});

test("montarLead recusa sem aceite ou com campo vazio", () => {
  assert.equal(montarLead({ ...base, aceitouPrivacidade: false }).erro, "aceite-obrigatorio");
  assert.equal(montarLead({ ...base, nome: "  " }).erro, "campos-obrigatorios");
});

test("montarLead corta texto longo nos limites das regras", () => {
  const { lead } = montarLead({ ...base, desafio: "x".repeat(5000) });
  assert.equal(lead.desafio.length, 1900);
});

test("versão da política é curta o bastante para a regra do Firestore (<= 20)", () => {
  assert.ok(VERSAO_POLITICA.length <= 20);
});
