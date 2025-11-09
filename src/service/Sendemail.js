import nodemailer from "nodemailer";

const Send_email = async (to, subject, html, attachments) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    secure: false,
    auth: {
      user: process.env.MY_EMAIL,
      pass: process.env.EMAIL_PASSWORD,
    },
    tls: {
      rejectUnauthorized: false,
    },
  });
  const info = await transporter.sendMail({
    from: '"M:Adel nabil" <process.env.MY_EMAIL>',
    to: to,
    subject: subject,
    html: html,
    attachments: attachments ? attachments : [],
  });
  if (info.accepted.length) {
    return true;
  }
  return false;
};

export default Send_email;
