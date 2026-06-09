function normalizeTelegramId(value) {
  return value
    .trim()
    .replace(/^https?:\/\/t\.me\//i, "")
    .replace(/^t\.me\//i, "")
    .replace(/^@/, "");
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Method not allowed." });
  }

  const cleanId = normalizeTelegramId(String(req.body?.telegramId || ""));
  const isValidTelegramId = /^[A-Za-z0-9_]{5,32}$/.test(cleanId);

  if (!isValidTelegramId) {
    return res.status(400).json({
      message: "Please enter a valid Telegram username, for example @yourusername.",
    });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return res.status(503).json({
      message: "Telegram delivery is not configured yet. Please set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID.",
    });
  }

  const telegramId = `@${cleanId}`;
  const message = [
    "New TRX Trader early-access request",
    "",
    `Telegram ID: ${telegramId}`,
    `Submitted: ${new Date().toISOString()}`,
    "Source: TRX Trader coming-soon website",
  ].join("\n");

  const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
      disable_web_page_preview: true,
    }),
  });

  if (!response.ok) {
    return res.status(502).json({
      message: "Telegram could not receive the request. Please check the bot token and chat ID.",
    });
  }

  return res.status(200).json({
    message: `Thank you. Your request for ${telegramId} has been sent. We will contact you on Telegram when TRX Trader opens.`,
  });
}
