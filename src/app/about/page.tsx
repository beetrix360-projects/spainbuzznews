import Link from "next/link";

export const metadata = { title: "Sobre nosotros | SpainBuzzToday", description: "Conoce el proyecto editorial de SpainBuzzToday." };

export default function AboutPage() {
  return (
    <>
      <div className="breadcrumbs">
        <div className="site-container">
          <Link href="/">Inicio</Link> / Sobre nosotros
        </div>
      </div>
      <section className="static-page">
        <h1>Sobre nosotros</h1>
        <p>
          SpainBuzzToday nace con una idea sencilla: contar la actualidad con claridad, contexto y una mirada humana. Nuestro
          equipo sigue de cerca la política, la economía, la ciencia, la cultura y el deporte para ofrecer una lectura
          completa de lo que ocurre cada día.
        </p>
        <p>
          Apostamos por el periodismo verificado, las fuentes consultables y el rigor en cada dato. Cada noticia se
          construye con información contrastada y se presenta en español natural, sin ruido ni formalismos innecesarios.
        </p>
        <h2>Nuestra misión</h2>
        <p>
          Acercar al lector las historias que explican el presente: desde los grandes asuntos internacionales hasta las
          decisiones que afectan a la vida cotidiana. La independencia, la precisión y la cercanía guían nuestro trabajo.
        </p>
        <p>
          Si quieres ponerte en contacto con la redacción, visita nuestra página de <Link href="/contact" style={{ color: "#009eed" }}>contacto</Link>.
        </p>
      </section>
    </>
  );
}
