"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className="rounded-xl border border-green-200 bg-green-50 p-6 text-center"
        role="status"
      >
        <p className="text-lg font-semibold text-green-800">
          ¡Mensaje enviado!
        </p>
        <p className="mt-2 text-sm text-green-700">
          Gracias por contactarme. Te responderé lo antes posible.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 text-sm font-medium text-green-800 underline hover:text-green-900"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-slate-700"
        >
          Nombre
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          placeholder="Tu nombre completo"
          className="input-field mt-2"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-slate-700"
        >
          Correo
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          placeholder="tu@email.com"
          className="input-field mt-2"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-slate-700"
        >
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Escribe tu mensaje aquí..."
          className="input-field mt-2 resize-none"
        />
      </div>

      <button type="submit" className="btn-primary w-full sm:w-auto">
        Enviar mensaje
      </button>
    </form>
  );
}
