// import nodemailer from "nodemailer";
// console.log("EMAIL_USER:", process.env.EMAIL_USER);
// console.log("EMAIL_PASS:", process.env.EMAIL_PASS);
// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

// export const sendOTP = async (email, otp) => {
//   await transporter.sendMail({
//     from: `"SecureAuth" <${process.env.EMAIL_USER}>`,
//     to: email,
//     subject: "Your SecureAuth OTP",
//     html: `
//       <h2>SecureAuth OTP Verification</h2>
//       <p>Your One-Time Password is:</p>
//       <h1>${otp}</h1>
//       <p>This OTP is valid for <b>5 minutes</b>.</p>
//     `,
//   });
// };





import nodemailer from "nodemailer";

export const sendOTP = async (email, otp) => {
  console.log("EMAIL_USER:", process.env.EMAIL_USER);
  console.log("EMAIL_PASS:", process.env.EMAIL_PASS);

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: `"SecureAuth" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your SecureAuth OTP",
    html: `
      <h2>SecureAuth OTP Verification</h2>
      <p>Your One-Time Password is:</p>
      <h1>${otp}</h1>
      <p>This OTP is valid for <b>5 minutes</b>.</p>
    `,
  });
};