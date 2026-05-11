const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    originalPrice: { type: Number },
    image: { type: String },
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    category: { type: String, required: true },
    isNewArrival: { type: Boolean, default: false },
    isCODAvailable: { type: Boolean, default: true },
    description: { type: String },
    stock: { type: Number, default: 0 },
    visibility: {
      type: String,
      enum: ['draft', 'private', 'published'],
      default: 'published',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Product', productSchema);
