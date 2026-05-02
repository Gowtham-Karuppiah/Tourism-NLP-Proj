import { Link } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { destinationService } from '../services/destination';

export function Home() {
  const [monasteries, setMonasteries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadMonasteries = async () => {
      try {
        const data = await destinationService.getDestinations();
        setMonasteries(data);
      } finally {
        setIsLoading(false);
      }
    };

    loadMonasteries();
  }, []);

  const overviewCards = useMemo(() => {
    const regions = new Set(monasteries.map((item) => item.region).filter(Boolean));
    const traditions = new Set(monasteries.map((item) => item.type).filter(Boolean));

    return [
      { title: 'Monasteries', value: monasteries.length, description: 'Live records loaded from MongoDB' },
      { title: 'Regions', value: regions.size, description: 'Across East, West, and South Sikkim' },
      { title: 'Cultural Themes', value: traditions.size, description: 'Heritage, pilgrimage, rituals, and art' },
    ];
  }, [monasteries]);

  return (
    <div className="w-full">
      <section className="relative flex min-h-[88vh] items-center justify-center overflow-hidden bg-[url('/hero_bg.jpeg')] bg-cover bg-center px-4 pt-24">
        <div className="absolute inset-0 bg-slate-950/55" />
        <div className="relative z-10 mx-auto max-w-5xl text-center text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-100">Sikkim Cultural Tourism</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-6xl md:text-7xl">
            Digitize and Showcase Monasteries of Sikkim
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-white/85 sm:text-xl">
            A dynamic heritage portal for monastery details, specialities, cultural descriptions, and map-based tourism discovery.
          </p>
          <div className="mt-10 flex justify-center">
            <Link to="/destinations" className="rounded-full bg-cyan-500 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-cyan-600">
              Explore Monasteries
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold text-slate-900">Popular Monasteries</h2>
            <p className="mt-3 text-slate-600">Click any monastery to view its speciality, description, highlights, and location from the database.</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {isLoading && [1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="h-80 animate-pulse rounded-xl bg-white shadow-sm ring-1 ring-slate-200" />
            ))}

            {!isLoading && monasteries.map((monastery) => (
              <Link
                key={monastery.id}
                to={`/destination/${monastery.id}`}
                className="group overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={destinationService.getImageUrl(monastery.image)}
                    alt={monastery.name}
                    onError={(event) => destinationService.handleImageError(event)}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="mb-3 flex flex-wrap gap-2">
                    {monastery.region && <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">{monastery.region}</span>}
                    {monastery.type && <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold capitalize text-amber-700">{monastery.type}</span>}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{monastery.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600">{monastery.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-bold">Built for Tourism and Cultural Preservation</h2>
            <p className="mt-4 text-white/70">
              Every monastery page is rendered dynamically from MongoDB, so new heritage records can be added without changing the frontend.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {overviewCards.map((card) => (
              <div key={card.title} className="rounded-xl bg-white/10 p-5">
                <p className="text-sm text-white/70">{card.title}</p>
                <h3 className="mt-2 text-3xl font-bold">{card.value}</h3>
                <p className="mt-2 text-sm text-white/70">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
