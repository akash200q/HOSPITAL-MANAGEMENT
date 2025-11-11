import React, { useState } from 'react';
import axios from 'axios';

const AppointmentForm = () => {
    const [patient_id, setPatientId] = useState('');
    const [doctor_id, setDoctorId] = useState('');
    const [appointment_time, setAppointmentTime] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/appointments/create', { patient_id, doctor_id, appointment_time });
            alert('Appointment created successfully');
        } catch (err) {
            console.error(err);
            alert('Failed to create appointment');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Patient ID" value={patient_id} onChange={(e) => setPatientId(e.target.value)} />
            <input type="text" placeholder="Doctor ID" value={doctor_id} onChange={(e) => setDoctorId(e.target.value)} />
            <input type="datetime-local" value={appointment_time} onChange={(e) => setAppointmentTime(e.target.value)} />
            <button type="submit">Book Appointment</button>
        </form>
    );
};

export default AppointmentForm;
