const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the current directory
app.use(express.static(__dirname));

// Resume Download Endpoint
app.get('/api/download-resume', (req, res) => {
    const type = req.query.type;
    let fileName = '';
    
    // We assume RESUME1 is Dev, and RESUME2 is QA
    if (type === 'dev') {
        fileName = '25CI2110126_VAGHELA_VRUND_KANUBHAI_RESUME1.pdf';
    } else if (type === 'qa') {
        fileName = '25CI2110126_VAGHELA_VRUND_KANUBHAI_RESUME2.pdf';
    } else {
        // Fallback to dev if type not provided
        fileName = '25CI2110126_VAGHELA_VRUND_KANUBHAI_RESUME1.pdf';
    }

    const filePath = path.join(__dirname, fileName);
    res.download(filePath, fileName, (err) => {
        if (err) {
            console.error('Error downloading the file:', err);
            if (!res.headersSent) {
                res.status(500).send('Error downloading the file.');
            }
        }
    });
});

// Contact Form Email Endpoint
app.post('/api/contact', async (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ success: false, error: 'All fields are required.' });
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        return res.status(500).json({ success: false, error: 'Email configuration is missing on the server.' });
    }

    // Configure nodemailer transporter
    const transporter = nodemailer.createTransport({
        service: 'gmail', // You can change this based on provider
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    const mailOptions = {
        from: `"${name}" <${email}>`,
        to: process.env.EMAIL_USER, // Send to your own email
        subject: `New Portfolio Contact from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `<p><strong>Name:</strong> ${name}</p>
               <p><strong>Email:</strong> ${email}</p>
               <p><strong>Message:</strong><br/>${message}</p>`
    };

    try {
        await transporter.sendMail(mailOptions);
        res.status(200).json({ success: true, message: 'Email sent successfully!' });
    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ success: false, error: 'Failed to send email.' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
