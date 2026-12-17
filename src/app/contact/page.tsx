import Link from "next/link";
import { ContactForm } from "@/components/shared/ContactForm";

export const metadata = { title: "Contacto | SpainBuzzToday", description: "Escribe a la redacción de SpainBuzzToday." };

export default function ContactPage() {
  return (
    <>
      <div className="breadcrumbs">
        <div className="site-container">
          <Link href="/">Inicio</Link> / Contacto
        </div>
      </div>
      <section className="static-page">
        <h1>Contacto</h1>
        <p>¿Tienes una noticia, una sugerencia o una corrección? Escríbenos y responderemos lo antes posible.</p>
        <p><strong>Dirección:</strong> Los Ángeles, California, Estados Unidos</p>
        <p><strong>Teléfono:</strong> <a href="tel:+18881234567" style={{ color: "#009eed" }}>(888) 123-4567</a></p>
        <p><strong>Correo:</strong> <a href="mailto:support@rstheme.com" style={{ color: "#009eed" }}>support@rstheme.com</a></p>
        <ContactForm />
      </section>
    </>
  );
}
