const express = require('express');
const router = express.Router();
const { requireAdmin } = require('../middlewares/auth');
const {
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
} = require('../controllers/destinationController');

// Destination Routes
router.get('/', getDestinations);
router.post('/', requireAdmin, createDestination);
router.get('/:id', getDestinationById);
router.post('/seed', seedData);

// Popular Places Routes
router.get('/:id/popular-places', getPopularPlaces);
router.post('/:id/popular-places', requireAdmin, addPopularPlace);
router.put('/:id/popular-places/:placeId', requireAdmin, updatePopularPlace);
router.delete('/:id/popular-places/:placeId', requireAdmin, deletePopularPlace);

// Attractions Routes
router.get('/:id/attractions', getAttractions);
router.post('/:id/attractions', requireAdmin, addAttraction);
router.put('/:id/attractions/:attractionId', requireAdmin, updateAttraction);
router.delete('/:id/attractions/:attractionId', requireAdmin, deleteAttraction);

module.exports = router;
