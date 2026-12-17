"use client";

import { useState } from "react";

type Comment = { name: string; text: string; date: string };

export function CommentsSection({ title, initialCount }: { title: string; initialCount: number }) {
  const [comments, setComments] = useState<Comment[]>([
    {
      name: "Redacción SpainBuzzToday",
      text: "Gracias por leer esta información. Seguiremos actualizando la noticia con nuevos datos verificados.",
      date: "30 de noviembre de 2026",
    },
  ]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");

  return (
    <section className="article-comments" aria-label="Comentarios">
      <h3 className="comments-title">
        {initialCount + comments.length} comentarios en “{title}”
      </h3>
      <div className="comment-list">
        {comments.map((comment, index) => (
          <div className="comment" key={index}>
            <strong>{comment.name}</strong>
            <span className="comment-date">{comment.date}</span>
            <p>{comment.text}</p>
          </div>
        ))}
      </div>

      <h3 className="comment-reply-title">Deja una respuesta</h3>
      <form
        className="comment-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (!name.trim() || !email.trim() || !text.trim()) return;
          setComments((current) => [
            ...current,
            { name: name.trim(), text: text.trim(), date: "30 de noviembre de 2026" },
          ]);
          setName("");
          setEmail("");
          setText("");
        }}
      >
        <div className="comment-form-row">
          <label className="comment-field">
            <span>Nombre *</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Tu nombre"
              autoComplete="name"
              required
            />
          </label>
          <label className="comment-field">
            <span>Correo electrónico *</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="tu@correo.com"
              autoComplete="email"
              required
            />
          </label>
        </div>
        <label className="comment-field comment-field-message">
          <span>Comentario *</span>
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Escribe tu opinión"
            rows={6}
            required
          />
        </label>
        <button type="submit" className="primary-button comment-submit">
          Publicar comentario
        </button>
      </form>
    </section>
  );
}
