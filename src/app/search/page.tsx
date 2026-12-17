import { Suspense } from "react";
import Link from "next/link";
import { SearchClient } from "@/components/shared/SearchClient";

export const metadata = { title: "Buscar | SpainBuzzToday", description: "Busca noticias por tema, categoría o palabra clave." };

export default function SearchPage() {
  return (
    <>
      <div className="breadcrumbs">
        <div className="site-container">
          <Link href="/">Inicio</Link> / Buscar
        </div>
      </div>
      <Suspense fallback={<div className="site-container section-space">Cargando resultados…</div>}>
        <SearchClient />
      </Suspense>
    </>
  );
}
