import Link from "next/link";

export default function NotFound() {
  return (
    <section className="static-page">
      <h1>Página no encontrada</h1>
      <p>La página que buscas no existe o ha cambiado de ubicación.</p>
      <Link href="/" style={{ color: "#009eed", fontWeight: 600 }}>
        Volver al inicio
      </Link>
    </section>
  );
}
