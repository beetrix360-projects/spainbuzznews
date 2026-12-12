"use client";

import { useState } from "react";

export function NewsletterWidget() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <section className="newsletter-wrap" aria-labelledby="newsletter-title">
      <div className="site-container">
        <h3 className="newsletter-title" id="newsletter-title">
          Suscríbete al boletín
        </h3>
        <p style={{ color: "var(--text-muted)" }}>
          Recibe cada mañana una selección de las noticias más importantes, explicadas con claridad.
        </p>
        <form
          className="newsletter-form"
          onSubmit={(event) => {
            event.preventDefault();
            if (email.trim()) setSent(true);
          }}
        >
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Escribe tu correo electrónico"
            aria-label="Correo electrónico"
            required
          />
          <button type="submit">Suscribirme</button>
        </form>
        {sent && <p style={{ marginTop: 12, color: "#7ee2ff" }}>Gracias. Tu suscripción se ha registrado.</p>}
      </div>
    </section>
  );
}
