const nodemailer = require("nodemailer");
require("dotenv").config();

const env = process.env;

const transporter = nodemailer.createTransport({
    host: env.TRANSPORT_HOST || "smtp.ethereal.email",
    port: env.TRANSPORT_PORT || 587,
    secure: false,//env.TRANSPORT_SECURE || false,
    auth: {
        user: env.EMAIL_USERNAME,
        pass: env.EMAIL_PASSWORD
    }
});

async function sendEmail(to) {
    const info = await transporter.sendMail({
        from: `"${env.EMAIL_NAME || "ClumBot"}" <${env.EMAIL_USERNAME || "clumbot@example.com"}`,
        to: to,
        subject: "Testing",
        text: "This works?",
        html: "Seems like this does work!"
    });
    console.log("[INFO] Email sent: " + info.messageId);
}
sendEmail("scottie.crooks@ethereal.email");