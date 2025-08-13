
import FeedbackForm from "@/components/FeedbackForm";

export default function Page() {
  return (
    <main>
      {/* Hero con skyline */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-20">
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/90 via-white to-white" />
          <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full h-[220px] text-indigo-100" aria-hidden>
            <path fill="currentColor" d="M0,288L48,272C96,256,192,224,288,192C384,160,480,128,576,138.7C672,149,768,203,864,229.3C960,256,1056,256,1152,245.3C1248,235,1344,213,1392,202.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
          <svg viewBox="0 0 1200 200" className="absolute bottom-10 w-full h-40 text-indigo-200" aria-hidden>
            <rect x="50" y="60" width="60" height="120" fill="currentColor"/><rect x="130" y="30" width="70" height="150" fill="currentColor"/>
            <rect x="220" y="80" width="80" height="100" fill="currentColor"/><rect x="330" y="50" width="90" height="130" fill="currentColor"/>
            <rect x="450" y="70" width="70" height="110" fill="currentColor"/><rect x="540" y="40" width="85" height="140" fill="currentColor"/>
            <rect x="650" y="60" width="75" height="120" fill="currentColor"/><rect x="750" y="30" width="95" height="150" fill="currentColor"/>
            <rect x="870" y="80" width="80" height="100" fill="currentColor"/><rect x="980" y="55" width="90" height="125" fill="currentColor"/>
          </svg>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-indigo-700 text-xs font-semibold mb-3">
              ✔ Prototipo en desarrollo
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Pedí <span className="text-indigo-600">tu taxi</span> desde el celular.
            </h1>
            <p className="mt-4 text-slate-600 text-lg">
              TaxiYa conecta pasajeros con taxis habilitados por el municipio, con tarifas transparentes, seguridad y soporte local.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#feedback" className="btn btn-primary">Dejar mi opinión</a>
              <a href="#como" className="btn btn-ghost">Ver cómo funciona →</a>
            </div>
          </div>
          <div className="card">
            <div className="card-header">📱 Demo de Solicitud</div>
            <div className="card-body space-y-3">
              <div className="grid sm:grid-cols-2 gap-3">
                <div><label className="block text-sm font-medium">Origen</label><input className="w-full border rounded-xl px-3 py-2" defaultValue="Cipolletti"/></div>
                <div><label className="block text-sm font-medium">Destino</label><input className="w-full border rounded-xl px-3 py-2" placeholder="¿A dónde vas?"/></div>
                <div><label className="block text-sm font-medium">Servicio</label><select className="w-full border rounded-xl px-3 py-2"><option>Estándar</option><option>Pet-friendly (futuro)</option><option>VIP (futuro)</option></select></div>
                <div><label className="block text-sm font-medium">Hora</label><select className="w-full border rounded-xl px-3 py-2"><option>Ahora</option><option>Programar (próximamente)</option></select></div>
              </div>
              <button className="btn btn-primary w-full">🚕 Buscar taxi cercano</button>
              <p className="text-xs text-slate-500">*Demo visual. No genera viajes reales aún.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Local: Cipolletti & Neuquén */}
      <section id="local" className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-6 items-start">
          <div className="card">
            <div className="card-header">🚀 Hecho para Cipolletti & Neuquén</div>
            <div className="card-body space-y-2">
              <p><b>Tarifas municipales</b> respetadas: transparencia para pasajero y chofer.</p>
              <p><b>Registro habilitante</b> de taxis y choferes integrado al panel.</p>
              <p><b>Soporte local</b> y canal directo con el municipio.</p>
              <p><b>Pagos flexibles</b>: efectivo, billeteras y medios electrónicos (según normativa).</p>
            </div>
          </div>
          <div className="card">
            <div className="card-header">💼 Para el Municipio</div>
            <div className="card-body space-y-2">
              <p>• Tablero de <b>viajes/día</b>, zonas calientes y tiempos promedio.</p>
              <p>• <b>Control de habilitaciones</b> y vencimientos.</p>
              <p>• Módulo de <b>recaudación</b> (porcentaje municipal configurable).</p>
              <p>• Comunicación de normas y campañas de seguridad.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como" className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Cómo funciona</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="card"><div className="card-header">📲 Pedí desde la app</div><div className="card-body">Origen y destino en 2 toques.</div></div>
            <div className="card"><div className="card-header">📍 Taxi cercano</div><div className="card-body">Seguimiento en tiempo real.</div></div>
            <div className="card"><div className="card-header">🛡 Seguridad</div><div className="card-body">Choferes habilitados y soporte local.</div></div>
          </div>
        </div>
      </section>

      {/* Feedback / Validación */}
      <section id="feedback" className="py-14 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-6 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Dejanos tu opinión</h2>
            <p className="text-slate-600 mb-3">
              Queremos lanzar TaxiYa en Cipolletti y Neuquén con el apoyo de vecinos, taxistas y comercios.
              Contanos por qué te serviría y te avisamos cuando abramos el piloto.
            </p>
            <ul className="text-slate-700 space-y-1">
              <li>• 📲 Pedidos desde el celular</li>
              <li>• 🛡 Choferes habilitados por el municipio</li>
              <li>• 💳 Pagos flexibles</li>
              <li>• 📊 Datos en tiempo real para mejorar el servicio</li>
            </ul>
          </div>
          <div className="card">
            <div className="card-header">📣 Tu feedback vale oro</div>
            <div className="card-body">
              <FeedbackForm />
            </div>
          </div>
        </div>
      </section>

      {/* CTA comercial */}
      <section className="py-14 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-6 items-center">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold">Sumá tu flota al piloto oficial</h3>
            <p className="text-slate-300">Más viajes para los taxis, datos para el municipio y una experiencia moderna para los vecinos.</p>
          </div>
          <a href="#feedback" className="btn btn-primary w-full md:w-auto">Quiero participar</a>
        </div>
      </section>
    </main>
  );
}
