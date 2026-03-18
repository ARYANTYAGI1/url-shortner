const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
  originalUrl: { type: String, required: true, unique: true },
  shortId: { type: String, required: true, unique: true },
  noofClicks: { type: Number, default: 0 },
  visitHistory: [{requestIp: { type: String, default: ''}}],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

const URL = mongoose.model('URL', urlSchema);

module.exports = URL;