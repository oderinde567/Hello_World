const nodemailer = require('nodemailer');

// Create a transporter using your email service
const transporter = nodemailer.createTransport({
    service: 'gmail', // or your email provider
    auth: {
        user: 'your-email@gmail.com',
        pass: 'your-email-password' // For Gmail, use App Password
    }
});

const mailOptions = {
    from: 'your-email@gmail.com',
    to: 'your-email@gmail.com',
    subject: 'Test Email from Node.js',
    text: 'Hello! This is a test email from Node.js.'
};

transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        console.log('Error:', error);
    } else {
        console.log('Email sent:', info.response);
    }
});
