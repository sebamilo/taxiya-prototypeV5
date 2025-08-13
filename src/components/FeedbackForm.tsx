
"use client";

import { useState } from "react";

type Rol = "Pasajero/a" | "Taxista / Dueño" | "Comercio" | "Municipio";

export default function FeedbackForm() {
  const [sending, setSending] = useState(false);
  const [ok, setOk] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true); setOk(null); setErr(null);

    const fd = new FormData(e.currentTarget);
    const payload = {
      nombre: String(fd.get("nombre") || "").trim(),
      contacto: String(fd.get("contacto") || "").trim(),
      ciudad: String(fd.get("ciudad") || "").trim(),
      rol: String(fd.get("rol") || ""),
      comentario: String(fd.get("comentario") || "").trim(),
      ts: new Date().toISOString(),
    };

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setOk("¡Gracias! Tu comentario fue enviado.");
      (e.target as HTMLFormElement).reset();
    } catch (e: any) {
      setErr("Hubo un problema al enviar. Probá de nuevo en un ratito.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid md:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium">Nombre</label>
          <input name="nombre" required className="w-full border rounded-xl px-3 py-2" placeholder="Tu nombre" />
        </div>
        <div>
          <label className="block text-sm font-medium">WhatsApp o Email</label>
          <input name="contacto" required className="w-full border rounded-xl px-3 py-2" placeholder="+54 9 ... / tu@mail.com" />
        </div>
        <div>
          <label className="block text-sm font-medium">Ciudad</label>
          <select name="ciudad" className="w-full border rounded-xl px-3 py-2">
            <option>Cipolletti</option>
            <option>Neuquén</option>
            <option>Fernández Oro</option>
            <option>Allen</option>
            <option>Otra</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium">Soy</label>
          <select name="rol" className="w-full border rounded-xl px-3 py-2">
            <option>Pasajero/a</option>
            <option>Taxista / Dueño</option>
            <option>Comercio</option>
            <option>Municipio</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium">Comentario</label>
        <textarea name="comentario" rows={4} className="w-full border rounded-xl px-3 py-2" placeholder="¿Por qué te serviría TaxiYa? ¿Qué te gustaría?" />
      </div>
      <button disabled={sending} className="btn btn-primary">
        {sending ? "Enviando..." : "Enviar comentario"}
      </button>
      {ok && <p className="text-green-600 text-sm">{ok}</p>}
      {err && <p className="text-red-600 text-sm">{err}</p>}
      <p className="text-xs text-slate-500">
        Al enviar aceptás que te contactemos para el piloto (solo uso interno de TaxiYa).
      </p>
    </form>
  );
}
