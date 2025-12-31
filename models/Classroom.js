const mongoose = require('mongoose');

const classroomSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: [true, 'Please provide room number'],
    unique: true
  },
  roomName: {
    type: String,
    required: [true, 'Please provide room name']
  },
  capacity: {
    type: Number,
    required: [true, 'Please provide room capacity']
  },
  facilities: [{
    type: String,
    enum: ['projector', 'ac', 'whiteboard', 'computer', 'microphone', 'speaker']
  }],
  isAvailable: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

const bookingSchema = new mongoose.Schema({
  classroom: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Classroom',
    required: true
  },
  bookedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  purpose: {
    type: String,
    required: [true, 'Please provide booking purpose']
  },
  date: {
    type: Date,
    required: [true, 'Please provide booking date']
  },
  startTime: {
    type: String,
    required: [true, 'Please provide start time']
  },
  endTime: {
    type: String,
    required: [true, 'Please provide end time']
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'cancelled'],
    default: 'pending'
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

const Classroom = mongoose.model('Classroom', classroomSchema);
const Booking = mongoose.model('Booking', bookingSchema);

module.exports = { Classroom, Booking };
