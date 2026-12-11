export const sendEmail = async ({ email, subject, message }) => {
  const credentials = Buffer.from(
    process.env.MAILJET_API_KEY + ":" + process.env.MAILJET_SECRET_KEY,
  ).toString("base64");

  const response = await fetch("https://api.mailjet.com/v3.1/send", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Basic " + credentials,
    },
    body: JSON.stringify({
      Messages: [
        {
          From: { Email: process.env.SMTP_MAIL, Name: "MERN Auth" },
          To: [{ Email: email }],
          Subject: subject,
          HTMLPart: message,
        },
      ],
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error("Email sending failed: " + errorText);
  }
};