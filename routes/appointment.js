const express = require('express');
const { createAppointment, getAppointments } = require('. ./controllers/appointmentController');
const router = express.Router();

router.post('/create', createAppointment);
router.get('/list', getAppointments);

module.exports = router;
