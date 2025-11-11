const Appointment = require('../models/appointment');
const Patient = require('../models/patient');
const User = require('../models/user');

exports.createAppointment = async (req, res) => {
    const { patient_id, doctor_id, appointment_time } = req.body;

    try {
        // Check if the patient and doctor exist
        const patient = await Patient.findById(patient_id);
        const doctor = await User.findById(doctor_id);

        if (!patient || !doctor) {
            return res.status(400).json({ message: 'Patient or Doctor not found' });
        }

        // Create a new appointment
        const appointment = new Appointment({ patient_id, doctor_id, appointment_time });
        await appointment.save();
        res.status(201).json({ message: 'Appointment created successfully', appointment });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find().populate('patient_id').populate('doctor_id');
        res.json(appointments);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};
