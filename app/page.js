import { Suspense } from "react";
import ConfettiOnLoad from "./confetti-on-load";

export const dynamic = "force-dynamic";

async function getContentTotal() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
      { cache: "no-store", signal: AbortSignal.timeout(8000) },
    );

    if (!response.ok) return null;

    const total = response.headers.get("x-pagination-total-rows");
    return total !== null && /^\d+$/.test(total) ? Number(total) : null;
  } catch {
    return null;
  }
}

async function ContentTotal() {
  const total = await getContentTotal();

  return total !== null ? (
    <>
      <strong>{total.toLocaleString("pt-BR")}</strong>
      <span>conteúdos publicados no TabNews</span>
    </>
  ) : (
    <p>Não foi possível consultar o total de conteúdos neste momento.</p>
  );
}

export default function Home() {
  return (
    <main>
      <ConfettiOnLoad />
      <section className="construction" aria-labelledby="page-title">
        <span className="eyebrow">TabNews · Uma nova construção</span>
        <h1 id="page-title">Página indisponível</h1>
        <p className="description">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </p>
        <div className="content-total">
          <Suspense
            fallback={
              <>
                <strong aria-hidden="true">…</strong>
                <span role="status">Consultando conteúdos no TabNews…</span>
              </>
            }
          >
            <ContentTotal />
          </Suspense>
        </div>
        <a href="https://www.tabnews.com.br">Visite o TabNews oficial →</a>
      </section>
    </main>
  );
}
