import fetch from "node-fetch";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).send({ error: "Only POST allowed" });
    return;
  }

  const { message } = req.body;

  if (!message) {
    res.status(400).send({ error: "Missing message in body" });
    return;
  }

  try {
    const response = await fetch(
      "https://api-inference.huggingface.co/models/mistral-inference/mistral-7b",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.HF_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: message,
          options: { wait_for_model: true },
        }),
      }
    );

    const data = await response.json();
    res.status(200).json({ response: data[0]?.generated_text || "No output" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
