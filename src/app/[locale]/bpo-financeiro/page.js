import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { linkWhatsApp } from "@/lib/contato";
import { obterContatos } from "@/lib/siteConfig";
import ContactForm from "../contato/ContactForm";

// Case real já publicado em /cases que usou BPO financeiro — a prova desta página sai de
// lá, não de um texto próprio, pra nunca divergir do que os Cases mostram.
const CASE_PROVA = "hamburgueria-gruta";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "bpo" });
  return { title: t("metaTitle"), description: t("metaDescricao") };
}

function Check({ className = "" }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

// Ícones dos itens incluídos, na mesma ordem do array "itens" das traduções (a ordem é a
// mesma nos três idiomas). Traço fino, sem preenchimento, pra combinar com o resto do site.
const ICONES = [
  "M4 7h16M4 12h16M4 17h9", // contas a pagar
  "M12 4v16m4-12H9.5a2.5 2.5 0 0 0 0 5h5a2.5 2.5 0 0 1 0 5H8", // contas a receber
  "M4 7h7m-7 0 2.5-2.5M4 7l2.5 2.5M20 17h-7m7 0-2.5-2.5M20 17l-2.5 2.5", // conciliação
  "M7 4h7l5 5v11a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm7 0v5h5M9 13h6M9 17h4", // notas fiscais
  "M4 18 9 12l3.5 3.5L20 7m0 0h-4.5M20 7v4.5", // fluxo de caixa
  "M5 19V9m5 10V5m5 14v-7m5 7V8", // DRE e relatórios
];

export default async function BpoFinanceiroPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("bpo");
  const tc = await getTranslations("cases");
  const tw = await getTranslations("whatsapp");
  const contatos = await obterContatos();

  const itens = t.raw("itens");
  const passos = t.raw("passos");
  const destaques = t.raw("destaques");
  const resultados = tc.raw(`items.${CASE_PROVA}.resultados`);
  // "Inclui contas a pagar, contas a receber e ..." — montado a partir dos próprios
  // cartões, com a conjunção do idioma, pra não repetir a lista num texto solto.
  // Sigla ("DRE", "P&L") continua maiúscula: só a inicial de título comum vira minúscula.
  const minuscula = (texto) => {
    const [primeira] = texto.split(" ");
    if (primeira.length > 1 && primeira === primeira.toLocaleUpperCase(locale)) return texto;
    return texto.charAt(0).toLocaleLowerCase(locale) + texto.slice(1);
  };
  const listaIncluidos = new Intl.ListFormat(locale, { style: "narrow", type: "conjunction" }).format(
    itens.map((item) => minuscula(item.titulo))
  );

  return (
    <div>
      {/* Topo: proposta + preço */}
      <section className="mx-auto max-w-6xl px-6 pb-14 pt-8 sm:pt-10">
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-cyan-50 px-4 py-1.5 text-sm font-medium text-cyan-700 ring-1 ring-inset ring-cyan-200">
              <span className="h-2 w-2 rounded-full bg-cyan-500" />
              {t("badge")}
            </span>

            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {t("titulo")}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">{t("subtitulo")}</p>

            <ul className="mt-7 space-y-3">
              {destaques.map((destaque) => (
                <li key={destaque} className="flex items-start gap-3 text-slate-700">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-100 text-cyan-700">
                    <Check className="h-4 w-4" />
                  </span>
                  <span>{destaque}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-cyan-200 bg-gradient-to-b from-cyan-50 to-white p-7 shadow-lg shadow-cyan-900/5 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-700">
              {t("aPartir")}
            </p>
            <p className="mt-2 flex flex-wrap items-baseline gap-2">
              <span className="text-5xl font-bold tracking-tight text-slate-900">R$ 500</span>
              <span className="text-lg text-slate-600">{t("porMes")}</span>
            </p>
            <p className="mt-3 text-sm text-slate-500">{t("notaPreco")}</p>

            <a
              href="#proposta"
              className="mt-6 block rounded-full bg-cyan-600 px-6 py-3.5 text-center text-base font-semibold text-white shadow-sm transition-colors hover:bg-cyan-700"
            >
              {t("cta")}
            </a>
            <a
              href={linkWhatsApp(contatos.whatsappNumero, contatos.whatsappMensagem[locale] || tw("mensagem"))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block rounded-full border border-slate-300 px-6 py-3 text-center text-sm font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50"
            >
              {tw("label")}
            </a>

            <p className="mt-6 border-t border-cyan-200/70 pt-5 text-sm text-slate-600">
              {t("incluiResumo", { lista: listaIncluidos })}
            </p>
          </div>
        </div>
      </section>

      {/* Prova: um case real de BPO, com os números que já estão em /cases */}
      <section className="bg-slate-900">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:py-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-cyan-300">
                {t("provaLabel")}
              </p>
              <p className="mt-2 text-2xl font-bold text-white">{tc(`items.${CASE_PROVA}.cliente`)}</p>
              <p className="mt-1 max-w-md text-sm text-slate-300">
                {tc(`items.${CASE_PROVA}.solucao`)}
              </p>
            </div>
            <ul className="flex flex-wrap gap-3">
              {resultados.map((resultado) => (
                <li
                  key={resultado}
                  className="flex max-w-xs items-start gap-2 rounded-2xl bg-white/10 px-4 py-3 text-sm font-medium text-white ring-1 ring-inset ring-white/15"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                  {resultado}
                </li>
              ))}
            </ul>
          </div>
          <Link
            href="/cases"
            className="mt-6 inline-block text-sm font-semibold text-cyan-300 hover:text-white"
          >
            {t("provaLink")} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* O que está incluído */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">{t("inclusoTitulo")}</h2>
        <p className="mt-3 max-w-2xl text-lg text-slate-600">{t("inclusoTexto")}</p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {itens.map((item, i) => (
            <div
              key={item.titulo}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 ring-1 ring-inset ring-cyan-100 transition group-hover:bg-cyan-600 group-hover:text-white">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-5 w-5"
                >
                  <path d={ICONES[i % ICONES.length]} />
                </svg>
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Como funciona */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">{t("comoTitulo")}</h2>

          <ol className="relative mt-10 grid gap-6 sm:grid-cols-3">
            {/* trilha ligando os três passos, só no desktop */}
            <span
              aria-hidden="true"
              className="absolute left-[16.6%] right-[16.6%] top-6 hidden border-t-2 border-dashed border-cyan-200 sm:block"
            />
            {passos.map((passo, i) => (
              <li key={passo.titulo} className="relative">
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-cyan-600 text-lg font-bold text-white shadow-sm ring-4 ring-slate-50">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{passo.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{passo.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Proposta */}
      <section id="proposta" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-16 sm:py-20">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="grid lg:grid-cols-[1fr_1.1fr]">
            <div className="bg-slate-900 p-8 sm:p-10">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">{t("formTitulo")}</h2>
              <p className="mt-3 text-slate-300">{t("formTexto")}</p>

              <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
                {destaques.map((destaque) => (
                  <li key={destaque} className="flex items-start gap-3 text-sm text-slate-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                    {destaque}
                  </li>
                ))}
              </ul>

              <a
                href={linkWhatsApp(contatos.whatsappNumero, contatos.whatsappMensagem[locale] || tw("mensagem"))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {tw("label")}
              </a>
            </div>

            <div className="p-6 sm:p-10">
              <ContactForm semMoldura />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
