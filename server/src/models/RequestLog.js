const mongoose = require('mongoose');

const requestLogSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  apiConfigId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ApiConfig'
  },
  method: {
    type: String,
    required: true
  },
  endpoint: {
    type: String,
    required: true
  },
  statusCode: {
    type: Number,
    required: true
  },
  responseTime: {
    type: Number, // in ms
  }
}, { timestamps: true });

module.exports = mongoose.model('RequestLog', requestLogSchema);
