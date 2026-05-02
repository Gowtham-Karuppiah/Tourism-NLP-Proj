import axios from 'axios';
import { environment } from '../environments/environment';

class DestinationService {
  apiBase = `${environment.apiBaseUrl}/destinations`;
  assetBase = environment.apiBaseUrl.replace(/\/api\/?$/, '');

  getImageUrl(image) {
    if (!image) return '';
    if (/^(https?:|data:|blob:)/.test(image)) return image;
    if (image.startsWith('/uploads/')) return `${this.assetBase}${image}`;
    if (image.startsWith('/')) return image;
    return image;
  }

  handleImageError(event) {
    if (!event.currentTarget.src.endsWith('/hero_bg.jpeg')) {
      event.currentTarget.src = '/hero_bg.jpeg';
    }
  }

  destinations = [
    {
      id: 1,
      name: 'Bali, Indonesia',
      tagline: 'Tropical paradise with stunning beaches',
      description: 'Experience the magic of Bali with its pristine beaches, ancient temples, and vibrant culture. Perfect for relaxation and adventure.',
      image: 'https://images.unsplash.com/photo-1537225228614-b19960ecc428?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 328,
      latitude: -8.3405,
      longitude: 115.0920,
      price: 1200,
      region: 'Asia',
      category: 'Beach',
      type: 'relaxation',
      duration: 'medium',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.247848606265!2d115.19225!3d-8.653553!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd23c2b64eeabfd%3A0x2c27e3b76ebc1c2f!2sBali!5e0!3m2!1sen!2sus!4v1648000000000',
      itinerary: [
        { day: 1, title: 'Arrival & Beach Relaxation', activities: ['Arrive at Denpasar Airport', 'Transfer to resort', 'Relax at Seminyak Beach', 'Sunset dinner by the beach'] },
        { day: 2, title: 'Temple & Cultural Tour', activities: ['Visit Tanah Lot Temple', 'Explore Ubud Village', 'Visit local markets', 'Traditional Balinese massage'] },
        { day: 3, title: 'Adventure Activity', activities: ['Sunrise trek to Mount Batur', 'Visit Tegallalang Rice Terraces', 'Traditional cooking class', 'Goa Gajah Temple'] },
        { day: 4, title: 'Island Hopping', activities: ['Boat tour to Gili Islands', 'Snorkeling adventure', 'Beach BBQ lunch', 'Return to resort'] }
      ],
      packages: [
        {
          id: 1,
          name: 'Beach Escape',
          duration: 'short',
          days: 3,
          image: '/Destination/bali.jpg',
          price: 35000,
          activities: ['Beach relaxation', 'Sunset dinner', 'Basic water sports'],
          highlights: ['Seminyak Beach', 'Sunset views', 'Beachfront dining'],
          included: ['2 nights accommodation', 'Daily breakfast', 'Airport transfers', 'Beach activities']
        },
        {
          id: 2,
          name: 'Culture & Adventure',
          duration: 'medium',
          days: 5,
          image: '/Destination/bali2.jpg',
          price: 65000,
          activities: ['Temple visits', 'Rice terrace trekking', 'Water sports', 'Cooking class', 'Island hopping'],
          highlights: ['Tanah Lot Temple', 'Ubud culture', 'Tegallalang Rice Fields', 'Gili Islands'],
          included: ['4 nights accommodation', 'Daily breakfast', 'All airport/hotel transfers', 'Guided tours', 'Water sports', 'Cooking class']
        },
        {
          id: 3,
          name: 'Grand Bali Explorer',
          duration: 'long',
          days: 8,
          image: '/Destination/bali3.jpg',
          price: 120000,
          activities: ['Mountain trekking', 'Temple hopping', 'Master cooking class', 'Spa treatments', 'Island expeditions', 'Diving adventures'],
          highlights: ['Mount Batur sunrise', 'All major temples', 'Underwater exploration', 'Luxury spa experiences'],
          included: ['7 nights 4-star accommodation', 'Daily breakfast & dinners', 'All transfers & guides', 'Adventure activities', 'Spa treatments', 'Professional diving certification', 'Yacht cruise']
        }
      ]
    },
    {
      id: 2,
      name: 'Paris, France',
      tagline: 'The City of Love and Lights',
      description: 'Explore the romantic streets of Paris, from the Eiffel Tower to world-class museums and charming cafés.',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 512,
      latitude: 48.8566,
      longitude: 2.3522,
      price: 95000,
      region: 'Europe',
      type: 'romantic',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2625.003326293834!2d2.295!3d48.8566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sParis%2C%20France!5e0!3m2!1sen!2sus!4v1648000000000',
      itinerary: [
        { day: 1, title: 'Arrival & City Exploration', activities: ['Arrive at Charles de Gaulle', 'Check-in luxury hotel', 'Walk along the Seine', 'Dinner in Latin Quarter'] },
        { day: 2, title: 'Iconic Landmarks', activities: ['Eiffel Tower visit', 'Champs-Élysées shopping', 'Arc de Triomphe', 'Seine river cruise'] },
        { day: 3, title: 'Museums & Culture', activities: ['Louvre Museum', 'Impressionist art tour', 'Palace of Versailles', 'Fine dining experience'] }
      ],
      packages: [
        {
          id: 1, name: 'Paris Escape', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=500&fit=crop',
          duration: 'short', days: 3, price: 78000, activities: ['Eiffel Tower', 'Museums', 'Seine cruise'], highlights: ['Iconic monuments', 'Cultural museums', 'Romantic atmosphere'], included: ['3 nights hotel', 'Meals', 'Tour guide', 'Museum tickets']
        },
        { id: 2, name: 'Paris Romance', duration: 'medium', days: 5, price: 145000, image: '/Destination/paris2.jpg', activities: ['Palace visits', 'Shopping', 'Wine tasting', 'Seine dinner'], highlights: ['Versailles', 'Shopping district', 'Wine region', 'Fine dining'], included: ['4 nights hotel', 'All meals', 'Private guide', 'Wine tour'] }
      ]
    },
    {
      id: 3,
      name: 'Varanasi, India',
      tagline: 'Ancient spiritual culture and sacred rituals',
      description: 'Discover the spiritual heart of India at Varanasi, with ancient temples, sacred ghats, and spiritual ceremonies.',
      image: 'https://images.unsplash.com/photo-1567139664635-d5d9fbf1ea08?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 445,
      latitude: 25.3176,
      longitude: 82.9739,
      price: 32000,
      region: 'North India',
      category: 'Cultural',
      type: 'cultural',
      duration: 'long',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.8699815502497!2d82.9739!3d25.3176!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e327a5b7e7f39%3A0x95e1d78b3fdf6f7d!2sVaranasi%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sus!4v1648000000000',
      itinerary: [
        { day: 1, title: 'Spiritual Awakening', activities: ['Arrive in Varanasi', 'Check-in spiritual retreat', 'Sunset Aarti ceremony', 'Evening meditation'] },
        { day: 2, title: 'Temple Tour', activities: ['Early morning Ganga ritual', 'Kashi Vishwanath Temple', 'Dashashwamedh Ghat', 'Yoga session'] },
        { day: 3, title: 'Cultural Immersion', activities: ['Visit Sarnath', 'Buddhist temple exploration', 'Silk weaving workshop', 'Traditional Ayurveda'] },
        { day: 4, title: 'Deeper Spirituality', activities: ['Meditation retreat', 'Vedic chanting', 'Astrology consultation', 'Healing massage'] }
      ],
      packages: [
        { id: 1, name: 'Spiritual Retreat', image: '/Destination/varanasi.jpg', duration: 'short', days: 3, price: 18000, activities: ['Temple visits', 'Aarti ceremony', 'Yoga'], highlights: ['Ghat experience', 'Temples', 'Spirituality'], included: ['3 nights guesthouse', 'Meals', 'Guide'] },
        { id: 2, name: 'Temple & Culture', image: '/Destination/varanasi2.jpg', duration: 'long', days: 5, price: 42000, activities: ['Extensive tours', 'Meditation', 'Workshops'], highlights: ['All temples', 'Meditation classes', 'Cultural shows'], included: ['4 nights ashram', 'All meals', 'Expert guides', 'Yoga classes'] }
      ]
    },
    {
      id: 4,
      name: 'Maldives',
      tagline: 'Luxury overwater bungalows and coral reefs',
      description: 'Indulge in ultimate luxury at the Maldives with crystal-clear waters, pristine beaches, and world-class resorts.',
      image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 387,
      latitude: 3.2028,
      longitude: 73.2207,
      price: 145000,
      region: 'Asia',
      category: 'Beach',
      type: 'luxury',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d250568.4988989!2d73.22078!3d3.2028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b1fa4bfd5e9d5a5%3A0xd7e1b1f1b1f1b1f1!2sMaldives!5e0!3m2!1sen!2sus!4v1648000000000',
      itinerary: [
        { day: 1, title: 'Arrival in Paradise', activities: ['Seaplane transfer', 'Private villa check-in', 'Sunset in infinity pool', 'Welcome dinner'] },
        { day: 2, title: 'Underwater Exploration', activities: ['Scuba diving lessons', 'Coral reef exploration', 'Marine life encounters', 'Sunset dolphin cruise'] },
        { day: 3, title: 'Water Sports & Relaxation', activities: ['Catamaran sailing', 'Snorkeling adventure', 'Spa treatments', 'Beach BBQ'] },
        { day: 4, title: 'Island Hopping', activities: ['Local island tour', 'Fish market visit', 'Water sports activities', 'Gourmet dinner'] }
      ],
      packages: [
        { id: 1, name: 'Island Paradise', image: '/Destination/maldives.jpg', duration: 'short', days: 3, price: 125000, activities: ['Diving', 'Snorkeling', 'Spa'], highlights: ['Overwater villas', 'Diving sites', 'Luxury spa'], included: ['3 nights water villa', 'All meals', 'Diving gear', 'Spa access'] },
        { id: 2, name: 'Ultimate Luxury', image: '/Destination/maldives2.jpg', duration: 'medium', days: 5, price: 245000, activities: ['Yacht cruise', 'Premium diving', 'Spa retreats', 'Gourmet dining'], highlights: ['Presidential villa', 'Private yacht', 'Michelin chef', 'Spa suite'], included: ['4 nights presidential villa', 'All meals & drinks', 'Private yacht', 'Chef services', 'Full spa'] }
      ]
    },
    {
      id: 5,
      name: 'Tokyo, Japan',
      tagline: 'Electric energy meets traditional temples',
      description: 'Experience the perfect blend of modern technology and ancient traditions in the vibrant capital of Japan.',
      image: 'https://images.unsplash.com/photo-1540959375944-7049f642d455?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 298,
      latitude: 35.6762,
      longitude: 139.6503,
      price: 85000,
      region: 'Asia',
      category: 'Cultural',
      type: 'cultural',
      duration: 'medium',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d51913.33000000001!2d139.6503!3d35.6762!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x74406ec49640a5d1%3A0x7f10ddb6547d440!2sTokyo!5e0!3m2!1sen!2sus!4v1648000000000',
      itinerary: [
        { day: 1, title: 'Tokyo Arrival', activities: ['Narita Airport arrival', 'Shinjuku check-in', 'Shibuya Crossing exploration', 'Dinner in Roppongi'] },
        { day: 2, title: 'Temple & Tradition', activities: ['Senso-ji Temple visit', 'Harajuku fashion district', 'Meiji Shrine', 'Tea ceremony experience'] },
        { day: 3, title: 'Modern Tokyo', activities: ['Tokyo Skytree', 'Akihabara tech district', 'Odaiba entertainment', 'Robot restaurant show'] },
        { day: 4, title: 'Culinary Journey', activities: ['Tsukiji fish market', 'Michelin sushi restaurant', 'Ramen cooking class', 'Sake tasting'] }
      ],
      packages: [
        { id: 1, name: 'Tokyo Classic', image: '/Destination/tokyo.jpg', duration: 'short', days: 3, price: 68000, activities: ['Temple visit', 'Shopping', 'Dining'], highlights: ['Temples', 'Modern district', 'Local food'], included: ['3 nights hotel', 'Meals', 'Guide', 'Transport card'] },
        { id: 2, name: 'Tokyo Culture Deep Dive', image: '/Destination/tokyo2.jpg', duration: 'medium', days: 5, price: 128000, activities: ['Multiple temples', 'Cooking classes', 'Tea ceremony', 'Karaoke'], highlights: ['Traditional experiences', 'Culinary tours', 'Tea ceremony', 'Night culture'], included: ['4 nights 4-star hotel', 'All meals', 'Expert guides', 'Classes'] }
      ]
    },
    {
      id: 6,
      name: 'Barcelona, Spain',
      tagline: 'Gaudí architecture and Mediterranean beaches',
      description: 'Discover the artistic wonder of Barcelona, from Gaudí masterpieces to vibrant beaches and tapas culture.',
      image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 523,
      latitude: 41.3851,
      longitude: 2.1734,
      price: 78000,
      region: 'Europe',
      category: 'Beach',
      type: 'cultural',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d365574.66899435003!2d2.1734!3d41.3851!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a4a251b70bd6f1%3A0x40e6162de3285f1d!2sBarcelona!5e0!3m2!1sen!2sus!4v1648000000000',
      itinerary: [
        { day: 1, title: 'Barcelona Arrival', activities: ['El Prat airport arrival', 'Gothic Quarter exploration', 'La Rambla walk', 'Seafood dinner'] },
        { day: 2, title: 'Gaudí Architecture', activities: ['Sagrada Familia', 'Park Güell', 'Casa Batlló', 'Architecture tour'] },
        { day: 3, title: 'Beach & Nightlife', activities: ['Barceloneta Beach', 'Mediterranean swim', 'Olympic Park', 'Flamenco show'] }
      ],
      packages: [
        { id: 1, name: 'Gaudí Explorer', image: '/Destination/barcelona.jpg', duration: 'short', days: 3, price: 62000, activities: ['Architecture tour', 'Beach', 'Gothic quarter'], highlights: ['Sagrada Familia', 'Parks', 'Beach culture'], included: ['3 nights hotel', 'Meals', 'Tour guide', 'Architecture tickets'] },
        { id: 2, name: 'Barcelona Culture & Beach', image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&h=500&fit=crop', duration: 'medium', days: 5, price: 118000, activities: ['Multiple cultural tours', 'Beach days', 'Cooking class', 'Flamenco show'], highlights: ['All major sites', 'Beach resort', 'Cooking experience', 'Nightlife'], included: ['4 nights 4-star hotel', 'All meals', 'Expert guides', 'Cultural packages'] }
      ]
    },
    {
      id: 7,
      name: 'Swiss Alps',
      tagline: 'Majestic mountains and charming villages',
      description: 'Experience breathtaking alpine scenery, world-class skiing, and charming Swiss villages.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 412,
      latitude: 46.8182,
      longitude: 8.2275,
      price: 2200,
      region: 'Europe',
      type: 'adventure',
      duration: 'long',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d868664.4405394697!2d8.2275!3d46.8182!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478f3c6b3f3f3f3f%3A0x3f3f3f3f3f3f3f3f!2sSwiss%20Alps!5e0!3m2!1sen!2sus!4v1648000000000',
      itinerary: [
        {
          day: 1,
          title: 'Alpine Village Arrival',
          activities: ['Zurich airport arrival', 'Transfer to Zermatt', 'Mountain village exploration', 'Alpine dinner']
        },
        {
          day: 2,
          title: 'Mountain Adventure',
          activities: ['Matterhorn cable car', 'High altitude hiking', 'Mountain lakes', 'Mountain chalet lunch']
        },
        {
          day: 3,
          title: 'Adventure Activities',
          activities: ['Glacier trekking', 'Mountain biking', 'Rock climbing', 'Sunset viewing']
        },
        {
          day: 4,
          title: 'Interlaken Experience',
          activities: ['Paragliding', 'Interlaken town', 'Swiss chocolate factory', 'Rhine falls visit']
        }
      ],
      packages: [
        {
          id: 1, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=500&fit=crop',
          name: 'Alpine Adventure', duration: 'short', days: 3, price: 85000, activities: ['Skiing', 'Hiking', 'Mountain views'], highlights: ['Peaks', 'Hiking trails', 'Mountain lodges'], included: ['3 nights lodge', 'Meals', 'Guide']
        },
        { id: 2, name: 'Alpine Explorer', image: '/Destination/swiss.jpg', duration: 'long', days: 7, price: 195000, activities: ['Hiking', 'Skiing', 'Glacier trek', 'Rock climbing'], highlights: ['All peaks', 'Glacier', 'Mountain camps'], included: ['6 nights resort', 'All meals', 'Expert guide'] }
      ]
    },
    {
      id: 8,
      name: 'Santorini, Greece',
      tagline: 'White-washed villages on cliff-top islands',
      description: 'Escape to the romantic beauty of Santorini with stunning sunsets, whitewashed villages, and crystal blue seas.',
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 667,
      latitude: 36.3932,
      longitude: 25.4615,
      price: 1900,
      region: 'Europe',
      type: 'romantic',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58984.87543862648!2d25.4615!3d36.3932!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14995f6db6b8b8b1%3A0x58d6d6d6d6d6d6d6!2sSantorini!5e0!3m2!1sen!2sus!4v1648000000000',
      itinerary: [
        {
          day: 1,
          title: 'Santorini Escape',
          activities: ['Ferry arrival', 'Oia village exploration', 'Sunset with champagne', 'Sunset dinner']
        },
        {
          day: 2,
          title: 'Volcano Adventure',
          activities: ['Volcano boat tour', 'Hot springs swimming', 'Akrotiri archaeological site', 'Wine tasting']
        },
        {
          day: 3,
          title: 'Beach & Relaxation',
          activities: ['Red beach visit', 'Black sand beach', 'Swimming', 'Spa treatments']
        }
      ],
      packages: [
        {
          id: 1, name: 'Santorini Escape', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&h=500&fit=crop',
          duration: 'short', days: 3, price: 88000, activities: ['Sunset viewing', 'Beach', 'Wine tasting'], highlights: ['Caldera view', 'White villages', 'Local wine'], included: ['3 nights hotel', 'Meals', 'Wine tour']
        },
        { id: 2, name: 'Romantic Santorini', image: '/Destination/greece.jpg', duration: 'medium', days: 5, price: 165000, activities: ['Villa stays', 'Volcano tour', 'Island hopping', 'Spa treatments'], highlights: ['Luxury villas', 'Volcano adventure', 'Spa resort', 'Private yacht'], included: ['4 nights luxury hotel', 'All meals', 'Tours', 'Spa packages'] }
      ]
    },
    {
      id: 9,
      name: 'Bangkok, Thailand',
      tagline: 'Ancient temples and vibrant street food',
      description: 'Immerse yourself in Bangkok\'s energy with ornate temples, bustling markets, and world-renowned street food.',
      image: 'https://images.unsplash.com/photo-1508684278090-8f53b6b7f307?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 445,
      latitude: 13.7563,
      longitude: 100.5018,
      price: 1000,
      region: 'Asia',
      type: 'cultural',
      duration: 'medium',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d388620.80701889265!2d100.5018!3d13.7563!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x311d612a35531f0f%3A0x9120424a2b241ec0!2sBangkok%2C%20Thailand!5e0!3m2!1sen!2sus!4v1648000000000',
      itinerary: [
        {
          day: 1,
          title: 'Bangkok Arrival',
          activities: ['Suvarnabhumi airport', 'Hotel check-in', 'Night market exploration', 'Street food tasting']
        },
        {
          day: 2,
          title: 'Temple Tour',
          activities: ['Wat Phra Keow', 'Grand Palace', 'Reclining Buddha', 'River transport']
        },
        {
          day: 3,
          title: 'Market & Culture',
          activities: ['Floating markets', 'Damnoen Saduak experience', 'Local cooking class', 'Muay Thai show']
        },
        {
          day: 4,
          title: 'Modern Bangkok',
          activities: ['Skytrain experience', 'Shopping malls', 'Rooftop bars', 'Tuk-tuk tour']
        }
      ],
      packages: [
        { id: 1, name: 'Bangkok Explorer', image: '/Destination/bangkok1.jpg', duration: 'short', days: 3, price: 45000, activities: ['Temple tours', 'Market visits', 'Street food'], highlights: ['Buddhist temples', 'Night markets', 'Street culture'], included: ['3 nights hotel', 'Meals', 'LocalGuide'] },
        { id: 2, name: 'Bangkok Culture', duration: 'medium', image: '/Destination/bangkok2.jpg', days: 5, price: 95000, activities: ['Multiple temples', 'Cooking class', 'Island tours', 'Muay Thai'], highlights: ['Grand Palace', 'Cooking experience', 'Adjacent islands', 'Boxing show'], included: ['4 nights 4-star hotel', 'All meals', 'Classes', 'Tours'] }
      ]
    },
    {
      id: 10,
      name: 'Dubai, UAE',
      tagline: 'Futuristic skyscrapers and desert luxury',
      description: 'Experience ultra-modern luxury in Dubai with iconic skyscrapers, pristine beaches, and world-class shopping.',
      image: 'https://images.unsplash.com/photo-1512453908905-ee8dd02e5d0f?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 534,
      latitude: 25.2048,
      longitude: 55.2708,
      price: 2500,
      region: 'Asia',
      type: 'luxury',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d229010.55676920348!2d55.2708!3d25.2048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9375b%3A0xbde66b5ff1c4f8d5!2sDubai!5e0!3m2!1sen!2sus!4v1648000000000',
      itinerary: [
        {
          day: 1,
          title: 'Dubai Arrival',
          activities: ['Dubai International Airport', 'Burj Khalifa check-in', 'Dubai Mall exploration', 'Luxury dinner']
        },
        {
          day: 2,
          title: 'Desert Adventure',
          activities: ['Desert safari', 'Camel riding', 'Traditional BBQ', 'Falconry experience']
        },
        {
          day: 3,
          title: 'Beach & Water',
          activities: ['Jumeirah Beach', 'Burj Al Arab view', 'Jet ski', 'Beach club']
        },
        {
          day: 4,
          title: 'Shopping & Entertainment',
          activities: ['Gold Souk', 'Fashion shopping', 'Yacht cruise', 'Michelin restaurant']
        }
      ],
      packages: [
        { id: 1, name: 'Dubai Highlights', image: '/Destination/dubai.jpg', duration: 'short', days: 3, price: 125000, activities: ['Burj Khalifa', 'Desert safari', 'Beach'], highlights: ['Iconic tower', 'Desert experience', 'Beach clubs'], included: ['3 nights 4-star hotel', 'Meals', 'Safari', 'Tours'] },
        { id: 2, name: 'Luxury Dubai', image: '/Destination/dubai2.jpg', duration: 'medium', days: 5, price: 235000, activities: ['Premium hotels', 'Yacht cruise', 'Shopping', 'Fine dining'], highlights: ['Luxury resorts', 'Private yacht', 'Gold markets', 'Michelin restaurants'], included: ['4 nights 5-star hotel', 'All meals & drinks', 'Yacht cruise', 'Shopping guide'] }
      ]
    },
    {
      id: 11,
      name: 'New Zealand',
      tagline: 'Adventure and nature in stunning landscapes',
      description: 'Discover breathtaking natural wonders in New Zealand, from mountains to fiords and adventure activities.',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 389,
      latitude: -41.2865,
      longitude: 172.9988,
      price: 1700,
      region: 'Asia',
      type: 'adventure',
      duration: 'long',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7272.743396500029!2d172.9988!3d-41.2865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d71fb4ccc7d3eef%3A0x500ef6143a29220!2sNew%20Zealand!5e0!3m2!1sen!2sus!4v1648000000000',
      itinerary: [
        {
          day: 1,
          title: 'Auckland Arrival',
          activities: ['Auckland airport', 'Sky Tower visit', 'City exploration', 'Harbourside dinner']
        },
        {
          day: 2,
          title: 'Rotorua Adventure',
          activities: ['Geothermal spa', 'Māori cultural experience', 'Glowworm caves', 'Hot springs']
        },
        {
          day: 3,
          title: 'Hobbiton Tour',
          activities: ['Lord of the Rings filming location', 'Matamata tour', 'Hobbit holes', 'Green dragon']
        },
        {
          day: 4,
          title: 'Adventure Activities',
          activities: ['Bungee jumping', 'Jet boating', 'Hiking trails', 'Mountain scenery']
        },
        {
          day: 5,
          title: 'Fiordland Exploration',
          activities: ['Milford Sound cruise', 'Waterfall viewing', 'Wildlife watching', 'Glacier viewing']
        }
      ],
      packages: [
        { id: 1, name: 'NZ Adventure', image: '/Destination/newz.jpg', duration: 'medium', days: 7, price: 185000, activities: ['Adventure sports', 'Scenic tours', 'Cultural visits'], highlights: ['Bungee jumping', 'Scenic routes', 'Māori culture'], included: ['6 nights resort', 'All meals', 'Guide', 'Adventure gear'] },
        { id: 2, name: 'NZ Explorer Deluxe', image: '/Destination/newz2.jpg', duration: 'long', days: 10, price: 285000, activities: ['Helicopter tours', 'Premium experiences', 'Multiple regions'], highlights: ['Aerial views', 'Luxury lodges', 'Private guides'], included: ['9 nights premium hotel', 'All meals & drinks', 'Helicopter tours', 'Private guide'] }
      ]
    },
    {
      id: 12,
      name: 'Venice, Italy',
      tagline: 'Romantic canals and renaissance art',
      description: 'Experience the romance of Venice with its historic canals, Renaissance art, and charming piazzas.',
      image: 'https://images.unsplash.com/photo-1514891286974-8d03bb39891d?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 612,
      latitude: 45.4408,
      longitude: 12.3155,
      price: 1850,
      region: 'Europe',
      type: 'romantic',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2801.287169891476!2d12.3155!3d45.4408!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x477eb1daf3d471d5%3A0x460d63aa02abe70!2sVenice!5e0!3m2!1sen!2sus!4v1648000000000',
      itinerary: [
        {
          day: 1,
          title: 'Venice Arrival',
          activities: ['Marco Polo airport arrival', 'Gondola transfer', 'St. Mark\'s Basilica', 'Piazza San Marco']
        },
        {
          day: 2,
          title: 'Art & Culture',
          activities: ['Doge\'s Palace', 'Venice museum tour', 'Rialto Bridge', 'Grand Canal cruise']
        },
        {
          day: 3,
          title: 'Island Hopping',
          activities: ['Burano island', 'Murano glass factory', 'Local fishing villages', 'Island lunch']
        }
      ],
      packages: [
        { id: 1, name: 'Venice Romantic', image: '/Destination/italy.jpg', duration: 'short', days: 3, price: 82000, activities: ['Gondola rides', 'Museum tours', 'Dining'], highlights: ['Canal rides', 'Renaissance art', 'Fine dining'], included: ['3 nights hotel', 'Meals', 'Gondola tour'] },
        { id: 2, name: 'Venice Classic', image: '/Destination/italy2.jpg', duration: 'medium', days: 5, price: 155000, activities: ['Extended gondola tours', 'Island hopping', 'Spa', 'Private meals'], highlights: ['Multiple islands', 'Luxury gondola', 'Spa treatments', 'Gourmet cuisine'], included: ['4 nights 5-star hotel', 'All meals', 'Private gondola', 'Spa packages'] }
      ]
    },
    {
      id: 13,
      name: 'Bora Bora, French Polynesia',
      tagline: 'Turquoise lagoons and exclusive overwater resorts',
      description: 'Paradise awaits in Bora Bora with pristine turquoise waters, world-class diving, and luxury overwater bungalows.',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 276,
      latitude: -16.4833,
      longitude: -151.7417,
      price: 3500,
      region: 'Asia',
      type: 'luxury',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15181.08!2d-151.7417!3d-16.4833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6f723a8d8e1eee1d%3A0x500ef6143a29220!2sBora%20Bora!5e0!3m2!1sen!2sus!4v1648000000000',
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Paradise',
          activities: ['Tahiti airport transfer', 'Inter-island flight', 'Overwater villa arrival', 'Sunset reception']
        },
        {
          day: 2,
          title: 'Water Activities',
          activities: ['Lagoon snorkeling', 'Shark & ray feeding', 'Coral garden tour', 'Paddleboarding']
        },
        {
          day: 3,
          title: 'Island Adventure',
          activities: ['Mount Otemanu hike', 'Local village tour', 'Tropical fish market', 'Beach barbecue']
        }
      ],
      packages: [
        {
          id: 1, name: 'Bora Bora Paradise', image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&h=500&fit=crop',
          duration: 'short', days: 3, price: 155000, activities: ['Snorkeling', 'Island tours', 'Beach relaxation'], highlights: ['Overwater villa', 'Coral reefs', 'Turquoise water'], included: ['3 nights water villa', 'Meals', 'Snorkel tour']
        },
        { id: 2, name: 'Bora Bora Luxury', image: '/Destination/bora.jpg', duration: 'medium', days: 5, price: 285000, activities: ['Diving', 'Yacht cruise', 'Spa', 'Gourmet dining'], highlights: ['Diving certification', 'Private yacht', 'Spa retreat', 'Michelin chef'], included: ['4 nights luxury villa', 'All meals & drinks', 'Yacht cruise', 'Diving lessons', 'Spa'] }
      ]
    },
    {
      id: 14,
      name: 'Iceland',
      tagline: 'Land of fire and ice with otherworldly landscapes',
      description: 'Witness Iceland\'s dramatic natural wonders: waterfalls, glaciers, hot springs, and the Northern Lights.',
      image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 445,
      latitude: 64.9631,
      longitude: -19.0208,
      price: 2100,
      region: 'Europe',
      type: 'adventure',
      duration: 'long',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1837857.5373420024!2d-19.0208!3d64.9631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc7a7b6d0d0d0d0d%3A0x500ef6143a29220!2sIceland!5e0!3m2!1sen!2sus!4v1648000000000',
      itinerary: [
        {
          day: 1,
          title: 'Reykjavik Arrival',
          activities: ['Keflavik airport arrival', 'Blue Lagoon soak', 'Reykjavik city tour', 'Traditional Icelandic dinner']
        },
        {
          day: 2,
          title: 'Golden Circle Route',
          activities: ['Þingvellir National Park', 'Geysir geyser', 'Gullfoss waterfall', 'Adventure hiking']
        },
        {
          day: 3,
          title: 'Glacier & Ice',
          activities: ['Vatnajökull glacier trekking', 'Ice cave exploration', 'Glacier hiking', 'Mountain photography']
        },
        {
          day: 4,
          title: 'Waterfall & Canyon',
          activities: ['Skógafoss waterfall', 'Seljalandsfoss', 'Canyon exploration', 'Hot spring bathing']
        },
        {
          day: 5,
          title: 'Northern Lights Hunt',
          activities: ['Aurora hunting tour', 'Star photography', 'Midnight sun', 'Arctic camping']
        }
      ],
      packages: [
        { id: 1, name: 'Iceland Adventure', duration: 'long', image: '/Destination/iceland.jpg', days: 6, price: 145000, activities: ['Golden Circle', 'Glacier trek', 'Blue Lagoon'], highlights: ['Nature wonders', 'Glacier experience', 'Hot springs'], included: ['5 nights lodge', 'Meals', 'Guide', 'Activities'] },
        { id: 2, name: 'Iceland Complete', image: '/Destination/iceland2.jpg', duration: 'long', days: 8, price: 225000, activities: ['Northern Lights', 'Ice cave tour', 'Premium lodges', 'Helicopter tour'], highlights: ['Aurora viewing', 'Ice exploration', 'Luxury stays', 'Aerial views'], included: ['7 nights premium hotel', 'All meals', 'Expert guide', 'Helicopter tour'] }
      ]
    },
    {
      id: 15,
      name: 'Marrakech, Morocco',
      tagline: 'Ancient medinas and desert oasis adventure',
      description: 'Immerse yourself in Marrakech\'s exotic culture with vibrant markets, historic palaces, and Sahara desert adventures.',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 398,
      latitude: 31.6295,
      longitude: -8.0088,
      price: 950,
      region: 'Europe',
      type: 'cultural',
      duration: 'medium',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106568.69405893335!2d-8.0088!3d31.6295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdafee6135da51517%3A0x20bfd3e91e8d5c1!2sMarrakech!5e0!3m2!1sen!2sus!4v1648000000000',
      itinerary: [
        {
          day: 1,
          title: 'Marrakech Medina',
          activities: ['Menara airport arrival', 'Medina exploration', 'Jemaa el-Fnaa square', 'Traditional tajine dinner']
        },
        {
          day: 2,
          title: 'Desert Adventure',
          activities: ['Agafay desert safari', 'Camel trekking', 'Berber camp', 'Traditional mint tea']
        },
        {
          day: 3,
          title: 'Palace & Garden',
          activities: ['Bahia Palace', 'Koutoubia Mosque', 'Majorelle Garden', 'Souk shopping']
        },
        {
          day: 4,
          title: 'Atlas Mountains',
          activities: ['Mountain trekking', 'Berber village visit', 'Local market', 'Valley photography']
        }
      ],
      packages: [
        { id: 1, name: 'Marrakech Culture', image: '/Destination/morocco.jpg', duration: 'medium', days: 4, price: 68000, activities: ['Medina tour', 'Desert safari', 'Palace visit'], highlights: ['Old medina', 'Desert experience', 'Historic palaces'], included: ['3 nights riad', 'Meals', 'Guide', 'Safari'] },
        { id: 2, name: 'Marrakech Luxury', image: '/Destination/morocco2.jpg', duration: 'long', days: 6, price: 125000, activities: ['Multiple day tours', 'Mountain trek', 'Cooking class', 'Hammam spa'], highlights: ['Atlas mountains', 'Cooking experience', 'Spa treatments', 'Berber villages'], included: ['5 nights luxury riad', 'All meals', 'Expert guide', 'Classes', 'Spa'] }
      ]
    },
    {
      id: 16,
      name: 'Kerala Backwaters, India',
      tagline: 'Serene canals and lush greenery',
      description: 'Cruise through Kerala\'s famous backwaters, surrounded by palm trees, rice paddies, and traditional villages.',
      image: 'https://images.unsplash.com/photo-1505951525140-973dd37b0c12?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 329,
      latitude: 9.999388,
      longitude: 76.388951,
      price: 35000,
      region: 'South India',
      category: 'Beach',
      type: 'relaxation',
      duration: 'medium',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.123456789!2d76.388951!3d9.999388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b07c7c7c7c7c7c7%3A0x123456789abcdef!2sKerala%20Backwaters!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Arrival & Houseboat Check‑in', activities: ['Land at Kochi airport', 'Transfer to Alleppey', 'Board traditional houseboat', 'Sunset cruise through canals'] },
        { day: 2, title: 'Village Life & Spices', activities: ['Visit canoe village', 'Explore spice plantations', 'Local cooking demonstration', 'Evening cultural show'] },
        { day: 3, title: 'Backwater Exploration', activities: ['Morning yoga on deck', 'Bird watching', 'Lunch on board', 'Relaxation by the water'] }
      ],
      packages: [
        {
          id: 1,
          name: 'Backwater Escape',
          duration: 'short',
          days: 2,
          image: '/Destination/kerala1.jpg',
          price: 20000,
          activities: ['Houseboat cruise', 'Village visits', 'Sunset viewing', 'Traditional meals'],
          highlights: ['Houseboat experience', 'Dal Lake like scenery', 'Village culture', 'Sunset cruises'],
          included: ['1-2 night houseboat stay', 'All meals on board', 'Guided tours', 'Village visits']
        },
        {
          id: 2,
          name: 'Spices & Culture',
          image: '/Destination/kerala2.jpg',
          duration: 'medium',
          days: 4,
          price: 55000,
          activities: ['Luxury houseboat', 'Spice plantation tours', 'Cooking classes', 'Village homestays', 'Canoe rides'],
          highlights: ['Premium houseboats', 'Spice farms tour', 'Traditional cooking', 'Backwater villages', 'Martial arts show'],
          included: ['3 nights houseboat', 'All meals', 'Spice farm tour', 'Cooking classes', 'Cultural performances']
        },
        {
          id: 3,
          name: 'Kerala Complete',
          duration: 'long',
          days: 6,
          image: '/Destination/kerala3.jpg',
          price: 98000,
          activities: ['Multiple houseboats', 'Beach days', 'Ayurveda spa', 'Trekking', 'Tea gardens', 'Wildlife tours'],
          highlights: ['Luxury houseboat experience', 'Tea & spice gardens', 'Ayurveda treatments', 'Wildlife sanctuaries', 'Beaches'],
          included: ['5 nights accommodation', 'All meals', 'Spa packages', 'Garden tours', 'Wildlife tours', 'Beach activities']
        }
      ]
    },
    {
      id: 17,
      name: 'Goa, India',
      tagline: 'Beaches, nightlife, and Portuguese charm',
      description: 'Enjoy Goa\'s sun‑kissed beaches, vibrant markets, and lively beach parties along the Arabian Sea.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 789,
      latitude: 15.2993,
      longitude: 74.1240,
      price: 35000,
      region: 'South India',
      category: 'Beach',
      type: 'relaxation',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d307432.123456789!2d74.1240!3d15.2993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb5cffc1c1c1c1c%3A0xabcdef1234567890!2sGoa!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Beach Day', activities: ['Arrive at Goa airport', 'Relax on Calangute Beach', 'Water sports', 'Sunset cruise'] },
        { day: 2, title: 'Heritage & Markets', activities: ['Visit Old Goa churches', 'Local flea market', 'Portuguese lunch', 'Evening beach party'] },
        { day: 3, title: 'National Park', activities: ['Day trip to Bhagwan Mahavir Sanctuary', 'Spice plantation tour', 'Riverboat ride'] }
      ],
      packages: [
        {
          id: 1,
          name: 'Beach Relaxation',
          duration: 'short',
          image: '/Destination/goa1.jpg',
          days: 2,
          price: 18000,
          activities: ['Beach lounging', 'Water sports', 'Sunset views', 'Beach shack dining'],
          highlights: ['Calangute Beach', 'Sunset experience', 'Water sports', 'Local beach culture'],
          included: ['2 nights accommodation', 'Daily breakfast', 'Beach activities', 'Sunset cruise discount']
        },
        {
          id: 2,
          name: 'Beach & Heritage Mix',
          duration: 'medium',
          image: '/Destination/goa2.jpg',
          days: 4,
          price: 48000,
          activities: ['Beach days', 'Heritage tours', 'Spice plantation visit', 'Water sports', 'Nightlife'],
          highlights: ['Multiple beaches', 'Old Goa temples', 'Spice farms', 'Beach parties', 'Local markets'],
          included: ['3 nights accommodation', 'Daily breakfast & lunch', 'Guided heritage tour', 'Spice plantation visit', 'Water sports package']
        },
        {
          id: 3,
          name: 'Complete Goan Experience',
          duration: 'long',
          image: '/Destination/goa3.jpg',
          days: 6,
          price: 88000,
          activities: ['Luxury beach time', 'Diving & snorkeling', 'Island hopping', 'Adventure sports', 'Ayurveda spa', 'Nightlife VIP', 'Cooking class'],
          highlights: ['Island adventures', 'Underwater exploration', 'Spa treatments', 'Premium nightclubs', 'Traditional cooking'],
          included: ['5 nights 4-star accommodation', 'All meals', 'Diving certification', 'Island tours', 'Spa packages', 'Nightlife packages', 'Cooking classes']
        }
      ]
    },
    {
      id: 18,
      name: 'Madurai, India',
      tagline: 'Temple city of Tamil Nadu',
      description: 'Visit the majestic Meenakshi Amman Temple and explore the rich Dravidian architecture and culture.',
      image: 'https://images.unsplash.com/photo-1581284157251-6023a0c7a876?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 512,
      latitude: 9.9252,
      longitude: 78.1198,
      price: 600,
      region: 'Asia',
      type: 'cultural',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d388854.123456789!2d78.1198!3d9.9252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c0c0c0c0c0c0%3A0x1234567890abcdef!2sMadurai!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Temple Visit', activities: ['Arrive Madurai airport', 'Check‑in hotel', 'Explore Meenakshi Temple', 'Evening cultural dance'] },
        { day: 2, title: 'Local Culture', activities: ['Thirumalai Nayak Palace', 'Gandhi Museum', 'Street food tour', 'Boat ride on Vaigai River'] }
      ],
      packages: [
        { id: 1, name: 'Madurai Tour', image: '/Destination/madurai1.jpg', duration: 'short', days: 2, price: 22000, activities: ['Temple visit', 'Palace tour', 'Cultural dance'], highlights: ['Meenakshi Temple', 'Palace', 'Local culture'], included: ['2 nights hotel', 'Meals', 'Guide'] },
        { id: 2, name: 'Madurai Extended', image: '/Destination/madurai2.jpg', duration: 'medium', days: 4, price: 58000, activities: ['Multiple temples', 'Museum visits', 'Food tour', 'River tour'], highlights: ['All major temples', 'Cultural experiences', 'Local cuisine'], included: ['3 nights hotel', 'All meals', 'Guide', 'Tours'] }
      ]
    },
    {
      id: 19,
      name: 'Mysore, India',
      tagline: 'City of palaces and sandalwood',
      description: 'Explore the royal Mysore Palace, vibrant bazaars, and serene Chamundi Hills in Karnataka.',
      image: 'https://images.unsplash.com/photo-1570752249352-7c011285b3fe?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 438,
      latitude: 12.2958,
      longitude: 76.6394,
      price: 650,
      region: 'Asia',
      type: 'cultural',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d274245.123456789!2d76.6394!3d12.2958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba9a9a9a9a9a9a9%3A0xabcdefabcdefabcd!2sMysore!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Palace & Culture', activities: ['Visit Mysore Palace', 'Stroll through Devaraja Market', 'Evening light show at palace'] },
        { day: 2, title: 'Hills & Relaxation', activities: ['Chamundi Hills drive', 'Nandi Bull statue', 'St. Philomena\'s Cathedral', 'Yoga session at hotel'] }
      ],
      packages: [
        { id: 1, name: 'Mysore Palace Tour', image: '/Destination/mysore1.jpg', duration: 'short', days: 2, price: 20000, activities: ['Palace tour', 'Market visit', 'Light show'], highlights: ['Mysore Palace', 'Market shopping', 'Evening show'], included: ['2 nights hotel', 'Meals', 'Guide'] },
        { id: 2, name: 'Mysore Extended', image: '/Destination/mysore2.jpg', duration: 'medium', days: 4, price: 55000, activities: ['Palace tours', 'Hills drive', 'Market shopping', 'Yoga classes'], highlights: ['Chamundi Hills', 'Market experience', 'Meditation', 'Temples'], included: ['3 nights hotel', 'All meals', 'Guide', 'Yoga classes'] }
      ]
    },
    {
      id: 20,
      name: 'Jaipur, India',
      tagline: 'Pink City and royal heritage',
      description: 'Discover Jaipur\'s majestic forts, palaces, and vibrant markets in the heart of Rajasthan.',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 601,
      latitude: 26.9124,
      longitude: 75.7873,
      price: 700,
      region: 'Asia',
      type: 'cultural',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d587421.123456789!2d75.7873!3d26.9124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db2a0a0a0a0a0%3A0xabcdefabcdefabcd!2sJaipur!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Palaces & Forts', activities: ['Amber Fort', 'City Palace', 'Jantar Mantar', 'Hawa Mahal photo stop'] },
        { day: 2, title: 'Markets & Culture', activities: ['Visit Johari Bazaar', 'Traditional Rajasthani lunch', 'Evening puppet show'] }
      ],
      packages: [
        { id: 1, name: 'Jaipur Palace Tour', image: '/Destination/jaipur1.jpg', duration: 'short', days: 2, price: 24000, activities: ['Amber Fort', 'City Palace', 'Bazaar visit'], highlights: ['Fort experience', 'Palace tour', 'Market shopping'], included: ['2 nights hotel', 'Meals', 'Guide'] },
        { id: 2, name: 'Jaipur Extended', image: '/Destination/jaipur2.jpg', duration: 'medium', days: 4, price: 68000, activities: ['Fort tours', 'Palace visits', 'Bazaar shopping', 'Puppet shows'], highlights: ['Jantar Mantar', 'Cultural shows', 'Rajasthani cuisine', 'Hawa Mahal'], included: ['3 nights hotel', 'All meals', 'Guide', 'Shows'] }
      ]
    },
    {
      id: 21,
      name: 'Manali, India',
      tagline: 'Himalayan hill station and adventure hub',
      description: 'Nestled in the Himalayas, Manali offers snow-capped mountains, apple orchards, and thrilling outdoor sports.',
      image: 'https://images.unsplash.com/photo-1514322055811-d4e3f67d8d42?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 527,
      latitude: 32.2432,
      longitude: 77.1892,
      price: 25000,
      region: 'North India',
      category: 'Mountain',
      type: 'adventure',
      duration: 'medium',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112344.123456789!2d77.1892!3d32.2432!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3904080c0c0c0c0c%3A0xabcdefabcdefabcd!2sManali!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Arrival & Relax', activities: ['Arrive in Bhuntar', 'Check into hill resort', 'Walk along Beas River', 'Local café dinner'] },
        { day: 2, title: 'Snow Activities', activities: ['Solang Valley adventure', 'Paragliding', 'Snowboarding (winter)', 'Mountain biking'] }
      ],
      packages: [
        {
          id: 1,
          name: 'Hill Station Getaway',
          image: '/Destination/manali1.jpg',
          duration: 'short',
          days: 2,
          price: 15000,
          activities: ['River walks', 'Local exploration', 'Bonfire evening', 'Mountain views'],
          highlights: ['Beas River', 'Old Manali village', 'Local cafés', 'Mountain scenery'],
          included: ['2 nights accommodation', 'Daily breakfast', 'Local guide', 'Bonfire experience']
        },
        {
          id: 2,
          name: 'Mountain Adventure Mix',
          image: '/Destination/manali2.jpg',
          duration: 'medium',
          days: 5,
          price: 45000,
          activities: ['Paragliding', 'Mountain biking', 'River rafting', 'Trekking', 'Snow activities (seasonal)'],
          highlights: ['Solang Valley', 'Rohtang Pass', 'Bhrigu Lake trek', 'Mountain biking trails'],
          included: ['4 nights accommodation', 'Daily meals', 'All adventure equipment', 'Professional guides', 'Adventure insurance']
        },
        {
          id: 3,
          name: 'Complete Mountain Experience',
          image: '/Destination/manali3.jpg',
          duration: 'long',
          days: 7,
          price: 85000,
          activities: ['Summit trek', 'Technical climbing', 'Skiing', 'Base camp setup', 'Mountain yoga', 'Pro photography', 'Village homestay'],
          highlights: ['High altitude camping', 'Beas Kund lake', 'Alpine meadows', 'Sunrise from peaks'],
          included: ['6 nights luxury accommodation', 'All meals and snacks', 'Expert guides', 'Climbing equipment', 'Travel insurance', 'Photography sessions', 'Village experience']
        }
      ]
    },
    {
      id: 22,
      name: 'Srinagar, India',
      tagline: 'Paradise on Earth with Dal Lake',
      description: 'Experience the tranquil beauty of Kashmir with shikara rides on Dal Lake and Mughal gardens.',
      image: 'https://images.unsplash.com/photo-1581022236649-93e6cb12abd6?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 410,
      latitude: 34.0837,
      longitude: 74.7973,
      price: 35000,
      region: 'North India',
      category: 'Hill Station',
      type: 'relaxation',
      duration: 'medium',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d176233.123456789!2d74.7973!3d34.0837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e9b660c0c0c0c0%3A0xabcdefabcdefabcd!2sSrinagar!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Lake & Gardens', activities: ['Arrival at airport', 'Check into houseboat', 'Shikara ride on Dal Lake', 'Visit Nishat Bagh'] },
        { day: 2, title: 'Mountain Excursion', activities: ['Gondola ride to Gulmarg', 'Snow activities (seasonal)', 'Local Kashmiri dinner'] }
      ],
      packages: [
        {
          id: 1,
          name: 'Dal Lake Serenity',
          image: '/Destination/srinagar1.jpg',
          duration: 'short',
          days: 2,
          price: 22000,
          activities: ['Traditional houseboat stay', 'Shikara rides', 'Morning yoga', 'Local markets'],
          highlights: ['Dal Lake views', 'Houseboat experience', 'Nishat Bagh', 'Traditional Kashmiri cuisine'],
          included: ['2 nights houseboat', 'Daily traditional meals', 'Shikara rides', 'Garden visits', 'WiFi']
        },
        {
          id: 2,
          name: 'Lakes & Gardens',
          image: '/Destination/srinagar2.jpg',
          duration: 'medium',
          days: 4,
          price: 58000,
          activities: ['Multiple shikara tours', 'Mughal garden visits', 'Gondola ride', 'Fishing experience', 'Cooking class'],
          highlights: ['Nishat & Shalimar gardens', 'Gulmarg views', 'Dal & Nagin lakes', 'Traditional cuisine'],
          included: ['3 nights houseboat stay', 'All meals', 'Garden guides', 'Gondola ride', 'Cooking classes', 'Fishing day']
        },
        {
          id: 3,
          name: 'Kashmir Paradise',
          duration: 'long',
          image: '/Destination/srinagar3.jpg',
          days: 7,
          price: 125000,
          activities: ['Luxury houseboat', 'Trekking expeditions', 'Mountain camps', 'Meditation retreats', 'Spa treatments', 'Photography tours'],
          highlights: ['Premium houseboat experience', 'High altitude meadows', 'Snow-capped peaks', 'Ancient temples', 'Ayurveda spa'],
          included: ['6 nights premium houseboat', 'All meals & snacks', 'Expert guides', 'Trekking gear', 'Spa packages', 'Photo sessions']
        }
      ]
    },
    {
      id: 23,
      name: 'Rishikesh, India',
      tagline: 'Yoga capital by the Ganges',
      description: 'Find inner peace in Rishikesh, the yoga hub on the banks of the holy Ganges with rafting adventures.',
      image: 'https://images.unsplash.com/photo-1522441815196-1cc0c5d564b4?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 389,
      latitude: 30.0869,
      longitude: 78.2676,
      price: 500,
      region: 'Asia',
      type: 'adventure',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13233.123456789!2d78.2676!3d30.0869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xabcdefabcdefabcd!2sRishikesh!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Arrival & Yoga', activities: ['Reach Rishikesh', 'Check into ashram', 'Evening Ganga Aarti', 'Yoga session'] },
        { day: 2, title: 'Adventure Sports', activities: ['White-water rafting', 'Bungee jumping', 'Visit Beatles Ashram', 'Local cafes'] }
      ],
      packages: [
        { id: 1, name: 'Rishikesh Yoga Retreat', image: '/Destination/rishikesh1.jpg', duration: 'short', days: 3, price: 28000, activities: ['Yoga classes', 'Meditation', 'Ganga Aarti', 'Vegetarian meals'], highlights: ['Spiritual experience', 'Yoga training', 'Meditation', 'River views'], included: ['3 nights ashram', 'All meals', 'Yoga classes', 'Guide'] },
        { id: 2, name: 'Rishikesh Adventure & Wellness', image: '/Destination/rishikesh2.jpg', duration: 'medium', days: 5, price: 65000, activities: ['Daily yoga', 'Rafting', 'Adventure sports', 'Spa treatments', 'Class'], highlights: ['Comprehensive yoga', 'River adventure', 'Wellness activities', 'Spiritual tours'], included: ['4 nights resort', 'All meals & drinks', 'Yoga trainer', 'Adventure guide', 'Spa'] }
      ]
    },
    {
      id: 24,
      name: 'Andaman Islands, India',
      tagline: 'Tropical paradise with crystal-clear waters',
      description: 'Escape to the Andamans for white-sand beaches, snorkeling, and remote island tranquility.',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 256,
      latitude: 11.7401,
      longitude: 92.6586,
      price: 1200,
      region: 'Asia',
      type: 'relaxation',
      duration: 'medium',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d860000.123456789!2d92.6586!3d11.7401!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3adc8c8c8c8c8c8c%3A0xabcdefabcdefabcd!2sAndaman%20Islands!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Arrival & Beach', activities: ['Fly into Port Blair', 'Ferry to Havelock', 'Relax on Radhanagar Beach'] },
        { day: 2, title: 'Snorkeling & Islands', activities: ['Snorkel at Elephant Beach', 'Scuba dive', 'Visit Neil Island'] }
      ],
      packages: [
        { id: 1, name: 'Andaman Beach Escape', image: '/Destination/andaman1.jpg', duration: 'short', days: 3, price: 62000, activities: ['Beach relaxation', 'Island ferry', 'Swimming', 'Local exploration'], highlights: ['Radhanagar Beach', 'Turquoise waters', 'Local culture', 'Restaurant dining'], included: ['3 nights beach resort', 'Meals', 'Ferry tours', 'Guide'] },
        { id: 2, name: 'Andaman Adventure', image: '/Destination/andaman2.jpg', duration: 'medium', days: 5, price: 125000, activities: ['Snorkeling', 'Scuba diving', 'Island hopping', 'Adventure sports', 'Local food'], highlights: ['Coral reefs', 'Diverse marine life', 'Multiple islands', 'Adventure sports'], included: ['4 nights resort', 'All meals', 'Dive instructor', 'Boat tours', 'Equipment'] }
      ]
    },
    {
      id: 25,
      name: 'Chennai, India',
      tagline: 'Gateway to South India and cultural heritage',
      description: 'Explore Chennai\'s temples, beaches, and colonial architecture in Tamil Nadu\'s capital.',
      image: 'https://images.unsplash.com/photo-1534349762230-5fa2eba?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 502,
      latitude: 13.0827,
      longitude: 80.2707,
      price: 700,
      region: 'Asia',
      type: 'cultural',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d48336.123456789!2d80.2707!3d13.0827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5262c18c18c18c%3A0xabcdefabcdefabcd!2sChennai!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [{ day: 1, title: 'Temple Circuit', activities: ['Visit Kapaleeshwarar Temple', 'San Thome Basilica', 'Beach walk at Marina', 'Lunch of idli/dosa'] }, { day: 2, title: 'Art & Shopping', activities: ['Government Museum', 'T Nagar shopping', 'Evening Bharatanatyam performance'] }],
      packages: [
        { id: 1, name: 'Chennai Coastal', image: '/Destination/chennai1.jpg', duration: 'short', days: 2, price: 18000, activities: ['Beach walk', 'Temple visit', 'Local food'], highlights: ['Marina Beach', 'Temple', 'Street food'], included: ['2 nights hotel', 'Meals', 'Guide'] },
        { id: 2, name: 'Chennai Culture', image: '/Destination/chennai2.jpg', duration: 'medium', days: 4, price: 52000, activities: ['Temple tours', 'Museum visits', 'Cooking class'], highlights: ['Multiple temples', 'Art museums', 'Traditional cuisine'], included: ['3 nights hotel', 'All meals', 'Guide', 'Classes'] }
      ]
    },
    {
      id: 26,
      name: 'Hampi, India',
      tagline: 'Ruins of a majestic empire',
      description: 'Wander through the ancient temples and boulder-strewn landscape of the Vijayanagara ruins.',
      image: 'https://images.unsplash.com/photo-1585241936931-1e2d5a05f9ac?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 410,
      latitude: 15.3350,
      longitude: 76.4600,
      price: 650,
      region: 'Asia',
      type: 'cultural',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d77123.123456789!2d76.4600!3d15.3350!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbcbbbbbdbbbbbb%3A0xabcdefabcdefabcd!2sHampi!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [{ day: 1, title: 'Temple Tour', activities: ['Virupaksha Temple', 'Vittala Temple', 'Horseback riding', 'Sunset viewpoint'] }, { day: 2, title: 'Local Culture', activities: ['Coracle ride on Tungabhadra', 'Visit local village', 'Stone carving workshop'] }],
      packages: [
        { id: 1, name: 'Hampi Heritage', image: '/Destination/hampi1.jpg', duration: 'short', days: 2, price: 16000, activities: ['Temple tour', 'Local walk', 'Stone monuments'], highlights: ['Ancient temples', 'Stone carvings', 'River views'], included: ['2 nights hotel', 'Meals', 'Guide'] },
        { id: 2, name: 'Hampi Complete', image: '/Destination/hampi2.jpg', duration: 'medium', days: 4, price: 48000, activities: ['Extended temple tours', 'Archaeological walks', 'Museum visit', 'Sunrise hike'], highlights: ['All major temples', 'Matanga Hill', 'Heritage museum', 'Sunrise views'], included: ['3 nights hotel', 'All meals', 'Expert guide', 'Museum tickets'] }
      ]
    },
    {
      id: 27,
      name: 'Agra, India',
      tagline: 'Home of the Taj Mahal',
      description: 'Marvel at the Taj Mahal and explore Agra\'s Mughal palaces and bazaars.',
      image: 'https://images.unsplash.com/photo-1552089127-267acd3f4479?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 720,
      latitude: 27.1767,
      longitude: 78.0081,
      price: 800,
      region: 'Asia',
      type: 'cultural',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124432.123456789!2d78.0081!3d27.1767!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3974771f1f1f1f1f%3A0xabcdefabcdefabcd!2sAgra!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [{ day: 1, title: 'Taj & Fort', activities: ['Sunrise at Taj Mahal', 'Agra Fort', 'Itimad-ud-Daulah', 'Local sweet shops'] }, { day: 2, title: 'Markets & Meetha', activities: ['Local handicrafts bazaar', 'Walk across Yamuna', 'Enjoy Petha sweets'] }],
      packages: [
        { id: 1, name: 'Agra Quick Visit', image: '/Destination/agra1.jpg', duration: 'short', days: 1, price: 13000, activities: ['Taj Mahal', 'Quick tour'], highlights: ['Taj Mahal views', 'Sunset experience'], included: ['1 night hotel', 'Meals', 'Taj tour guide'] },
        { id: 2, name: 'Agra Complete', image: '/Destination/agra2.jpg', duration: 'medium', days: 3, price: 42000, activities: ['Taj Mahal', 'Agra Fort', 'Local markets', 'Sunrise/sunset'], highlights: ['Taj Mahal', 'Fort tour', 'Market shopping', 'Dual lighting'], included: ['2 nights hotel', 'All meals', 'Expert guide', 'Shopping'] },
        { id: 3, name: 'Agra Extended', image: '/Destination/agra3.jpg', duration: 'long', days: 5, price: 85000, activities: ['Multiple visits', 'Photography tours', 'Cooking class', 'Day trips'], highlights: ['Detailed Taj viewing', 'Pro photography guide', 'Regional cuisine', 'Nearby wonders'], included: ['4 nights hotel', 'All meals & drinks', 'Photography guide', 'Cooking class', 'Day trips'] }
      ]
    },
    {
      id: 28,
      name: 'Delhi, India',
      tagline: 'Capital city blend of old and new',
      description: 'Experience the historic Red Fort, India Gate, markets, and cosmopolitan Delhi cuisine.',
      image: 'https://images.unsplash.com/photo-1582719478177-cf60f5f80a0d?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 890,
      latitude: 28.6139,
      longitude: 77.2090,
      price: 900,
      region: 'Asia',
      type: 'cultural',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d269279.123456789!2d77.2090!3d28.6139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1d1d1d1d1d1d%3A0xabcdefabcdefabcd!2sNew%20Delhi!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [{ day: 1, title: 'Historic Tour', activities: ['Visit Red Fort', 'Qutub Minar', 'Humayun\'s Tomb', 'India Gate'] }, { day: 2, title: 'Modern Delhi', activities: ['Explore Connaught Place', 'Shopping in Chandni Chowk', 'Dinner at Hauz Khas Village'] }],
      packages: [
        { id: 1, name: 'Delhi Discovery', image: '/Destination/delhi1.jpg', duration: 'short', days: 2, price: 22000, activities: ['Old Delhi tour', 'Monument visit', 'Food tour'], highlights: ['Historic lanes', 'India Gate', 'Street food'], included: ['2 nights hotel', 'Meals', 'Guide'] },
        { id: 2, name: 'Delhi Complete', image: '/Destination/delhi2.jpg', duration: 'medium', days: 4, price: 65000, activities: ['Old & New Delhi', 'Museum tours', 'Market shopping', 'Cooking class'], highlights: ['All major sites', 'Art galleries', 'Bazaar experience', 'Cuisine classes'], included: ['3 nights hotel', 'All meals', 'Expert guide', 'Classes', 'Shopping'] }
      ]
    },
    {
      id: 29,
      name: 'Hyderabad, India',
      tagline: 'City of pearls and biryani',
      description: 'Discover historic Charminar, Golconda Fort, and relish famous Hyderabadi biryani.',
      image: 'https://images.unsplash.com/photo-1543128639-8bcabeec0477?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 512,
      latitude: 17.3850,
      longitude: 78.4867,
      price: 820,
      region: 'Asia',
      type: 'cultural',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d280000.123456789!2d78.4867!3d17.3850!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb0c0c0c0c0c0c%3A0xabcdefabcdefabcd!2sHyderabad!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [{ day: 1, title: 'Historical Hyderabad', activities: ['Visit Charminar', 'Golconda Fort', 'Museum tour', 'Biryani dinner'] }, { day: 2, title: 'Culture & Shopping', activities: ['Explore Laad Bazaar', 'Ramoji Film City tour', 'Evening at Hussain Sagar Lake'] }],
      packages: [
        { id: 1, name: 'Hyderabad Culture Tour', image: '/Destination/hyderabad1.jpg', duration: 'short', days: 2, price: 20000, activities: ['Charminar tour', 'Fort visit', 'Local food'], highlights: ['Historic Charminar', 'Fort monument', 'Biryani experience'], included: ['2 nights hotel', 'Meals', 'Guide'] },
        { id: 2, name: 'Hyderabad Extended', image: '/Destination/hyderabad2.jpg', duration: 'medium', days: 4, price: 58000, activities: ['Fort tours', 'Museum visits', 'Market shopping', 'Film studio'], highlights: ['Golconda Fort', 'Laad Bazaar', 'Film City', 'Cuisine classes'], included: ['3 nights hotel', 'All meals', 'Guide', 'Tours'] }
      ]
    },
    {
      id: 30,
      name: 'Mumbai, India',
      tagline: 'The city that never sleeps',
      description: 'Experience Bollywood, Marine Drive, Gateway of India, vibrant markets and seaside nightlife.',
      image: 'https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 1024,
      latitude: 19.0760,
      longitude: 72.8777,
      price: 950,
      region: 'Asia',
      type: 'cultural',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241266.123456789!2d72.8777!3d19.0760!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c85185185185%3A0xabcdefabcdefabcd!2sMumbai!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [{ day: 1, title: 'City Sights', activities: ['Gateway of India', 'Colaba Causeway', 'Chhatrapati Shivaji Terminus'] }, { day: 2, title: 'Bollywood & Beach', activities: ['Film studio tour', 'Marine Drive sunset', 'Local street food'] }],
      packages: [
        { id: 1, name: 'Mumbai City Tour', image: '/Destination/mumbai1.jpg', duration: 'short', days: 2, price: 24000, activities: ['Gateway visit', 'Beach walk', 'Shopping'], highlights: ['Gateway of India', 'Marine Drive', 'Colaba Causeway'], included: ['2 nights hotel', 'Meals', 'Guide'] },
        { id: 2, name: 'Mumbai Entertainment', image: '/Destination/mumbai2.jpg', duration: 'medium', days: 4, price: 68000, activities: ['Film studios', 'Beach visits', 'Market shopping', 'Sunset cruises'], highlights: ['Bollywood experience', 'Multiple beaches', 'Market tours', 'Sunset dinner'], included: ['3 nights hotel', 'All meals', 'Guide', 'Studio tour', 'Cruise'] }
      ]
    },
    {
      id: 32,
      name: 'Darjeeling, India',
      tagline: 'Queen of the Himalayas with tea gardens',
      description: 'Experience the misty Himalayan views, world-famous tea gardens, and the iconic Darjeeling toy train.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 512,
      latitude: 27.0410,
      longitude: 88.2663,
      price: 28000,
      region: 'North India',
      category: 'Hill Station',
      type: 'adventure',
      duration: 'medium',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112344.123456789!2d88.2663!3d27.0410!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e44f6b0c0c0c0c%3A0xabcdefabcdefabcd!2sDarjeeling!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Arrival at Hill Station', activities: ['Arrive in Darjeeling', 'Check into mountain resort', 'Walk through old town', 'Visit local markets'] },
        { day: 2, title: 'Tea Gardens & Views', activities: ['Toy train journey', 'Tea garden walk', 'Sunrise at Tiger Hill', 'Monastery visit'] }
      ],
      packages: [
        {
          id: 1,
          name: 'Hill Station Quick Visit',
          image: '/Destination/darjeeling1.jpg',
          duration: 'short',
          days: 2,
          price: 16000,
          activities: ['Toy train ride', 'Market walk', 'Local meals', 'Sunset views'],
          highlights: ['Toy train experience', 'Old Darjeeling town', 'Market culture', 'Hill views'],
          included: ['2 nights accommodation', 'Daily breakfast', 'Toy train ticket', 'Local guide']
        },
        {
          id: 2,
          name: 'Tea & Mountain Adventure',
          image: '/Destination/darjeeling2.jpg',
          duration: 'medium',
          days: 5,
          price: 52000,
          activities: ['Tea garden tour', 'Trekking', 'Monastery visit', 'Pony rides', 'Sunrise viewing'],
          highlights: ['Tea plantations', 'Mountain views', 'Cultural temples', 'Trekking trails'],
          included: ['4 nights accommodation', 'All meals', 'Tea tour guide', 'Trekking guide', 'Horse rides']
        },
        {
          id: 3,
          name: 'Complete Darjeeling Experience',
          image: '/Destination/darjeeling3.jpg',
          duration: 'long',
          days: 7,
          price: 95000,
          activities: ['Extended tea tours', 'High altitude treks', 'Cultural programs', 'Photography tours', 'Yoga sessions'],
          highlights: ['Tea harvesting', 'Kenyanjung peak', 'Buddhist monasteries', 'Photography spots'],
          included: ['6 nights resort', 'All meals & snacks', 'Expert guides', 'Photography sessions', 'Yoga classes']
        }
      ]
    },
    {
      id: 33,
      name: 'Rameshwaram, India',
      tagline: 'Sacred temple island and pilgrimage site',
      description: 'Visit one of Hinduism\'s holiest sites with pristine beaches and the famous Ramanathaswamy Temple.',
      image: 'https://images.unsplash.com/photo-1537225228614-b19960ecc428?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 378,
      latitude: 9.2869,
      longitude: 79.1844,
      price: 25000,
      region: 'South India',
      category: 'Beach',
      type: 'cultural',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58944.123456789!2d79.1844!3d9.2869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b01b5b5b5b5b5b5%3A0xabcdefabcdefabcd!2sRameshwaram!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Temple & Beach', activities: ['Arrive Rameshwaram', 'Visit Ramanathaswamy Temple', 'Beach walk', 'Local cuisine'] },
        { day: 2, title: 'Island Exploration', activities: ['Island hopping', 'Snorkeling', 'Beach activities', 'Sunset viewing'] }
      ],
      packages: [
        {
          id: 1,
          name: 'Sacred Pilgrimage',
          duration: 'short',
          days: 2,
          image: '/Destination/rameshwaram1.jpg',
          price: 14000,
          activities: ['Temple worship', 'Rituals', 'Beach visit', 'Traditional meals'],
          highlights: ['Ramanathaswamy Temple', 'Pilgrimage experience', 'Beach', 'Local culture'],
          included: ['2 nights accommodation', 'Daily breakfast', 'Temple guide', 'Ritual participation']
        },
        {
          id: 2,
          name: 'Pilgrimage & Adventure',
          duration: 'medium',
          image: '/Destination/rameshwaram2.jpg',
          days: 4,
          price: 48000,
          activities: ['Temple tours', 'Island hopping', 'Diving', 'Beach activities', 'Spa treatments'],
          highlights: ['Multiple temples', 'Island adventures', 'Underwater views', 'Beach resort experience'],
          included: ['3 nights accommodation', 'All meals', 'Island tour guide', 'Diving lessons', 'Spa access']
        }
      ]
    },
    {
      id: 34,
      name: 'Munnar, India',
      tagline: 'Tea plantations and misty mountains',
      description: 'Discover Kerala\'s verdant tea gardens, rolling hills, and refreshing mountain climate.',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 456,
      latitude: 10.5891,
      longitude: 77.0569,
      price: 30000,
      region: 'South India',
      category: 'Hill Station',
      type: 'relaxation',
      duration: 'medium',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112344.123456789!2d77.0569!3d10.5891!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b081b1b1b1b1b1b%3A0xabcdefabcdefabcd!2sMunnar!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Hill Station Arrival', activities: ['Arrive in Munnar', 'Check into tea estate cottage', 'Tea garden walk', 'Local café visit'] },
        { day: 2, title: 'Nature & Adventure', activities: ['Nature trek', 'Tea factory tour', 'Wildlife spotting', 'Sunset viewpoint'] }
      ],
      packages: [
        {
          id: 1,
          name: 'Tea Garden Escape',
          duration: 'short',
          days: 2,
          price: 18000,
          image: '/Destination/munnar1.jpg',
          activities: ['Tea plantation walk', 'Factory tour', 'Tea tasting', 'Mountain views'],
          highlights: ['Tea gardens', 'Factory experience', 'Plant species', 'Mountain scenery'],
          included: ['2 nights cottage stay', 'Daily breakfast', 'Tea tour guide', 'Tea tasting session']
        },
        {
          id: 2,
          name: 'Munnar Mountains',
          duration: 'medium',
          days: 4,
          price: 54000,
          image: '/Destination/munnar2.jpg',
          activities: ['Multiple tea tours', 'Trekking', 'Wildlife sanctuary visit', 'Spice garden tour', 'Yoga'],
          highlights: ['Tea harvesting', 'Mountain peaks', 'Wildlife', 'Botanical gardens'],
          included: ['3 nights tea estate resort', 'All meals', 'Nature guides', 'Trek equipment', 'Yoga classes']
        },
        {
          id: 3,
          name: 'Ultimate Southern Getaway',
          duration: 'long',
          days: 6,

          price: 92000,
          image: '/Destination/munnar3.jpg',
          activities: ['Intensive tea experience', 'Adventure sports', 'Wellness retreats', 'Photography', 'Local homestays'],
          highlights: ['Exclusive tea zones', 'Rock climbing', 'Ayurveda spa', 'Cultural villages'],
          included: ['5 nights mixed accommodation', 'All meals & snacks', 'Expert guides', 'Adventure equipment', 'Spa packages']
        }
      ]
    },
    {
      id: 35,
      name: 'Nainital, India',
      tagline: 'Lake city with Himalayan beauty',
      description: 'A picturesque mountain retreat featuring pristine lakes, scenic viewpoints, and pleasant weather.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 489,
      latitude: 29.3919,
      longitude: 79.4504,
      price: 26000,
      region: 'North India',
      category: 'Hill Station',
      type: 'relaxation',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112344.123456789!2d79.4504!3d29.3919!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a01b01b01b01b0%3A0xabcdefabcdefabcd!2sNainital!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Lake City Arrival', activities: ['Arrive in Nainital', 'Lake side walk', 'Food court exploration', 'Sunset views'] },
        { day: 2, title: 'Mountain Activities', activities: ['Boat ride on Naini Lake', 'Cable car to viewpoint', 'Nature walk', 'Local shopping'] }
      ],
      packages: [
        {
          id: 1,
          name: 'Lake Side Relaxation',
          duration: 'short',
          days: 2,
          image: '/Destination/nainital1.jpg',
          price: 16000,
          activities: ['Boat rides', 'Lake walks', 'Sunset viewing', 'Local dining'],
          highlights: ['Naini Lake', 'Scenic viewpoint', 'Mountain atmosphere', 'Local culture'],
          included: ['2 nights accommodation', 'Daily breakfast', 'Boat ride tickets', 'Local guide']
        },
        {
          id: 2,
          name: 'Mountain & Lake Combo',
          duration: 'medium',
          days: 4,
          image: '/Destination/nainital2.jpg',
          price: 50000,
          activities: ['Lake activities', 'Cable car rides', 'Trekking', 'Wildlife spotting', 'Adventure sports'],
          highlights: ['Multiple lakes', 'Cable car views', 'Forest treks', 'Bird watching'],
          included: ['3 nights resort', 'All meals', 'Guide services', 'Activity tickets', 'Equipment']
        }
      ]
    },
    {
      id: 36,
      name: 'Maikhol, India',
      tagline: 'Golden beaches of Northern Tamilnadu',
      description: 'Pristine beaches, lighthouse visits, and peaceful coastal village experience in Tamil Nadu.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 323,
      latitude: 11.9673,
      longitude: 79.8460,
      price: 22000,
      region: 'South India',
      category: 'Beach',
      type: 'relaxation',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58944.123456789!2d79.8460!3d11.9673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0b0b0b0b0b0b0b%3A0xabcdefabcdefabcd!2sMaikhol!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Beach Arrival', activities: ['Check into beach resort', 'Beach walk', 'Lighthouse visit', 'Sunset dinner'] },
        { day: 2, title: 'Water Activities', activities: ['Snorkel', 'Fishing trip', 'Island visit', 'Beachside yoga'] }
      ],
      packages: [
        {
          id: 1,
          name: 'Coastal Escape',
          duration: 'short',
          days: 2,
          image: '/Destination/maikhol1.jpg',
          price: 13000,
          activities: ['Beach lounging', 'Lighthouse tour', 'Sunset viewing', 'Local meals'],
          highlights: ['Pristine beaches', 'Lighthouse', 'Sunset', 'Local village'],
          included: ['2 nights beachside shack', 'Daily breakfast', 'Lighthouse guide', 'Beach activities']
        },
        {
          id: 2,
          name: 'Beach Adventure',
          duration: 'medium',
          days: 4,
          image: '/Destination/maikhol2.jpg',
          price: 45000,
          activities: ['Water sports', 'Fishing expedition', 'Island hopping', 'Spa treatments'],
          highlights: ['Water sports center', 'Fishing', 'Island beaches', 'Spa resort'],
          included: ['3 nights resort', 'All meals', 'Water sports equipment', 'Fishing guide', 'Spa access']
        }
      ]
    },
    {
      id: 37,
      name: 'Auli, India',
      tagline: 'India\'s premier ski destination',
      description: 'Experience skiing in the Indian Himalayas with snow-covered peaks and adventure activities.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 267,
      latitude: 30.0193,
      longitude: 79.5869,
      price: 45000,
      region: 'North India',
      category: 'Mountain',
      type: 'adventure',
      duration: 'medium',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112344.123456789!2d79.5869!3d30.0193!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a9a9a9a9a9a9a9%3A0xabcdefabcdefabcd!2sAuli!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Ski Resort Arrival', activities: ['Arrive at Auli', 'Check in at ski lodge', 'Equipment fitting', 'Beginner slopes'] },
        { day: 2, title: 'Snow Adventure', activities: ['Skiing lessons', 'Snow sports', 'Après-ski dining', 'Mountain views'] }
      ],
      packages: [
        {
          id: 1,
          name: 'Beginner Ski Adventure',
          duration: 'short',
          days: 3,
          price: 28000,
          image: '/Destination/auli1.jpg',
          activities: ['Ski lessons', 'Snow walking', 'Slope practice', 'Sledding'],
          highlights: ['Ski slopes', 'Snow sports', 'Mountain views', 'Beginner training'],
          included: ['3 nights lodge', 'Daily breakfast & lunch', 'Ski lessons', 'Equipment rental']
        },
        {
          id: 2,
          name: 'Skiing Experience',
          duration: 'medium',
          days: 5,
          image: '/Destination/auli2.jpg',
          price: 72000,
          activities: ['Advanced skiing', 'Himalayan trekking', 'Snowboarding', 'Ice activities'],
          highlights: ['Professional slopes', 'Mountain peaks', 'Snowfields', 'Ski village'],
          included: ['4 nights resort', 'All meals', 'Expert instructors', 'Equipment', 'Spa access']
        }
      ]
    },
    {
      id: 38,
      name: 'Coorg, India',
      tagline: 'The Scotland of South India',
      description: 'Lush green hills, coffee plantations, and misty mornings in Karnataka\\s coffee country.',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 512,
      latitude: 12.3381,
      longitude: 75.7421,
      price: 28000,
      region: 'South India',
      category: 'Hill Station',
      type: 'relaxation',
      duration: 'medium',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112344.123456789!2d76.4600!3d12.3381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bac2b2b2b2b2b2b%3A0xabcdefabcdefabcd!2sCoorg!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Coffee Country Arrival', activities: ['Arrive in Coorg', 'Coffee plantation tour', 'Estate lunch', 'Evening walks'] },
        { day: 2, title: 'Hill Adventures', activities: ['Waterfall trek', 'River activity', 'Spice garden visit', 'Sunset viewpoint'] }
      ],
      packages: [
        {
          id: 1,
          name: 'Plantation Escape',
          duration: 'short',
          days: 2,
          price: 18000,
          image: '/Destination/munnar1.jpg',
          activities: ['Tea plantation walk', 'Factory tour', 'Tea tasting', 'Mountain views'],
          highlights: ['Tea gardens', 'Factory experience', 'Plant species', 'Mountain scenery'],
          included: ['2 nights cottage stay', 'Daily breakfast', 'Tea tour guide', 'Tea tasting session']
        },
        {
          id: 2,
          name: 'Munnar Mountains',
          duration: 'medium',
          days: 4,
          price: 54000,
          image: '/Destination/munnar2.jpg',
          activities: ['Multiple tea tours', 'Trekking', 'Wildlife sanctuary visit', 'Spice garden tour', 'Yoga'],
          highlights: ['Tea harvesting', 'Mountain peaks', 'Wildlife', 'Botanical gardens'],
          included: ['3 nights tea estate resort', 'All meals', 'Nature guides', 'Trek equipment', 'Yoga classes']
        }
      ]
    },
    {
      id: 35,
      name: 'Nainital, India',
      tagline: 'Lake city with Himalayan beauty',
      description: 'A picturesque mountain retreat featuring pristine lakes, scenic viewpoints, and pleasant weather.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 489,
      latitude: 29.3919,
      longitude: 79.4504,
      price: 26000,
      region: 'North India',
      category: 'Hill Station',
      type: 'relaxation',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112344.123456789!2d79.4504!3d29.3919!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a01b01b01b01b0%3A0xabcdefabcdefabcd!2sNainital!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Lake City Arrival', activities: ['Arrive in Nainital', 'Lake side walk', 'Food court exploration', 'Sunset views'] },
        { day: 2, title: 'Mountain Activities', activities: ['Boat ride on Naini Lake', 'Cable car to viewpoint', 'Nature walk', 'Local shopping'] }
      ],
      packages: [
        {
          id: 1,
          name: 'Lake Side Relaxation',
          duration: 'short',
          days: 2,
          image: '/Destination/nainital1.jpg',
          price: 16000,
          activities: ['Boat rides', 'Lake walks', 'Sunset viewing', 'Local dining'],
          highlights: ['Naini Lake', 'Scenic viewpoint', 'Mountain atmosphere', 'Local culture'],
          included: ['2 nights accommodation', 'Daily breakfast', 'Boat ride tickets', 'Local guide']
        },
        {
          id: 2,
          name: 'Mountain & Lake Combo',
          duration: 'medium',
          days: 4,
          image: '/Destination/nainital2.jpg',
          price: 50000,
          activities: ['Lake activities', 'Cable car rides', 'Trekking', 'Wildlife spotting', 'Adventure sports'],
          highlights: ['Multiple lakes', 'Cable car views', 'Forest treks', 'Bird watching'],
          included: ['3 nights resort', 'All meals', 'Guide services', 'Activity tickets', 'Equipment']
        }
      ]
    },
    {
      id: 36,
      name: 'Maikhol, India',
      tagline: 'Golden beaches of Northern Tamilnadu',
      description: 'Pristine beaches, lighthouse visits, and peaceful coastal village experience in Tamil Nadu.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 323,
      latitude: 11.9673,
      longitude: 79.8460,
      price: 22000,
      region: 'South India',
      category: 'Beach',
      type: 'relaxation',
      duration: 'short',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58944.123456789!2d79.8460!3d11.9673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0b0b0b0b0b0b0b%3A0xabcdefabcdefabcd!2sMaikhol!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Beach Arrival', activities: ['Check into beach resort', 'Beach walk', 'Lighthouse visit', 'Sunset dinner'] },
        { day: 2, title: 'Water Activities', activities: ['Snorkel', 'Fishing trip', 'Island visit', 'Beachside yoga'] }
      ],
      packages: [
        {
          id: 1,
          name: 'Coastal Escape',
          duration: 'short',
          days: 2,
          image: '/Destination/maikhol1.jpg',
          price: 13000,
          activities: ['Beach lounging', 'Lighthouse tour', 'Sunset viewing', 'Local meals'],
          highlights: ['Pristine beaches', 'Lighthouse', 'Sunset', 'Local village'],
          included: ['2 nights beachside shack', 'Daily breakfast', 'Lighthouse guide', 'Beach activities']
        },
        {
          id: 2,
          name: 'Beach Adventure',
          duration: 'medium',
          days: 4,
          image: '/Destination/maikhol2.jpg',
          price: 45000,
          activities: ['Water sports', 'Fishing expedition', 'Island hopping', 'Spa treatments'],
          highlights: ['Water sports center', 'Fishing', 'Island beaches', 'Spa resort'],
          included: ['3 nights resort', 'All meals', 'Water sports equipment', 'Fishing guide', 'Spa access']
        }
      ]
    },
    {
      id: 37,
      name: 'Auli, India',
      tagline: 'India\'s premier ski destination',
      description: 'Experience skiing in the Indian Himalayas with snow-covered peaks and adventure activities.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=500&fit=crop',
      rating: 5,
      reviews: 267,
      latitude: 30.0193,
      longitude: 79.5869,
      price: 45000,
      region: 'North India',
      category: 'Mountain',
      type: 'adventure',
      duration: 'medium',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112344.123456789!2d79.5869!3d30.0193!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a9a9a9a9a9a9a9%3A0xabcdefabcdefabcd!2sAuli!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Ski Resort Arrival', activities: ['Arrive at Auli', 'Check in at ski lodge', 'Equipment fitting', 'Beginner slopes'] },
        { day: 2, title: 'Snow Adventure', activities: ['Skiing lessons', 'Snow sports', 'Après-ski dining', 'Mountain views'] }
      ],
      packages: [
        {
          id: 1,
          name: 'Beginner Ski Adventure',
          duration: 'short',
          days: 3,
          price: 28000,
          image: '/Destination/auli1.jpg',
          activities: ['Ski lessons', 'Snow walking', 'Slope practice', 'Sledding'],
          highlights: ['Ski slopes', 'Snow sports', 'Mountain views', 'Beginner training'],
          included: ['3 nights lodge', 'Daily breakfast & lunch', 'Ski lessons', 'Equipment rental']
        },
        {
          id: 2,
          name: 'Skiing Experience',
          duration: 'medium',
          days: 5,
          image: '/Destination/auli2.jpg',
          price: 72000,
          activities: ['Advanced skiing', 'Himalayan trekking', 'Snowboarding', 'Ice activities'],
          highlights: ['Professional slopes', 'Mountain peaks', 'Snowfields', 'Ski village'],
          included: ['4 nights resort', 'All meals', 'Expert instructors', 'Equipment', 'Spa access']
        }
      ]
    },
    {
      id: 38,
      name: 'Coorg, India',
      tagline: 'The Scotland of South India',
      description: 'Lush green hills, coffee plantations, and misty mornings in Karnataka\\s coffee country.',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=500&fit=crop',
      rating: 4,
      reviews: 512,
      latitude: 12.3381,
      longitude: 75.7421,
      price: 28000,
      region: 'South India',
      category: 'Hill Station',
      type: 'relaxation',
      duration: 'medium',
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112344.123456789!2d76.4600!3d12.3381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bac2b2b2b2b2b2b%3A0xabcdefabcdefabcd!2sCoorg!5e0!3m2!1sen!2sus!4v1649000000000',
      itinerary: [
        { day: 1, title: 'Coffee Country Arrival', activities: ['Arrive in Coorg', 'Coffee plantation tour', 'Estate lunch', 'Evening walks'] },
        { day: 2, title: 'Hill Adventures', activities: ['Waterfall trek', 'River activity', 'Spice garden visit', 'Sunset viewpoint'] }
      ],
      packages: [
        {
          id: 1,
          name: 'Coffee Plantation Escape',
          duration: 'short',
          days: 2,
          image: '/Destination/coorg1.jpg',
          price: 16000,
          activities: ['Coffee tour', 'Plantation walk', 'Coffee tasting', 'Local meals'],
          highlights: ['Coffee estate', 'Plantation experience', 'Tasting session', 'Hill views'],
          included: ['2 nights estate cottage', 'Daily meals', 'Plantation guide', 'Coffee workshop']
        },
        {
          id: 2,
          name: 'Coorg Delights',
          duration: 'medium',
          image: '/Destination/coorg2.jpg',
          days: 4,
          price: 25000,
          activities: ['Trekking', 'River rafting', 'Spice plantation', 'Sunset point'],
          highlights: ['Abbey Falls', 'Dubare Elephant Camp', 'Raja Seat'],
          included: ['3 nights resort', 'All meals', 'Guide', 'Activities']
        }
      ]
    }
  ];

  getLocalDestinations() {
    return this.destinations;
  }

  async getDestinations() {
    const response = await axios.get(this.apiBase);
    return response.data.destinations ?? [];
  }

  async addDestination(destination, credentials) {
    const response = await axios.post(this.apiBase, destination, {
      headers: {
        'x-admin-id': credentials.adminId,
        'x-admin-password': credentials.adminPassword,
      },
    });
    return response.data.destination;
  }

  async getDestinationById(id) {
    try {
      const response = await axios.get(`${this.apiBase}/${id}`);
      return response.data.destination;
    } catch {
      return undefined;
    }
  }

  async getPackageById(destId, pkgId) {
    const dest = await this.getDestinationById(destId);
    return dest?.packages?.find(p => p.id == pkgId);
  }

  // Popular Places
  async getPopularPlaces(destinationId) {
    try {
      const response = await axios.get(`${this.apiBase}/${destinationId}/popular-places`);
      return response.data.popularPlaces ?? [];
    } catch {
      return [];
    }
  }

  async addPopularPlace(destinationId, place, credentials) {
    const response = await axios.post(`${this.apiBase}/${destinationId}/popular-places`, place, {
      headers: {
        'x-admin-id': credentials.adminId,
        'x-admin-password': credentials.adminPassword,
      },
    });
    return response.data.popularPlace;
  }

  async updatePopularPlace(destinationId, placeId, place, credentials) {
    const response = await axios.put(`${this.apiBase}/${destinationId}/popular-places/${placeId}`, place, {
      headers: {
        'x-admin-id': credentials.adminId,
        'x-admin-password': credentials.adminPassword,
      },
    });
    return response.data.popularPlace;
  }

  async deletePopularPlace(destinationId, placeId, credentials) {
    await axios.delete(`${this.apiBase}/${destinationId}/popular-places/${placeId}`, {
      headers: {
        'x-admin-id': credentials.adminId,
        'x-admin-password': credentials.adminPassword,
      },
    });
  }

  // Popular Attractions
  async getAttractions(destinationId) {
    try {
      const response = await axios.get(`${this.apiBase}/${destinationId}/attractions`);
      return response.data.attractions ?? [];
    } catch {
      return [];
    }
  }

  async addAttraction(destinationId, attraction, credentials) {
    const response = await axios.post(`${this.apiBase}/${destinationId}/attractions`, attraction, {
      headers: {
        'x-admin-id': credentials.adminId,
        'x-admin-password': credentials.adminPassword,
      },
    });
    return response.data.attraction;
  }

  async updateAttraction(destinationId, attractionId, attraction, credentials) {
    const response = await axios.put(`${this.apiBase}/${destinationId}/attractions/${attractionId}`, attraction, {
      headers: {
        'x-admin-id': credentials.adminId,
        'x-admin-password': credentials.adminPassword,
      },
    });
    return response.data.attraction;
  }

  async deleteAttraction(destinationId, attractionId, credentials) {
    await axios.delete(`${this.apiBase}/${destinationId}/attractions/${attractionId}`, {
      headers: {
        'x-admin-id': credentials.adminId,
        'x-admin-password': credentials.adminPassword,
      },
    });
  }
}

export const destinationService = new DestinationService();
