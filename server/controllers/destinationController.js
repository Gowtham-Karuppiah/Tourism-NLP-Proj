const Destination = require('../models/Destination');
const seedDestinations = require('../data/seedData');
const { saveUploadedImage, toStringList } = require('../utils/helpers');

const getDestinations = async (_req, res) => {
  try {
    const destinations = await Destination.find().sort({ id: 1 }).lean();
    res.json({ success: true, destinations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to load destinations.' });
  }
};

const getDestinationById = async (req, res) => {
  try {
    const destination = await Destination.findOne({ id: Number(req.params.id) }).lean();
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found.' });
    }
    res.json({ success: true, destination });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to load destination.' });
  }
};

const createDestination = async (req, res) => {
  try {
    const {
      name, tagline, description, image, region, category, type,
      duration, latitude, longitude, mapEmbedUrl, highlights,
      included, activities, popularPlaces, popularAttractions,
    } = req.body || {};

    const trimmedName = String(name || '').trim();
    const trimmedTagline = String(tagline || '').trim();
    const trimmedDescription = String(description || '').trim();
    const trimmedImage = saveUploadedImage(image, trimmedName);

    if (!trimmedName || !trimmedTagline || !trimmedDescription || !trimmedImage) {
      return res.status(400).json({
        success: false,
        message: 'Name, speciality, description, and image upload are required.',
      });
    }

    const existing = await Destination.findOne({ name: new RegExp(`^${trimmedName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') }).lean();
    if (existing) {
      return res.status(409).json({ success: false, message: 'A monastery with this name already exists.' });
    }

    const lastDestination = await Destination.findOne().sort({ id: -1 }).lean();
    const nextId = (lastDestination?.id || 0) + 1;
    const cleanRegion = String(region || 'Sikkim').trim();
    const cleanType = String(type || 'heritage').trim();
    const cleanDuration = String(duration || 'half-day').trim();
    const cleanHighlights = toStringList(highlights);
    const cleanIncluded = toStringList(included);
    const cleanActivities = toStringList(activities);
    const cleanPopularPlaces = toStringList(popularPlaces);
    const cleanPopularAttractions = toStringList(popularAttractions);

    const destination = await Destination.create({
      id: nextId,
      name: trimmedName,
      tagline: trimmedTagline,
      description: trimmedDescription,
      image: trimmedImage,
      rating: 4,
      reviews: 0,
      latitude: Number.isFinite(Number(latitude)) ? Number(latitude) : undefined,
      longitude: Number.isFinite(Number(longitude)) ? Number(longitude) : undefined,
      price: 0,
      region: cleanRegion,
      category: String(category || 'Monastery').trim(),
      type: cleanType,
      duration: cleanDuration,
      popularPlaces: cleanPopularPlaces,
      popularAttractions: cleanPopularAttractions,
      itinerary: [
        {
          day: 1,
          title: 'Visitor Experience',
          activities: cleanActivities.length ? cleanActivities : ['Cultural documentation', 'Prayer hall visit', 'Heritage notes'],
        },
      ],
      packages: [
        {
          id: 1,
          name: 'Heritage Visit',
          duration: cleanDuration,
          days: 1,
          image: trimmedImage,
          price: 0,
          activities: cleanActivities.length ? cleanActivities : ['Cultural documentation', 'Prayer hall visit', 'Heritage notes'],
          highlights: cleanHighlights.length ? cleanHighlights : ['Monastery heritage', 'Cultural preservation', 'Visitor learning'],
          included: cleanIncluded.length ? cleanIncluded : ['Cultural notes', 'Map location', 'Visitor guidance'],
        },
      ],
      mapEmbedUrl: String(mapEmbedUrl || '').trim() || `https://www.google.com/maps?q=${encodeURIComponent(`${trimmedName} Sikkim`)}&output=embed`,
    });

    res.status(201).json({ success: true, destination });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to add monastery.' });
  }
};

const seedData = async (_req, res) => {
  try {
    await Destination.deleteMany({});
    await Destination.insertMany(seedDestinations);
    res.status(201).json({ success: true, count: seedDestinations.length });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to seed destinations.' });
  }
};

const getPopularPlaces = async (req, res) => {
  try {
    const destination = await Destination.findOne({ id: Number(req.params.id) }).lean();
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found.' });
    }
    res.json({ success: true, popularPlaces: destination.popularPlaces || [] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to load popular places.' });
  }
};

const addPopularPlace = async (req, res) => {
  try {
    const { name, description, image, latitude, longitude } = req.body || {};
    const destinationId = Number(req.params.id);

    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: 'Place name is required.' });
    }

    const destination = await Destination.findOne({ id: destinationId });
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found.' });
    }

    const newPlaceId = Math.max(...destination.popularPlaces.map(p => p.id), 0) + 1;
    const imagePath = saveUploadedImage(image, name);

    destination.popularPlaces.push({
      id: newPlaceId,
      name: String(name || '').trim(),
      description: String(description || '').trim(),
      image: imagePath,
      latitude: Number.isFinite(Number(latitude)) ? Number(latitude) : undefined,
      longitude: Number.isFinite(Number(longitude)) ? Number(longitude) : undefined,
    });

    await destination.save();
    res.status(201).json({ success: true, popularPlace: destination.popularPlaces[destination.popularPlaces.length - 1] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to add popular place.' });
  }
};

const updatePopularPlace = async (req, res) => {
  try {
    const { name, description, image, latitude, longitude } = req.body || {};
    const destinationId = Number(req.params.id);
    const placeId = Number(req.params.placeId);

    const destination = await Destination.findOne({ id: destinationId });
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found.' });
    }

    const place = destination.popularPlaces.find(p => p.id === placeId);
    if (!place) {
      return res.status(404).json({ success: false, message: 'Place not found.' });
    }

    if (name && name.trim()) place.name = String(name).trim();
    if (description !== undefined) place.description = String(description || '').trim();
    if (image && image.trim()) place.image = saveUploadedImage(image, place.name);
    if (latitude !== undefined && Number.isFinite(Number(latitude))) place.latitude = Number(latitude);
    if (longitude !== undefined && Number.isFinite(Number(longitude))) place.longitude = Number(longitude);

    await destination.save();
    res.json({ success: true, popularPlace: place });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to update popular place.' });
  }
};

const deletePopularPlace = async (req, res) => {
  try {
    const destinationId = Number(req.params.id);
    const placeId = Number(req.params.placeId);

    const destination = await Destination.findOne({ id: destinationId });
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found.' });
    }

    const initialLength = destination.popularPlaces.length;
    destination.popularPlaces = destination.popularPlaces.filter(p => p.id !== placeId);

    if (destination.popularPlaces.length === initialLength) {
      return res.status(404).json({ success: false, message: 'Place not found.' });
    }

    await destination.save();
    res.json({ success: true, message: 'Popular place deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to delete popular place.' });
  }
};

const getAttractions = async (req, res) => {
  try {
    const destination = await Destination.findOne({ id: Number(req.params.id) }).lean();
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found.' });
    }
    res.json({ success: true, attractions: destination.popularAttractions || [] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to load attractions.' });
  }
};

const addAttraction = async (req, res) => {
  try {
    const { name, description, image, latitude, longitude } = req.body || {};
    const destinationId = Number(req.params.id);

    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: 'Attraction name is required.' });
    }

    const destination = await Destination.findOne({ id: destinationId });
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found.' });
    }

    const newAttractionId = Math.max(...destination.popularAttractions.map(a => a.id), 0) + 1;
    const imagePath = saveUploadedImage(image, name);

    destination.popularAttractions.push({
      id: newAttractionId,
      name: String(name || '').trim(),
      description: String(description || '').trim(),
      image: imagePath,
      latitude: Number.isFinite(Number(latitude)) ? Number(latitude) : undefined,
      longitude: Number.isFinite(Number(longitude)) ? Number(longitude) : undefined,
    });

    await destination.save();
    res.status(201).json({ success: true, attraction: destination.popularAttractions[destination.popularAttractions.length - 1] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to add attraction.' });
  }
};

const updateAttraction = async (req, res) => {
  try {
    const { name, description, image, latitude, longitude } = req.body || {};
    const destinationId = Number(req.params.id);
    const attractionId = Number(req.params.attractionId);

    const destination = await Destination.findOne({ id: destinationId });
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found.' });
    }

    const attraction = destination.popularAttractions.find(a => a.id === attractionId);
    if (!attraction) {
      return res.status(404).json({ success: false, message: 'Attraction not found.' });
    }

    if (name && name.trim()) attraction.name = String(name).trim();
    if (description !== undefined) attraction.description = String(description || '').trim();
    if (image && image.trim()) attraction.image = saveUploadedImage(image, attraction.name);
    if (latitude !== undefined && Number.isFinite(Number(latitude))) attraction.latitude = Number(latitude);
    if (longitude !== undefined && Number.isFinite(Number(longitude))) attraction.longitude = Number(longitude);

    await destination.save();
    res.json({ success: true, attraction });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to update attraction.' });
  }
};

const deleteAttraction = async (req, res) => {
  try {
    const destinationId = Number(req.params.id);
    const attractionId = Number(req.params.attractionId);

    const destination = await Destination.findOne({ id: destinationId });
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found.' });
    }

    const initialLength = destination.popularAttractions.length;
    destination.popularAttractions = destination.popularAttractions.filter(a => a.id !== attractionId);

    if (destination.popularAttractions.length === initialLength) {
      return res.status(404).json({ success: false, message: 'Attraction not found.' });
    }

    await destination.save();
    res.json({ success: true, message: 'Attraction deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message || 'Failed to delete attraction.' });
  }
};

module.exports = {
  getDestinations,
  getDestinationById,
  createDestination,
  seedData,
  getPopularPlaces,
  addPopularPlace,
  updatePopularPlace,
  deletePopularPlace,
  getAttractions,
  addAttraction,
  updateAttraction,
  deleteAttraction,
};
