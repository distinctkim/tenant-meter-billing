export default async function handler(req, res) {

  const { MessageSid, MessageStatus } = req.body;

  console.log("Delivery update", MessageSid, MessageStatus);

  res.status(200).send("ok");
}
