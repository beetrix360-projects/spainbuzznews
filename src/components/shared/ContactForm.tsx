"use client";

import { useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <input className="field" placeholder="Tu nombre" aria-label="Tu nombre" required />
      <input className="field" type="email" placeholder="Tu correo electrónico" aria-label="Tu correo electrónico" required />
      <input className="field" placeholder="Asunto" aria-label="Asunto" required />
      <textarea className="field" rows={6} placeholder="Escribe tu mensaje" aria-label="Escribe tu mensaje" required />
      <button type="submit" className="primary-button">Enviar mensaje</button>
      {sent && <p style={{ marginTop: 14, color: "#7ee2ff" }}>Gracias. Hemos recibido tu mensaje.</p>}
    </form>
  );
}
