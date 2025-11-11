const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    dob: Date,
    contact_details: String,
    address: String,
    medical_history: String,
});

module.exports = mongoose.model('Patient', patientSchema);
