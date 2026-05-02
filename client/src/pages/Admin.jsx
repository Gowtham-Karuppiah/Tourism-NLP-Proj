import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { destinationService } from '../services/destination';

const emptyForm = {
  name: '',
  tagline: '',
  description: '',
  image: '',
  region: 'East Sikkim',
  category: 'Monastery',
  type: 'heritage',
  duration: 'half-day',
  latitude: '',
  longitude: '',
  mapEmbedUrl: '',
  highlights: '',
  included: '',
  activities: '',
  popularPlaces: '',
  popularAttractions: '',
};

const emptyPlace = {
  name: '',
  description: '',
  image: '',
  latitude: '',
  longitude: '',
};

export function Admin() {
  const [adminId, setAdminId] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [createdMonastery, setCreatedMonastery] = useState();
  const [imageInputKey, setImageInputKey] = useState(0);

  // New state for place/attraction management
  const [activeTab, setActiveTab] = useState('destination');
  const [destinations, setDestinations] = useState([]);
  const [selectedDestination, setSelectedDestination] = useState('');
  const [popularPlaces, setPopularPlaces] = useState([]);
  const [placeForm, setPlaceForm] = useState(emptyPlace);
  const [editingPlaceId, setEditingPlaceId] = useState(null);
  const [placeImageKey, setPlaceImageKey] = useState(0);

  useEffect(() => {
    if (isLoggedIn) {
      loadDestinations();
    }
  }, [isLoggedIn]);

  useEffect(() => {
    if (selectedDestination) {
      loadPopularPlaces();
    }
  }, [selectedDestination]);

  const loadDestinations = async () => {
    try {
      const data = await destinationService.getDestinations();
      setDestinations(data);
    } catch {
      setError('Failed to load destinations.');
    }
  };

  const loadPopularPlaces = async () => {
    try {
      const data = await destinationService.getPopularPlaces(Number(selectedDestination));
      setPopularPlaces(data);
    } catch {
      setError('Failed to load popular places.');
    }
  };

  const handleLogin = (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (adminId === 'admin' && adminPassword === 'admi') {
      setIsLoggedIn(true);
      setMessage('Admin login successful.');
      return;
    }

    setError('Invalid admin id or password.');
  };

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    setError('');

    if (!file) {
      updateField('image', '');
      return;
    }

    if (!file.type.startsWith('image/')) {
      event.target.value = '';
      updateField('image', '');
      setError('Please select a valid image file.');
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      event.target.value = '';
      updateField('image', '');
      setError('Image size must be below 8 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => updateField('image', reader.result);
    reader.onerror = () => setError('Unable to read the selected image. Please try again.');
    reader.readAsDataURL(file);
  };

  const handlePlaceImageChange = (event, isEditing = false) => {
    const file = event.target.files?.[0];
    setError('');

    if (!file) {
      setPlaceForm(p => ({ ...p, image: '' }));
      return;
    }

    if (!file.type.startsWith('image/')) {
      event.target.value = '';
      setPlaceForm(p => ({ ...p, image: '' }));
      setError('Please select a valid image file.');
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      event.target.value = '';
      setPlaceForm(p => ({ ...p, image: '' }));
      setError('Image size must be below 8 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setPlaceForm(p => ({ ...p, image: reader.result }));
    reader.onerror = () => setError('Unable to read the selected image. Please try again.');
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    setError('');
    setMessage('');
    setCreatedMonastery(undefined);

    try {
      const monastery = await destinationService.addDestination(form, { adminId, adminPassword });
      setCreatedMonastery(monastery);
      setMessage('Monastery added successfully. It is now stored in MongoDB and visible in the app.');
      setForm(emptyForm);
      setImageInputKey((current) => current + 1);
      loadDestinations();
    } catch (saveError) {
      setError(saveError?.response?.data?.message || 'Unable to add monastery. Please check backend and MongoDB.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddPlace = async (event) => {
    event.preventDefault();
    if (!selectedDestination || !placeForm.name.trim()) {
      setError('Select a destination and enter place name.');
      return;
    }

    setIsSaving(true);
    setError('');
    setMessage('');

    try {
      if (editingPlaceId) {
        await destinationService.updatePopularPlace(Number(selectedDestination), editingPlaceId, placeForm, { adminId, adminPassword });
        setMessage('Popular place updated successfully!');
      } else {
        await destinationService.addPopularPlace(Number(selectedDestination), placeForm, { adminId, adminPassword });
        setMessage('Popular place added successfully!');
      }
      setPlaceForm(emptyPlace);
      setEditingPlaceId(null);
      setPlaceImageKey(k => k + 1);
      loadPopularPlaces();
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to save popular place.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeletePlace = async (placeId) => {
    if (!confirm('Delete this popular place?')) return;

    try {
      await destinationService.deletePopularPlace(Number(selectedDestination), placeId, { adminId, adminPassword });
      setMessage('Popular place deleted successfully!');
      loadPopularPlaces();
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to delete popular place.');
    }
  };

  if (!isLoggedIn) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 pt-32 pb-16">
        <section className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">Admin Panel</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">Admin Login</h1>
          <p className="mt-2 text-sm text-slate-600">Use admin id and password to manage monastery records.</p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="text-sm font-semibold text-slate-700" htmlFor="admin-id">Admin ID</label>
              <input
                id="admin-id"
                value={adminId}
                onChange={(event) => setAdminId(event.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                placeholder="admin"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700" htmlFor="admin-password">Password</label>
              <input
                id="admin-password"
                type="password"
                value={adminPassword}
                onChange={(event) => setAdminPassword(event.target.value)}
                className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
                placeholder="admi"
              />
            </div>

            {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
            {message && <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{message}</p>}

            <button type="submit" className="w-full rounded-lg bg-cyan-600 px-5 py-3 font-semibold text-white transition hover:bg-cyan-700">
              Login
            </button>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 pt-28 pb-16">
      <section className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700">Admin Panel</p>
            <h1 className="mt-2 text-4xl font-bold text-slate-950">Manage Destinations</h1>
            <p className="mt-2 max-w-2xl text-slate-600">Add destinations, popular places, and attractions.</p>
          </div>
          <Link to="/destinations" className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-700 hover:bg-slate-100">
            View Catalog
          </Link>
        </div>

        {/* Tabs */}
        <div className="mb-6 flex flex-wrap gap-2 border-b border-slate-200">
          <button
            onClick={() => setActiveTab('destination')}
            className={`px-4 py-3 font-semibold ${activeTab === 'destination' ? 'border-b-2 border-cyan-600 text-cyan-600' : 'text-slate-600'}`}
          >
            Add Destination
          </button>
          <button
            onClick={() => setActiveTab('places')}
            className={`px-4 py-3 font-semibold ${activeTab === 'places' ? 'border-b-2 border-cyan-600 text-cyan-600' : 'text-slate-600'}`}
          >
            Popular Places
          </button>
        </div>

        {/* Add Destination Tab */}
        {activeTab === 'destination' && (
          <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Monastery Name" value={form.name} onChange={(value) => updateField('name', value)} required placeholder="Example: Phensang Monastery" />
              <Field label="Speciality" value={form.tagline} onChange={(value) => updateField('tagline', value)} required placeholder="Short speciality shown on cards" />
              <ImageUpload key={imageInputKey} value={form.image} onChange={handleImageChange} />
              <Field label="Region" value={form.region} onChange={(value) => updateField('region', value)} placeholder="East Sikkim" />
              <Field label="Category" value={form.category} onChange={(value) => updateField('category', value)} placeholder="Monastery" />
              <Field label="Theme" value={form.type} onChange={(value) => updateField('type', value)} placeholder="heritage / culture / pilgrimage" />
              <Field label="Duration" value={form.duration} onChange={(value) => updateField('duration', value)} placeholder="half-day" />
              <Field label="Latitude" value={form.latitude} onChange={(value) => updateField('latitude', value)} placeholder="Optional" />
              <Field label="Longitude" value={form.longitude} onChange={(value) => updateField('longitude', value)} placeholder="Optional" />
              <Field label="Map Embed URL" value={form.mapEmbedUrl} onChange={(value) => updateField('mapEmbedUrl', value)} placeholder="Optional. Auto-created if empty." />
            </div>

            <div className="mt-5 grid gap-5">
              <TextArea label="Description" value={form.description} onChange={(value) => updateField('description', value)} required placeholder="Write the cultural and tourism description." />
              <TextArea label="Cultural Highlights" value={form.highlights} onChange={(value) => updateField('highlights', value)} placeholder="One item per line or comma separated" />
              <TextArea label="Visitor Information" value={form.included} onChange={(value) => updateField('included', value)} placeholder="One item per line or comma separated" />
              <TextArea label="Experience Notes / Activities" value={form.activities} onChange={(value) => updateField('activities', value)} placeholder="One item per line or comma separated" />
            </div>

            {error && <p className="mt-5 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            {message && <p className="mt-5 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</p>}

            {createdMonastery && (
              <Link to={`/destination/${createdMonastery.id}`} className="mt-4 inline-flex font-semibold text-cyan-700 hover:text-cyan-800">
                Open {createdMonastery.name}
              </Link>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button disabled={isSaving} type="submit" className="rounded-lg bg-cyan-600 px-6 py-3 font-semibold text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-60">
                {isSaving ? 'Saving...' : 'Add Destination'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setForm(emptyForm);
                  setImageInputKey((current) => current + 1);
                }}
                className="rounded-lg border border-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Clear Form
              </button>
            </div>
          </form>
        )}

        {/* Popular Places Tab */}
        {activeTab === 'places' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-bold">Select Destination</h3>
              <select
                value={selectedDestination}
                onChange={(e) => setSelectedDestination(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
              >
                <option value="">-- Choose a destination --</option>
                {destinations.map(dest => (
                  <option key={dest.id} value={dest.id}>{dest.name}</option>
                ))}
              </select>
            </div>

            {selectedDestination && (
              <>
                <form onSubmit={handleAddPlace} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-4 text-lg font-bold">{editingPlaceId ? 'Edit Popular Place' : 'Add Popular Place'}</h3>
                  <div className="grid gap-5 md:grid-cols-2">
                    <Field label="Place Name" value={placeForm.name} onChange={(v) => setPlaceForm(p => ({ ...p, name: v }))} required placeholder="E.g., Golden Stupa" />
                    <Field label="Latitude" value={placeForm.latitude} onChange={(v) => setPlaceForm(p => ({ ...p, latitude: v }))} placeholder="Optional" />
                    <Field label="Longitude" value={placeForm.longitude} onChange={(v) => setPlaceForm(p => ({ ...p, longitude: v }))} placeholder="Optional" />
                    <ImageUpload key={placeImageKey} value={placeForm.image} onChange={handlePlaceImageChange} />
                  </div>
                  <div className="mt-5">
                    <TextArea label="Description" value={placeForm.description} onChange={(v) => setPlaceForm(p => ({ ...p, description: v }))} placeholder="Describe this popular place" />
                  </div>

                  {error && <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
                  {message && <p className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</p>}

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <button disabled={isSaving} type="submit" className="rounded-lg bg-cyan-600 px-6 py-3 font-semibold text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-60">
                      {isSaving ? 'Saving...' : editingPlaceId ? 'Update Place' : 'Add Place'}
                    </button>
                    {editingPlaceId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingPlaceId(null);
                          setPlaceForm(emptyPlace);
                          setPlaceImageKey(k => k + 1);
                        }}
                        className="rounded-lg border border-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>

                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-4 text-lg font-bold">Popular Places List</h3>
                  {popularPlaces.length === 0 ? (
                    <p className="text-slate-600">No popular places yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {popularPlaces.map(place => (
                        <div key={place.id} className="flex items-start justify-between rounded-lg border border-slate-200 p-4">
                          <div className="flex-1">
                            <h4 className="font-semibold text-slate-900">{place.name}</h4>
                            <p className="mt-1 text-sm text-slate-600">{place.description}</p>
                          </div>
                          <div className="ml-4 flex gap-2">
                            <button
                              onClick={() => {
                                setEditingPlaceId(place.id);
                                setPlaceForm(place);
                              }}
                              className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-200"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeletePlace(place.id)}
                              className="rounded-lg bg-red-100 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-200"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        )}

      </section>
    </main>
  );
}

function ImageUpload({ value, onChange }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">Image Upload</span>
      <input
        type="file"
        accept="image/*"
        required={!value}
        onChange={onChange}
        className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-slate-700 outline-none file:mr-4 file:rounded-md file:border-0 file:bg-cyan-50 file:px-4 file:py-2 file:font-semibold file:text-cyan-700 hover:file:bg-cyan-100 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
      />
      {value && (
        <img
          src={value}
          alt="Selected monastery preview"
          className="mt-3 h-36 w-full rounded-lg border border-slate-200 object-cover"
        />
      )}
    </label>
  );
}

function Field({ label, value, onChange, placeholder, required = false }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <input
        value={value}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-slate-700 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
      />
    </label>
  );
}

function TextArea({ label, value, onChange, placeholder, required = false }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <textarea
        value={value}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={4}
        className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-slate-700 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100"
      />
    </label>
  );
}
