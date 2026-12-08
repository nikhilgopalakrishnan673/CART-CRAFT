const { text } = require("express");
const nodeMailer = require("nodemailer");

const sendEmail = async function (email, subject, message) {
    try {
        const transporter =nodeMailer.createTransport({
            service:'Gmail',
            auth:{
                user:process.env.EMAIL_USER,
                pass:process.env.EMAIL_PASS
            }
        });
        const mailOptions={
            from:process.env.EMAIL_USER,
            to,
            subject,
            text
        };
        await transporter.sendMail(mailOptions)
    } catch(error){
          console.log("Error sending mail",error);
    }
};

module.exports = sendEmail;