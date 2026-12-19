import { NextResponse } from "next/server";
import { obterIpCliente, verificarLimite } from "@/lib/rateLimit";
import { criarDocumento } from "@/lib/firestoreRest";
import { montarLead } from "@/lib/lead";

const LIMITE_ENVIOS = 3;

export async function POST(request) {
  // Chave separada da do /api/assinar para os dois contadores nao se misturarem.
  const ip = obterIpCliente(request);
  const { permitido } = verificarLimite(`lead:${ip}`, { limite: LIMITE_ENVIOS });
  if (!permitido) {
    return NextResponse.json({ error: "muitas-tentativas" }, { status: 429 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "json-invalido" }, { status: 400 });
  }

  // Honeypot: campo escondido no formulario, que pessoa nenhuma ve nem preenche.
  // Bot que preenche tudo cai aqui. Respondemos 200 de proposito - avisar que foi
  // recusado so ensinaria o bot a tentar de novo sem o campo.
  if (String(body.site || "").trim()) {
    return NextResponse.json({ ok: true });
  }

  const { erro: recusa, lead } = montarLead(body);
  if (recusa) {
    return NextResponse.json({ error: recusa }, { status: 400 });
  }

  try {
    await criarDocumento("leads", lead);
  } catch (erro) {
    console.error("Falha ao gravar lead:", erro);
    return NextResponse.json({ error: "falha-ao-gravar" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
