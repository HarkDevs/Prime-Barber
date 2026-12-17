/**
 * Telegram bot integratsiyasi.
 * Bot token va admin chat ID — loyiha talabiga muvofiq.
 * DIQQAT: Production muhitda tokenni backend orqali yuborish tavsiya etiladi.
 */
const BOT_TOKEN = '9108384590:AAHf1VQcJy9MRC2dMSJbfjGhJ2UOxcKI6ss'
const ADMIN_CHAT_ID = '6037908409'
const API_BASE = `https://api.telegram.org/bot${BOT_TOKEN}`

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

export function buildOrderMessage(order) {
  const services = Array.isArray(order.services)
    ? order.services.join(', ')
    : order.service || '—'
  return (
    `🆕 <b>YANGI BUYURTMA — PrimeBarber</b>\n` +
    `━━━━━━━━━━━━━━━━━━━\n` +
    `🆔 <b>Buyurtma ID:</b> <code>${escapeHtml(order.id || '—')}</code>\n` +
    `👤 <b>Mijoz:</b> ${escapeHtml(order.name)}\n` +
    `📞 <b>Telefon:</b> ${escapeHtml(order.phone)}\n` +
    (order.email ? `📧 <b>Email:</b> ${escapeHtml(order.email)}\n` : '') +
    `💈 <b>Xizmat:</b> ${escapeHtml(services)}\n` +
    `💰 <b>Narx:</b> ${escapeHtml(String(order.price || '—'))} so'm\n` +
    `📅 <b>Sana:</b> ${escapeHtml(order.date || '—')}\n` +
    `⏰ <b>Vaqt:</b> ${escapeHtml(order.time || '—')}\n` +
    (order.barber ? `💇 <b>Sartarosh:</b> ${escapeHtml(order.barber)}\n` : '') +
    (order.notes ? `📝 <b>Izoh:</b> ${escapeHtml(order.notes)}\n` : '') +
    `━━━━━━━━━━━━━━━━━━━\n` +
    `🕐 <b>Yuborilgan vaqt:</b> ${new Date(order.createdAt).toLocaleString('uz-UZ')}`
  )
}

export async function sendOrderToTelegram(order) {
  const text = buildOrderMessage(order)

  const payload = {
    chat_id: ADMIN_CHAT_ID,
    text,
    parse_mode: 'HTML',
    disable_web_page_preview: true,
  }

  // 1) text message yuborish
  const res = await fetch(`${API_BASE}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  let data = {}
  try {
    data = await res.json()
  } catch {
    /* noop */
  }

  if (!res.ok || data.ok === false) {
    // Fallback: chat_id da muammo bo'lsa, getUpdates orqali admin chat_id ni aniqlashga urinamiz
    const fallback = await tryFallbackSend(text)
    if (fallback) return { success: true, fallback: true }
    return {
      success: false,
      error: data.description || "Telegramga yuborishda xatolik",
    }
  }

  return { success: true, messageId: data.result?.message_id }
}

async function tryFallbackSend(text) {
  try {
    const updRes = await fetch(`${API_BASE}/getUpdates`)
    const upd = await updRes.json()
    if (!upd.ok || !Array.isArray(upd.result)) return false

    const ids = new Set()
    upd.result.forEach((u) => {
      const cid = u?.message?.chat?.id || u?.callback_query?.message?.chat?.id
      if (cid) ids.add(cid)
    })
    if (ids.size === 0) return false

    for (const cid of ids) {
      const r = await fetch(`${API_BASE}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: cid,
          text,
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
      })
      const d = await r.json().catch(() => ({}))
      if (r.ok && d.ok) return true
    }
    return false
  } catch {
    return false
  }
}