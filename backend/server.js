const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// This is your data store
let logs = [];

// API: Get all fitness data
app.get('/api/activities', (req, res) => {
    console.log("Fetching logs for user...");
    res.status(200).json(logs);
});

// API: Add new fitness entry
app.post('/api/activities', (req, res) => {
    const { type, value } = req.body;
    
    if (!type || !value) {
        return res.status(400).json({ error: "Missing type or value" });
    }

    const newEntry = {
        id: Date.now().toString(),
        type,
        value: Number(value),
        // Helpful for fitness tracking: exact time of workout
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: new Date().toLocaleDateString('en-GB')
    };

    logs.unshift(newEntry);
    console.log(`Added: ${type} - ${value}`);
    res.status(201).json(newEntry);
});

// API: Clear data (Useful for resetting a week)
app.delete('/api/activities/clear', (req, res) => {
    logs = [];
    res.json({ message: "All logs cleared" });
});

app.listen(PORT, () => {
    console.log(`-------------------------------------------`);
    console.log(`✅ FITNESS SERVER IS RUNNING`);
    console.log(`📍 URL: http://localhost:${PORT}/api/activities`);
    console.log(`-------------------------------------------`);
});