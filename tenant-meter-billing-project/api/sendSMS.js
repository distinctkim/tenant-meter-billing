import twilio from "twilio";

export default async function handler(req, res) {

  const client = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
  );

  const { phone, message } = req.body;

  try {

    const msg = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: phone
    });

    res.json({
      status: "sent",
      id: msg.sid
    });

  } catch (error) {

    res.status(500).json({
      status: "failed",
      error: error.message
    });

  }
}
