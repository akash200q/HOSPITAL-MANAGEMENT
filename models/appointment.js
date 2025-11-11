const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    patient_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    doctor_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    appointment_time: Date,
    status: { type: String, enum: ['booked', 'completed', 'canceled'], default: 'booked' },
});

module.exports = mongoose.model('Appointment', appointmentSchema);
