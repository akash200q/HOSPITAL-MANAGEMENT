const express = require('express');
const { getPatientProfile, updatePatientProfile } = require('. ./controllers/patientController');
const router = express.Router();

router.get('/profile/:patientId', getPatientProfile);
router.put('/profile/:patientId', updatePatientProfile);

module.exports = router;
