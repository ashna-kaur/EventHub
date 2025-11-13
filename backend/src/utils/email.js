// Sending notification emails
 import nodemailer from 'nodemailer';
import ejs from 'ejs';
import path from 'path';
import { fileURLToPath } from 'url';
import { AppError } from '../utils/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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
        const html = await ejs.renderFile(path.join(__dirname, '../views', `${options.template}.ejs`), options.data);

        await transporter.sendMail({
            from: '"EventHub" <no-reply@eventhub.com>',
            to: options.email,
            subject: options.subject,
            html: html,
        });
    } catch (error) {
        console.error('Error sending email:', error);
        throw new AppError('Error sending email', 500);
    }
};

export { sendEmail };
