const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth'); // User authentication routes
const patientRoutes = require('./routes/patient'); // Patient-related routes
const doctorRoutes = require('./routes/doctor'); // Doctor-related routes
const appointmentRoutes = require('./routes/appointment'); // Appointment-related routes

// Initialize dotenv to load environment variables
dotenv.config();

// Create an Express app
const app = express();

// Middleware
app.use(cors()); // Allow cross-origin requests
app.use(bodyParser.json()); // Parse JSON requests

// Connect to MongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB connected...');
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

// Call the database connection function
connectDB();

// Routes
app.use('/api/auth', authRoutes); // Authentication routes (login, signup)
app.use('/api/patient', patientRoutes); // Patient-related routes
app.use('/api/doctor', doctorRoutes); // Doctor-related routes
app.use('/api/appointments', appointmentRoutes); // Appointment-related routes

// Root route for testing
app.get('/', (req, res) => {
    res.send('Hospital Management System API');
});

// Define the port
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
const doctorRoutes = require('./routes/doctor');
app.use('/api/doctor', doctorRoutes);
