"use client";

import { useEffect, useState } from "react";

const FALLBACK_SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://spainbuzztoday.com"
).replace(/\/+$/, "");

export function ShareBar({ title, slug }: { title: string; slug: string }) {
  const [origin, setOrigin] = useState(FALLBACK_SITE_URL);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.origin) {
      setOrigin(window.location.origin);
    }
  }, []);

  const url = encodeURIComponent(`${origin}/${slug}`);
  const text = encodeURIComponent(title);
  return (
    <div className="social-row" aria-label="Compartir noticia" style={{ margin: "16px 0" }}>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel="noreferrer" aria-label="Compartir en Facebook">f</a>
      <a href={`https://twitter.com/intent/tweet?url=${url}&text=${text}`} target="_blank" rel="noreferrer" aria-label="Compartir en X">x</a>
      <a href={`https://api.whatsapp.com/send?text=${text}%20${url}`} target="_blank" rel="noreferrer" aria-label="Compartir en WhatsApp">w</a>
      <a href={`mailto:?subject=${text}&body=${url}`} aria-label="Compartir por correo">@</a>
    </div>
  );
}
