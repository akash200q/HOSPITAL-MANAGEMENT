import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DoctorProfile = () => {
    const [doctor, setDoctor] = useState(null);
    const [availability, setAvailability] = useState('');

    useEffect(() => {
        const fetchDoctorProfile = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5000/api/doctor/profile', {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setDoctor(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchDoctorProfile();
    }, []);

    const handleUpdateAvailability = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            await axios.put('http://localhost:5000/api/doctor/availability', { availability }, {
                headers: { Authorization: `Bearer ${token}` },
            });
            alert('Availability updated successfully');
        } catch (err) {
            console.error(err);
            alert('Failed to update availability');
        }
    };

    return (
        <div>
            <h2>Doctor Profile</h2>
            {doctor && (
                <>
                    <p>Name: {doctor.name}</p>
                    <p>Email: {doctor.email}</p>
                    <form onSubmit={handleUpdateAvailability}>
                        <input
                            type="text"
                            placeholder="Availability (e.g., Mon-Fri, 9AM-5PM)"
                            value={availability}
                            onChange={(e) => setAvailability(e.target.value)}
                        />
                        <button type="submit">Update Availability</button>
                    </form>
                </>
            )}
        </div>
    );
};

export default DoctorProfile;
