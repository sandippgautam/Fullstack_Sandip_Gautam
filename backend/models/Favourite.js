const mongoose = require('mongoose');

const FavouriteSchema = new mongoose.Schema(
  {
    type: { type: String, required: true, enum: ['apod', 'mars', 'asteroid'] },
    nasaId: { type: String, required: true },
    title: { type: String, required: true },
    imageUrl: { type: String },
    description: { type: String },
    date: { type: String },
    extra: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

FavouriteSchema.index({ nasaId: 1, type: 1 }, { unique: true });

module.exports = mongoose.model('Favourite', FavouriteSchema);
