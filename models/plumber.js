import mongoose from "mongoose";

const plumberSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  service: { type: String, required: true, trim: true },
  location: { type: String, default: "Edmonton, AB", trim: true },
  address: { type: String, default: "", trim: true },
  formType: { type: String, default: "Service Request", trim: true },
  preferredDate: { type: String, default: "", trim: true },
  arrivalWindow: { type: String, default: "", trim: true },
  message: { type: String, required: true, trim: true },
  photoNames: { type: [String], default: [] },
  status: { type: String, default: "Pending" },
  createdAt: { type: Date, default: Date.now }
});

const Booking = mongoose.model("Booking", plumberSchema);
export default Booking;
