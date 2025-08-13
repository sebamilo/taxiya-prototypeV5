
# TaxiYa — MVP Feedback (Next.js 14 App Router)

- Landing con skyline + copy local (Cipolletti / Neuquén)
- Formulario de feedback que hace POST a `/api/feedback`
- Webhook opcional (`FEEDBACK_WEBHOOK_URL`) para guardar en Google Sheets, n8n, Make, Formspree, etc.
- Tailwind listo

## Scripts
```bash
npm i
npm run dev    # http://localhost:3000
npm run build
npm start
```

## Variables de entorno
- `FEEDBACK_WEBHOOK_URL` (opcional): si la definís, cada envío se reenvía a esa URL en JSON.

Generado: 2025-08-13T05:55:43.160460Z
