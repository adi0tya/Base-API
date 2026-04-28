const mongoose = require('mongoose');

const apiConfigSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  collectionName: {
    type: String,
    required: true,
    trim: true,
    match: [/^[a-zA-Z0-9_]+$/, 'Collection name can only contain alphanumeric characters and underscores']
  },
  fields: [{
    name: { type: String, required: true },
    type: { type: String, enum: ['string', 'number', 'boolean', 'date'], required: true },
    required: { type: Boolean, default: false }
  }],
  methods: {
    type: [String],
    enum: ['GET', 'POST', 'PUT', 'DELETE'],
    default: ['GET', 'POST', 'PUT', 'DELETE']
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

// Prevent duplicate collection names per user to avoid collision. Alternatively, global uniqueness if URLs don't have userID.
// We'll enforce global uniqueness for `collectionName` so routes like /api/live/:collection are unique.
apiConfigSchema.index({ collectionName: 1 }, { unique: true });

module.exports = mongoose.model('ApiConfig', apiConfigSchema);
