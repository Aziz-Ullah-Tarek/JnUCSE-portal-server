const mongoose = require('mongoose');

const memorySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide a description']
  },
  images: [{
    url: {
      type: String,
      required: true
    },
    caption: String
  }],
  eventDate: {
    type: Date,
    required: [true, 'Please provide event date']
  },
  category: {
    type: String,
    enum: ['seminar', 'workshop', 'cultural', 'sports', 'achievement', 'other'],
    default: 'other'
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isPublished: {
    type: Boolean,
    default: true
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Memory', memorySchema);
