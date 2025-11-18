import axios from "axios";

const EVOLUTION_API_URL = "https://evolution-api-reder.onrender.com";
const EVOLUTION_API_KEY = "ice-evolution-key-2024";
const INSTANCE_NAME = "IceKiss_Principal";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método não permitido" });
  }

  const { event, data } = req.body;

  // Exemplo: responder automaticamente "oi" com saudação
  if (
    (event === "messages.upsert" || event === "MESSAGES_UPSERT") &&
    data &&
    data.message &&
    (data.message.conversation || data.message.extendedTextMessage)
  ) {
    const phoneNumber = data.key?.remoteJid;
    const messageText = data.message.conversation || data.message.extendedTextMessage?.text || "";
    const pushName = data.pushName || "Cliente";

    // Exemplo de resposta automática simples
    let resposta = "";
    if (messageText.trim().toLowerCase() === "oi") {
      resposta = `Oi ${pushName}! Eu sou a IcE, assistente virtual da IceKiss! Como posso te ajudar?`;
    } else {
      resposta = "Recebido! Em breve um atendente irá te responder.";
    }

    // Enviar resposta pelo Evolution API
    await axios.post(
      `${EVOLUTION_API_URL}/message/sendText/${INSTANCE_NAME}`,
      {
        to: phoneNumber,
        text: resposta
      },
      {
        headers: { "apikey": EVOLUTION_API_KEY }
      }
    );
  }

  res.json({ sucesso: true });
}
