const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  name: { type: String, required: true, trim: true },
  image: { type: String, required: true },
  duration: { type: String, required: true },
  days: { type: Number, required: true },
  price: { type: Number, required: true },
  activities: { type: [String], default: [] },
  highlights: { type: [String], default: [] },
  included: { type: [String], default: [] },
}, { _id: false });

const itineraryDaySchema = new mongoose.Schema({
  day: Number,
  title: String,
  activities: { type: [String], default: [] },
}, { _id: false });

const popularPlaceSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  name: { type: String, required: true, trim: true },
  description: String,
  image: { type: String, default: '' },
  latitude: Number,
  longitude: Number,
}, { _id: false });

const popularAttractionSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  name: { type: String, required: true, trim: true },
  description: String,
  image: { type: String, default: '' },
  latitude: Number,
  longitude: Number,
}, { _id: false });

const destinationSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true, index: true },
  name: { type: String, required: true, trim: true },
  tagline: { type: String, required: true },
  description: String,
  image: { type: String, required: true },
  rating: { type: Number, default: 4 },
  reviews: { type: Number, default: 0 },
  latitude: Number,
  longitude: Number,
  price: Number,
  region: String,
  category: String,
  type: String,
  duration: String,
  popularPlaces: { type: [popularPlaceSchema], default: [] },
  popularAttractions: { type: [popularAttractionSchema], default: [] },
  itinerary: { type: [itineraryDaySchema], default: [] },
  packages: { type: [packageSchema], default: [] },
  mapEmbedUrl: String,
}, { timestamps: true });

const Destination = mongoose.model('Destination', destinationSchema);

module.exports = Destination;
