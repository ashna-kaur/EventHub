// Sending notification emails
 import nodemailer from 'nodemailer';
import { AppError } from '../utils/errorHandler.js';

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: process.env.EMAIL_SECURE === 'true',
    auth: {
        user: process.env.EMAIL_USERNAME,
        pass: process.env.EMAIL_PASSWORD,
    },
});

const sendEmail = async (options) => {
    try {
        await transporter.sendMail({
            from: '"EventHub" <no-reply@eventhub.com>',
            to: options.email,
            subject: options.subject,
            text: options.message,
        });
    } catch (error) {
        console.error('Error sending email:', error);
        throw new AppError('Error sending email', 500);
    }
};

export { sendEmail };
