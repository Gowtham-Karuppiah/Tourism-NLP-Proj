import { Link } from 'react-router-dom';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-slate-900 text-white">
      <div className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-4 flex items-center gap-2 text-lg font-bold">
              <img src="/travel_icon.png" alt="Sikkim Heritage" className="h-8 w-8" />
              Sikkim Heritage
            </h3>
            <p className="text-sm leading-relaxed text-white/75">
              Digitized monastery information for Sikkim tourism and cultural preservation.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/75">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/destinations" className="hover:text-white">Monasteries</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Popular</h4>
            <ul className="space-y-2 text-sm text-white/75">
              <li>Rumtek Monastery</li>
              <li>Pemayangtse Monastery</li>
              <li>Tashiding Monastery</li>
              <li>Enchey Monastery</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Contact</h4>
            <ul className="space-y-2 text-sm text-white/75">
              <li>Sikkim Heritage Tourism</li>
              <li>Gangtok, Sikkim</li>
              <li>heritage@sikkim-monasteries.local</li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
          <p>&copy; {currentYear} Sikkim Heritage. All rights reserved.</p>
          <p>Tourism and cultural preservation portal</p>
        </div>
      </div>
    </footer>
  );
}
