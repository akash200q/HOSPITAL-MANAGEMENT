const mongoose = require('mongoose');

// Define the schema for a doctor
const DoctorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    specialization: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    experience: { type: Number, required: true }, // Number of years of experience
    availability: { type: String, required: true }, // Example: "9 AM - 5 PM"
});

module.exports = mongoose.model('Doctor', DoctorSchema);
