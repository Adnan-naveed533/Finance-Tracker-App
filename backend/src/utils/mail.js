import nodemailer from "nodemailer";

export const sendMail = async (email, subject, template) => {
    try {
        const config = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.SENDER_EMAIL,
                pass: process.env.SENDER_PASSWORD,
            }
        });

        // 🔥 LOCAL TESTING TRICK: 
        // Agar environment DEV hai, toh asal user ke bajaye aapke apne SENDER_EMAIL par mail jayegi
        const recipientEmail = process.env.ENVIRONMENT === "DEV" ? process.env.SENDER_EMAIL : email;

        // Taake aapko pata chale ke yeh mail kis random user ke liye thi, hum subject line mein original email jod dete hain
        const modifiedSubject = process.env.ENVIRONMENT === "DEV" ? `[DEV MODE - Sent to: ${email}] ${subject}` : subject;

        const options = {
            from: process.env.SENDER_EMAIL,
            to: recipientEmail, // Yahan badlao kiya hai
            subject: modifiedSubject, // Yahan badlao kiya hai
            html: template
        }

        await config.sendMail(options);
        return true;

    } catch (err) {
        console.error("Email Sending Error:", err); // Taake error console mein dikhe agar kuch galat ho
        return false;
    }
}