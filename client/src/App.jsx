import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Admin } from './pages/Admin';
import { DestinationDetail } from './pages/DestinationDetail';
import { Destinations } from './pages/Destinations';
import { Home } from './pages/Home';
import './App.css';

function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white px-4 pt-32 pb-20">
      <section className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="bg-slate-900 px-8 py-10 text-white">
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">About</p>
          <h1 className="mt-2 text-4xl font-extrabold">Sikkim Monastery Heritage Portal</h1>
          <p className="mt-3 max-w-3xl text-slate-200">
            A tourism and cultural preservation project that digitizes monastery information,
            specialities, cultural notes, and visitor context using a MongoDB-backed React app.
          </p>
        </div>

        <div className="grid gap-6 p-8 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-bold text-slate-900">What This Project Covers</h2>
            <p className="mt-3 text-slate-600">
              Monastery listings, detail pages, cultural highlights, location maps, and searchable
              records that help tourists and students understand Sikkim heritage.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-bold text-slate-900">Technology Stack</h2>
            <p className="mt-3 text-slate-600">
              Data is served dynamically from MongoDB through a Node.js API and consumed by the
              React frontend, so content can be updated without frontend code changes.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-200 bg-white px-8 py-7">
          <h2 className="text-xl font-bold text-slate-900">Project Contact</h2>
          <p className="mt-2 text-slate-600">For demo, support, or project updates:</p>
          <p className="mt-3 font-medium text-slate-800">Email: heritage@sikkim-monasteries.local</p>
          <p className="font-medium text-slate-800">Focus: Tourism and cultural preservation</p>
        </div>
      </section>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-white">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destination/:destId" element={<DestinationDetail />} />
            <Route path="/destination/:destId/package/:pkgId" element={<DestinationDetail />} />
            <Route path="/packages" element={<Destinations />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<Navigate to="/about" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
