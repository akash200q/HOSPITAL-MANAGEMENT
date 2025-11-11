import React, { useState, useEffect } from 'react';
import axios from '../utils/axios';

const AppointmentForm = () => {
    const [doctors, setDoctors] = useState([]);
    const [formData, setFormData] = useState({
        doctorId: '',
        date: '',
        time: '',
        reason: '',
    });

    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    // Fetch the list of doctors when the component mounts
    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const response = await axios.get('/doctor/list');
                setDoctors(response.data);
            } catch (error) {
                console.error('Error fetching doctors:', error);
            }
        };
        fetchDoctors();
    }, []);

    // Handle form input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('/appointments/book', formData);
            setSuccessMessage('Appointment booked successfully!');
            setErrorMessage('');
            setFormData({
                doctorId: '',
                date: '',
                time: '',
                reason: '',
            });
        } catch (error) {
            console.error('Error booking appointment:', error);
            setErrorMessage('Failed to book appointment. Please try again.');
            setSuccessMessage('');
        }
    };

    return (
        <div>
            <h2>Book an Appointment</h2>
            {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
            {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
            <form onSubmit={handleSubmit}>
                <label>
                    Select Doctor:
                    <select
                        name="doctorId"
                        value={formData.doctorId}
                        onChange={handleChange}
                        required
                    >
                        <option value="">-- Select Doctor --</option>
                        {doctors.map((doctor) => (
                            <option key={doctor._id} value={doctor._id}>
                                {doctor.name} (Specialization: {doctor.specialization})
                            </option>
                        ))}
                    </select>
                </label>
                <br />
                <label>
                    Date:
                    <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                    />
                </label>
                <br />
                <label>
                    Time:
                    <input
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                    />
                </label>
                <br />
                <label>
                    Reason for Appointment:
                    <textarea
                        name="reason"
                        value={formData.reason}
                        onChange={handleChange}
                        required
                    />
                </label>
                <br />
                <button type="submit">Book Appointment</button>
            </form>
        </div>
    );
};

export default AppointmentForm;
