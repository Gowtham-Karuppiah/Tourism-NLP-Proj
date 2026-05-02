import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { destinationService } from '../services/destination';

export const Destinations = () => {
  const [monasteries, setMonasteries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [searchText, setSearchText] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');

  useEffect(() => {
    const fetchMonasteries = async () => {
      try {
        setIsLoading(true);
        const data = await destinationService.getDestinations();
        setMonasteries(data);
      } catch {
        setLoadError('Unable to load monastery records. Please start the backend and try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchMonasteries();
  }, []);

  const regions = useMemo(
    () => [...new Set(monasteries.map((item) => item.region).filter(Boolean))].sort(),
    [monasteries]
  );

  const filteredMonasteries = useMemo(() => {
    let list = monasteries;

    if (searchText.trim()) {
      const lower = searchText.toLowerCase();
      list = list.filter((item) =>
        item.name?.toLowerCase().includes(lower) ||
        item.tagline?.toLowerCase().includes(lower) ||
        item.description?.toLowerCase().includes(lower) ||
        item.region?.toLowerCase().includes(lower) ||
        item.type?.toLowerCase().includes(lower)
      );
    }

    if (selectedRegion) {
      list = list.filter((item) => item.region === selectedRegion);
    }

    return list;
  }, [monasteries, searchText, selectedRegion]);

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <header className="px-4 py-12 text-center sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-700">Monastery Catalog</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-950 sm:text-6xl">Sikkim Monasteries</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          Browse monastery records stored in MongoDB and open each page for speciality, description, highlights, and location.
        </p>
      </header>

      <div className="mb-8 px-4 sm:px-8">
        <div className="mx-auto grid max-w-5xl gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_240px]">
          <input
            type="text"
            placeholder="Search monastery, region, speciality..."
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-slate-700 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
          />
          <select
            value={selectedRegion}
            onChange={(event) => setSelectedRegion(event.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
          >
            <option value="">All regions</option>
            {regions.map((region) => (
              <option key={region} value={region}>{region}</option>
            ))}
          </select>
        </div>
      </div>

      <main className="px-4 pb-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          {loadError && (
            <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
              {loadError}
            </div>
          )}

          {isLoading && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="h-80 animate-pulse rounded-xl border border-slate-100 bg-white shadow-sm" />
              ))}
            </div>
          )}

          {!isLoading && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredMonasteries.map((monastery) => (
                <Link
                  key={monastery.id}
                  to={`/destination/${monastery.id}`}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="h-52 overflow-hidden bg-slate-200">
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
                      {monastery.category && <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{monastery.category}</span>}
                    </div>
                    <h2 className="text-xl font-bold text-slate-950">{monastery.name}</h2>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{monastery.tagline}</p>
                    <p className="mt-4 text-sm font-semibold text-cyan-700">View speciality and details</p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {!isLoading && filteredMonasteries.length === 0 && (
            <div className="rounded-xl border border-slate-200 bg-white py-12 text-center">
              <h3 className="text-xl font-semibold text-slate-700">No monastery records found</h3>
              <p className="mt-2 text-slate-500">Try another search term or region.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
