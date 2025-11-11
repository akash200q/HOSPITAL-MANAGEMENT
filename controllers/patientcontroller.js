const Patient = require('../models/patient');

exports.getPatientProfile = async (req, res) => {
    const { patientId } = req.params;

    try {
        const patient = await Patient.findById(patientId).populate('user_id');
        if (!patient) {
            return res.status(404).json({ message: 'Patient not found' });
        }
        res.json(patient);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updatePatientProfile = async (req, res) => {
    const { patientId } = req.params;
    const { medical_history, contact_details, address } = req.body;

    try {
        const patient = await Patient.findByIdAndUpdate(
            patientId,
            { medical_history, contact_details, address },
            { new: true }
        );
        if (!patient) {
            return res.status(404).json({ message: 'Patient not found' });
        }
        res.json(patient);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};
