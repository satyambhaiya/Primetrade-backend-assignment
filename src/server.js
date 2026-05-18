
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db'); 
const { swaggerUi, specs } = require('./swagger'); // 

const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Swagger Route Setup
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs)); 

// Base Route
app.get('/', (req, res) => {
    res.send('Primetrade Backend API is running successfully! 🚀 Visit /api-docs for Swagger.');
});

// APIs Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/tasks', taskRoutes);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`✅ MongoDB Connected Successfully`);
        console.log(`🚀 Server running on http://localhost:${PORT}`);
        console.log(`📄 Swagger Docs: http://localhost:${PORT}/api-docs`);
    });
}).catch(err => {
    console.error("❌ Connection failed:", err);
});