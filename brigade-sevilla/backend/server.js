const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// Serve static files from the frontend directory
app.use(express.static(path.join(__dirname, '../frontend')));

// API Endpoint for contact form
app.post('/api/contact', (req, res) => {
    const { name, email, phone, interest, message } = req.body;

    console.log('--- New Inquiry Received ---');
    console.log(`Name: ${name}`);
    console.log(`Email: ${email}`);
    console.log(`Phone: ${phone}`);
    console.log(`Interest: ${interest}`);
    console.log(`Message: ${message}`);
    console.log('---------------------------');

    // In a real app, you would send an email or save to a database here

    res.status(200).json({
        success: true,
        message: 'Inquiry received successfully! Our representative will contact you soon.'
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
