import React, { useEffect, useMemo, useState, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ReactPhotoSphereViewer } from 'react-photo-sphere-viewer';
import '@photo-sphere-viewer/core/index.css';
import { destinationService } from '../services/destination';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, 14, { duration: 1.5 });
  }, [center, map]);
  return null;
}

const sikkimPlaces = ['Gangtok', 'Pelling', 'Namchi', 'Yumthang Valley', 'Nathula Pass', 'Tsomgo Lake'];
const destinationPlaces = {
  bali: ['Ubud', 'Tanah Lot', 'Seminyak Beach', 'Mount Batur', 'Uluwatu Temple', 'Nusa Penida'],
  paris: ['Eiffel Tower', 'Louvre Museum', 'Montmartre', 'Notre-Dame', 'Seine River', 'Versailles'],
  varanasi: ['Dashashwamedh Ghat', 'Kashi Vishwanath Temple', 'Sarnath', 'Assi Ghat', 'Ramnagar Fort', 'Ganga Aarti'],
  maldives: ['Male', 'Maafushi', 'Hulhumale', 'Banana Reef', 'Ari Atoll', 'Vaadhoo Island'],
  goa: ['Baga Beach', 'Fort Aguada', 'Calangute', 'Dudhsagar Falls', 'Old Goa', 'Anjuna Beach'],
};

const getNearbyPlaces = (destination) => {
  if (destination?.popularPlaces?.length) {
    return destination.popularPlaces.map(p => typeof p === 'object' ? p : { name: p, description: 'Scenic location' });
  }

  const key = String(destination?.name || '').toLowerCase();
  const matchedKey = Object.keys(destinationPlaces).find((item) => key.includes(item));
  const fallbackPlaces = matchedKey ? destinationPlaces[matchedKey] : (String(destination?.region || '').toLowerCase().includes('sikkim') || String(destination?.category || '').toLowerCase().includes('monastery') ? sikkimPlaces : ['City Centre', 'Heritage Walk', 'View Point', 'Local Market', 'Cultural Site', 'Nature Trail']);
  
  return fallbackPlaces.map((name, idx) => ({
    id: idx + 1,
    name,
    description: `Popular spot near ${destination?.name || 'this location'}`,
    image: destination?.image
  }));
};



export const DestinationDetail = () => {
  const { destId, pkgId } = useParams();
  const [monastery, setMonastery] = useState();
  const [routeErrorMessage, setRouteErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [hoveredPlace, setHoveredPlace] = useState(null);

  useEffect(() => {
    const loadMonastery = async () => {
      const dId = Number(destId);

      try {
        setIsLoading(true);
        setRouteErrorMessage('');
        const data = await destinationService.getDestinationById(dId);

        if (!data) {
          setRouteErrorMessage(`Monastery not found for id ${Number.isFinite(dId) ? dId : 'unknown'}.`);
          setMonastery(undefined);
          return;
        }

        setMonastery(data);
      } finally {
        setIsLoading(false);
      }
    };

    loadMonastery();
  }, [destId, pkgId]);

  const primaryRecord = monastery?.packages?.[0];
  const highlights = primaryRecord?.highlights || [];
  const included = primaryRecord?.included || [];
  const activities = primaryRecord?.activities || [];
  const nearbyPlaces = useMemo(() => getNearbyPlaces(monastery), [monastery]);
  const activePlace = hoveredPlace || nearbyPlaces?.[0] || null;
  const centerLat = activePlace?.latitude || monastery?.latitude || 27.3389;
  const centerLng = activePlace?.longitude || monastery?.longitude || 88.6065;
  const mapCenter = [centerLat, centerLng];

  const itinerary = useMemo(() => {
    if (monastery?.itinerary?.length) return monastery.itinerary;
    if (!activities.length) return [];

    return [{ day: 1, title: 'Visitor Experience', activities }];
  }, [monastery, activities]);

  if (isLoading) {
    return (
      <section className="min-h-screen bg-slate-50 px-4 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="h-96 animate-pulse rounded-xl bg-slate-200" />
          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <div className="h-80 animate-pulse rounded-xl bg-white lg:col-span-2" />
            <div className="h-80 animate-pulse rounded-xl bg-white" />
          </div>
        </div>
      </section>
    );
  }

  if (!monastery) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-16">
        <div className="w-full max-w-xl rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="mb-3 text-2xl font-bold text-slate-900">Monastery Details Unavailable</h1>
          <p className="mb-6 text-slate-600">{routeErrorMessage || 'We could not load this monastery at the moment.'}</p>
          <Link to="/destinations" className="inline-flex items-center justify-center rounded-xl bg-cyan-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-cyan-700">
            Back to Monasteries
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-12 pt-20">
      <div className="relative h-[56vh] min-h-[420px] w-full overflow-hidden bg-slate-900">
        <img
          src={destinationService.getImageUrl(monastery.image)}
          alt={monastery.name}
          onError={(event) => destinationService.handleImageError(event)}
          className="h-full w-full object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full px-4 pb-10 sm:px-8">
          <div className="mx-auto max-w-7xl text-white">
            <div className="mb-4 flex flex-wrap gap-3">
              {monastery.region && <span className="rounded-full bg-cyan-500 px-3 py-1 text-sm font-semibold">{monastery.region}</span>}
              {monastery.type && <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-semibold capitalize backdrop-blur-md">{monastery.type}</span>}
            </div>
            <h1 className="max-w-4xl text-4xl font-extrabold md:text-6xl">{monastery.name}</h1>
            <p className="mt-4 max-w-3xl text-xl text-white/85">{monastery.tagline}</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:px-8">
        <section className="mb-8 grid gap-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:grid-cols-3">
          {/* Column 1: Popular Places List */}
          <div className="flex flex-col">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">Popular Places</h2>
            <ul className="mt-4 flex-1 space-y-2 overflow-y-auto pr-2 max-h-[360px] custom-scrollbar">
              {nearbyPlaces.map((place, idx) => {
                const isActive = activePlace?.name === place.name;
                return (
                  <li
                    key={place.id || idx}
                    onMouseEnter={() => setHoveredPlace(place)}
                    className={`flex cursor-pointer items-start gap-3 rounded-lg p-3 transition-colors duration-200 ${
                      isActive ? 'bg-cyan-50 border-cyan-100 border' : 'hover:bg-slate-50 border border-transparent'
                    }`}
                  >
                    <span className={`mt-1 text-lg ${isActive ? 'text-cyan-600' : 'text-slate-400'}`}>›</span>
                    <div>
                      <h4 className={`font-semibold ${isActive ? 'text-cyan-800' : 'text-slate-700'}`}>{place.name}</h4>
                      {place.description && (
                        <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">{place.description}</p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 2: Image Showcase */}
          <div className="flex flex-col">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">Place View</h2>
            <div className="mt-4 flex-1 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm relative min-h-[360px] group">
              {activePlace ? (
                <>
                  <img
                    key={activePlace.name} // Key forces re-render for smooth transition
                    src={destinationService.getImageUrl(activePlace.image || monastery?.image)}
                    alt={activePlace.name}
                    onError={(event) => destinationService.handleImageError(event)}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-90" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform transition-transform duration-300">
                    <p className="text-lg font-bold text-white shadow-sm">{activePlace.name}</p>
                  </div>
                </>
              ) : (
                <div className="flex h-full w-full items-center justify-center text-slate-400">
                  <span className="animate-pulse">Select a place to view</span>
                </div>
              )}
            </div>
          </div>

          {/* Column 3: Map Location */}
          <div className="flex flex-col">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">Map Location</h2>
            <div className="mt-4 flex-1 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm min-h-[360px] relative z-0">
              <MapContainer center={mapCenter} zoom={14} scrollWheelZoom={false} className="h-full w-full absolute inset-0">
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={mapCenter}>
                  <Popup>
                    {activePlace?.name || monastery?.name}
                  </Popup>
                </Marker>
                <MapUpdater center={mapCenter} />
              </MapContainer>
            </div>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <h2 className="border-b border-slate-100 pb-4 text-2xl font-bold text-slate-900">Speciality and Description</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-700">{monastery.description}</p>
            </section>

            <section className="grid gap-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2 md:p-8">
              <div>
                <h3 className="mb-4 text-xl font-bold text-slate-900">Cultural Highlights</h3>
                <ul className="space-y-3">
                  {highlights.map((item) => (
                    <li key={item} className="flex gap-3 text-slate-700">
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-4 text-xl font-bold text-slate-900">Visitor Information</h3>
                <ul className="space-y-3">
                  {included.map((item) => (
                    <li key={item} className="flex gap-3 text-slate-700">
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {itinerary.length > 0 && (
              <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <h2 className="border-b border-slate-100 pb-4 text-2xl font-bold text-slate-900">Experience Notes</h2>
                <div className="mt-6 space-y-4">
                  {itinerary.map((day) => (
                    <div key={`${day.day}-${day.title}`} className="rounded-xl bg-slate-50 p-5">
                      <h4 className="font-bold text-slate-900">{day.title}</h4>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {day.activities.map((activity) => (
                          <li key={activity} className="text-sm text-slate-600">{activity}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <h2 className="border-b border-slate-100 pb-4 text-2xl font-bold text-slate-900">360° Virtual Tour</h2>
              <div className="mt-5 h-[500px] overflow-hidden rounded-xl border border-slate-200 bg-slate-900 relative group cursor-grab active:cursor-grabbing">
                <ReactPhotoSphereViewer
                  src="https://photo-sphere-viewer-data.netlify.app/assets/sphere.jpg"
                  height="100%"
                  width="100%"
                  littlePlanet={false}
                  defaultZoomLvl={30}
                  navbar={['zoom', 'caption', 'fullscreen']}
                  caption={`Interactive view of ${monastery.name}`}
                />
                <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-white z-10 flex items-center gap-2 border border-slate-700 shadow-lg pointer-events-none">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                  LIVE 360° VIEW
                </div>
              </div>
              <p className="mt-4 text-sm font-medium text-slate-500 text-center">Drag to explore the surroundings of {monastery.name}.</p>
            </section>
          </div>

          <aside className="lg:col-span-1">
            <div className="sticky top-24 rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">Database Record</p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900">{monastery.name}</h2>
              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex justify-between gap-4 border-b border-slate-100 pb-3">
                  <dt className="text-slate-500">Region</dt>
                  <dd className="font-semibold text-slate-900">{monastery.region || '-'}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-100 pb-3">
                  <dt className="text-slate-500">Category</dt>
                  <dd className="font-semibold text-slate-900">{monastery.category || '-'}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-slate-100 pb-3">
                  <dt className="text-slate-500">Theme</dt>
                  <dd className="font-semibold capitalize text-slate-900">{monastery.type || '-'}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Rating</dt>
                  <dd className="font-semibold text-slate-900">{monastery.rating}/5</dd>
                </div>
              </dl>
              <Link to="/destinations" className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-cyan-600 px-6 py-3 font-semibold text-white transition hover:bg-cyan-700">
                View All Monasteries
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
