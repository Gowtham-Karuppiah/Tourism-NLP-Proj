const fs = require('fs');
const path = require('path');
const Destination = require('../models/Destination');

const uploadDir = path.join(__dirname, '../uploads');

// Ensure uploads directory exists
fs.mkdirSync(uploadDir, { recursive: true });

const toStringList = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }

  if (typeof value !== 'string') return [];

  return value
    .split(/\r?\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);
};

const saveUploadedImage = (image, name) => {
  const trimmedImage = String(image || '').trim();
  const match = trimmedImage.match(/^data:(image\/(?:png|jpe?g|webp|gif));base64,([A-Za-z0-9+/=]+)$/);

  if (!match) {
    return trimmedImage;
  }

  const extensionByType = {
    'image/png': 'png',
    'image/jpeg': 'jpg',
    'image/jpg': 'jpg',
    'image/webp': 'webp',
    'image/gif': 'gif',
  };
  const extension = extensionByType[match[1]];
  const safeName = String(name || 'destination')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'destination';
  const fileName = `${Date.now()}-${safeName}.${extension}`;
  const filePath = path.join(uploadDir, fileName);

  fs.writeFileSync(filePath, Buffer.from(match[2], 'base64'));
  return `/uploads/${fileName}`;
};

const migrateDataImages = async () => {
  const destinations = await Destination.find({ image: /^data:image\// });

  for (const destination of destinations) {
    const imagePath = saveUploadedImage(destination.image, destination.name);
    destination.image = imagePath;
    destination.packages = destination.packages.map((pkg) => ({
      ...pkg.toObject(),
      image: pkg.image?.startsWith('data:image/') ? imagePath : pkg.image,
    }));
    await destination.save();
  }
};

module.exports = {
  uploadDir,
  toStringList,
  saveUploadedImage,
  migrateDataImages,
};
