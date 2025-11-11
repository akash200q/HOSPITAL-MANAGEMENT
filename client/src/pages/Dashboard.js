import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [patient, setPatient] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Get the logged-in user's data (you can also store user info in context or localStorage)
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5000/api/appointments/list', {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setAppointments(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, []);

    return (
        <div>
            <h2>Patient Dashboard</h2>
            <h3>Your Appointments</h3>
            <ul>
                {appointments.map((appointment) => (
                    <li key={appointment._id}>
                        {appointment.doctor_id.name} - {new Date(appointment.appointment_time).toLocaleString()}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Dashboard;
