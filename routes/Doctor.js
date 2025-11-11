const express = require('express');
const router = express.Router();
const Doctor = require('../models/Doctor');

// Route: Get all doctors
router.get('/list', async (req, res) => {
    try {
        const doctors = await Doctor.find(); // Fetch all doctors from the database
        res.status(200).json(doctors); // Send the list of doctors as JSON
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch doctors' });
    }
});

// Route: Add a new doctor
router.post('/add', async (req, res) => {
    const { name, specialization, email, phone, experience, availability } = req.body;

    try {
        const newDoctor = new Doctor({
            name,
            specialization,
            email,
            phone,
            experience,
            availability,
        });

        // Save the doctor to the database
        await newDoctor.save();
        res.status(201).json({ message: 'Doctor added successfully!' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to add doctor' });
    }
});

// Route: Update doctor details
router.put('/update/:id', async (req, res) => {
    const { id } = req.params;
    const updatedData = req.body;

    try {
        const doctor = await Doctor.findByIdAndUpdate(id, updatedData, { new: true });

        if (!doctor) {
            return res.status(404).json({ error: 'Doctor not found' });
        }

        res.status(200).json({ message: 'Doctor updated successfully', doctor });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update doctor' });
    }
});

// Route: Delete a doctor
router.delete('/delete/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const doctor = await Doctor.findByIdAndDelete(id);

        if (!doctor) {
            return res.status(404).json({ error: 'Doctor not found' });
        }

        res.status(200).json({ message: 'Doctor deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete doctor' });
    }
});

module.exports = router;
