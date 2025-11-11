import React, { useState, useEffect } from 'react';
import axios from 'axios';

const PatientProfile = () => {
    const [patient, setPatient] = useState({});
    const [editMode, setEditMode] = useState(false);
    const [updatedData, setUpdatedData] = useState({
        contact_details: '',
        address: '',
        medical_history: '',
    });

    useEffect(() => {
        const fetchPatientProfile = async () => {
            try {
                const token = localStorage.getItem('token');
                const patientId = 'patient_id_from_token_or_session'; // Get patient ID
                const res = await axios.get(`http://localhost:5000/api/patient/profile/${patientId}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setPatient(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchPatientProfile();
    }, []);

    const handleChange = (e) => {
        setUpdatedData({ ...updatedData, [e.target.name]: e.target.value });
    };

    const handleSave = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        try {
            const patientId = 'patient_id_from_token_or_session'; // Get patient ID
            const res = await axios.put(
                `http://localhost:5000/api/patient/profile/${patientId}`,
                updatedData,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setPatient(res.data);
            setEditMode(false);
            alert('Profile updated successfully');
        } catch (err) {
            console.error(err);
            alert('Error updating profile');
        }
    };

    return (
        <div>
            <h2>Patient Profile</h2>
            {editMode ? (
                <form onSubmit={handleSave}>
                    <label>Contact Details:</label>
                    <input
                        type="text"
                        name="contact_details"
                        value={updatedData.contact_details}
                        onChange={handleChange}
                    />
                    <label>Address:</label>
                    <input
                        type="text"
                        name="address"
                        value={updatedData.address}
                        onChange={handleChange}
                    />
                    <label>Medical History:</label>
                    <textarea
                        name="medical_history"
                        value={updatedData.medical_history}
                        onChange={handleChange}
                    />
                    <button type="submit">Save</button>
                    <button onClick={() => setEditMode(false)}>Cancel</button>
                </form>
            ) : (
                <>
                    <p>Name: {patient.name}</p>
                    <p>Contact Details: {patient.contact_details}</p>
                    <p>Address: {patient.address}</p>
                    <p>Medical History: {patient.medical_history}</p>
                    <button onClick={() => setEditMode(true)}>Edit Profile</button>
                </>
            )}
        </div>
    );
};

export default PatientProfile;
