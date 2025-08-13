
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body?.nombre || !body?.contacto) {
      return NextResponse.json({ ok: false, error: "Faltan campos" }, { status: 400 });
    }

    const webhook = process.env.FEEDBACK_WEBHOOK_URL;
    if (webhook) {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    } else {
      console.log("Feedback recibido (sin persistencia):", body);
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false, error: "Error inesperado" }, { status: 500 });
  }
}
