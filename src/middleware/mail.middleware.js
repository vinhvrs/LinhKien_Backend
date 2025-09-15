// const { google } = require("googleapis");
// const nodemailer = require("nodemailer");
// const dotenv = require("dotenv");
// dotenv.config();

const OTP = require("../models/OTP.js");
const User = require("../models/User.model.js");
const Email = require("../service/mail.service.js");

// const oAuth2Client = new google.auth.OAuth2(
//     process.env.GOOGLE_CLIENT_ID,
//     process.env.GOOGLE_CLIENT_SECRET,
//     process.env.GOOGLE_REDIRECT_URI
// );
// oAuth2Client.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN });

async function sendVerificationEmail(user) {
    // const accessToken = await oAuth2Client.getAccessToken();
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    await OTP.create({ _userId: user._id, code: code });

    // const transport = nodemailer.createTransport({
    //     service: "gmail",
    //     auth: {
    //         type: "OAuth2",
    //         user: process.env.EMAIL_USER,
    //         clientId: process.env.GOOGLE_CLIENT_ID,
    //         clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    //         refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
    //         accessToken: accessToken.token,
    //     },
    // });

    // await transport.sendMail({
    //     from: `"Support Team" <${process.env.EMAIL_USER}>`,
    //     to: user.email,
    //     subject: "Xác thực tài khoản của bạn",
    //     html: `<p>Mã OTP của bạn là: <b>${code}</b></p>`,
    // });

    await Email.sendEmail(
        user.email,
        "Xác thực tài khoản của bạn",
        `<p>Mã OTP của bạn là: <b>${code}</b></p>`
    );
}

async function verifyEmail(req, res) {
    try {
        const { userId, code } = req.body;
        console.log(userId, code);
        const OTPDoc = await OTP.findOne({ _userId: userId, code });

        if (!OTPDoc) {
            return res.status(400).json({ error: 'Invalid or expired OTP' });
        }

        if (Date.parse(OTPDoc.expireAt) < Date.now()) {
            await OTP.deleteOne({
                _id: OTPDoc._id
            });
            return res.status(400).json({ error: 'OTP has expired' });
        }

        await User.updateOne({ _id: userId }, { status: 'active' });
        await OTP.deleteOne({ _id: OTPDoc._id });
        res.status(200).json({ message: 'Email verified successfully' });
    } catch (error) {
        console.error('Error verifying email:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}

module.exports = { sendVerificationEmail, verifyEmail };
