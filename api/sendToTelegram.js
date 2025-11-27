export default async function handler(req, res) {
	if (req.method !== 'POST') {
		return res.status(405).json({ message: 'Only POST allowed' })
	}

	const { email } = req.body

	const botToken = process.env.BOT_TOKEN
	const chatId = process.env.CHAT_ID

	const text = `Новая подписка: ${email}`

	const telegramURL = `https://api.telegram.org/bot${botToken}/sendMessage`

	await fetch(telegramURL, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			chat_id: chatId,
			text,
		}),
	})

	res.status(200).json({ message: 'Отправлено в Telegram!' })
}
