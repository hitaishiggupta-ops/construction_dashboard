const mongoose = require('mongoose');

const workerSchema = new mongoose.Schema({
  personal: Object,
  contact: Object,
  emergency: Object,
  skills: Object,
  bank: Object,
  documents: Object
}, { timestamps: true });

module.exports = mongoose.model('Worker', workerSchema);
