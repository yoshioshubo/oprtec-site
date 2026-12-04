import { getTranslations, setRequestLocale } from "next-intl/server";
import ContactForm from "../contato/ContactForm";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "bpo" });
  return { title: t("metaTitle"), description: t("metaDescricao") };
}

export default async function BpoFinanceiroPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("bpo");

  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 pt-8 sm:pt-10">
      <span className="inline-flex items-center rounded-full bg-cyan-50 px-4 py-1.5 text-sm font-medium text-cyan-700 ring-1 ring-inset ring-cyan-200">
        {t("badge")}
      </span>
      <h1 className="mt-4 max-w-3xl text-3xl font-bold text-slate-900 sm:text-4xl">{t("titulo")}</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-600">{t("subtitulo")}</p>

      <div className="mt-8 rounded-2xl border border-cyan-200 bg-cyan-50 p-6 sm:max-w-md">
        <p className="text-sm font-medium text-slate-600">{t("aPartir")}</p>
        <p className="mt-1 text-slate-600">
          <span className="text-4xl font-bold text-slate-900">R$ 500</span> {t("porMes")}
        </p>
        <p className="mt-2 text-sm text-slate-500">{t("notaPreco")}</p>
        <a
          href="#proposta"
          className="mt-4 inline-block rounded-full bg-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-cyan-700"
        >
          {t("cta")}
        </a>
      </div>

      <h2 className="mt-14 text-2xl font-bold text-slate-900">{t("inclusoTitulo")}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.raw("itens").map((item) => (
          <div key={item.titulo} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">{item.titulo}</h3>
            <p className="mt-2 text-sm text-slate-600">{item.texto}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-bold text-slate-900">{t("comoTitulo")}</h2>
      <ol className="mt-6 grid gap-4 sm:grid-cols-3">
        {t.raw("passos").map((passo, i) => (
          <li key={passo.titulo} className="rounded-2xl bg-slate-50 p-6">
            <span className="text-sm font-bold text-cyan-600">{i + 1}</span>
            <h3 className="mt-1 font-semibold text-slate-900">{passo.titulo}</h3>
            <p className="mt-2 text-sm text-slate-600">{passo.texto}</p>
          </li>
        ))}
      </ol>

      <section id="proposta" className="mx-auto mt-14 max-w-xl scroll-mt-24">
        <h2 className="text-2xl font-bold text-slate-900">{t("formTitulo")}</h2>
        <p className="mt-2 text-slate-600">{t("formTexto")}</p>
        <ContactForm />
      </section>
    </div>
  );
}
