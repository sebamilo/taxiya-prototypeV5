
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TaxiYa — Prototipo",
  description: "TaxiYa conecta pasajeros con taxis habilitados en Cipolletti y Neuquén.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="sticky top-0 z-20 backdrop-blur bg-white/70 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="font-extrabold">Taxi<span className="text-indigo-600">Ya</span></div>
            <nav className="flex items-center gap-4 text-sm">
              <a href="#como" className="hover:text-indigo-600">Cómo funciona</a>
              <a href="#beneficios" className="hover:text-indigo-600">Beneficios</a>
              <a href="#feedback" className="hover:text-indigo-600">Feedback</a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="border-t border-slate-200 py-8 mt-12">
          <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
            <div className="font-extrabold">Taxi<span className="text-indigo-600">Ya</span></div>
            <div className="text-slate-500 text-sm">© {new Date().getFullYear()} TaxiYa — Prototipo</div>
          </div>
        </footer>
      </body>
    </html>
  );
}
