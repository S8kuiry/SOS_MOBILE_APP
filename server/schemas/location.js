import mongoose from 'mongoose';

const locationSchema = new mongoose.Schema({
  user_aadhar: { type: Number, required: true },  // links to user
  latitude: { type: Number, default: 0 },
  longitude: { type: Number, default: 0 },
  altitude: { type: Number, default: 0 },
}, { timestamps: true });

const Location = mongoose.model('Location', locationSchema);
export default Location;
