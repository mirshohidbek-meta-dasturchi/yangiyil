const express = require('express');
const D = require('../catalog.js');
const app = express();
app.use(express.json({ limit: '20kb' }));
const sent = new Set(); // takroriy buyurtmadan himoya (bitta server nusxasi ichida)

app.post('*', async (req, res) => {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = process.env;
  const b = req.body || {};
  const s = (v, n) => String(v || '').trim().slice(0, n);
  const name = s(b.name, 80), phone = s(b.phone, 20), address = s(b.address, 200), id = s(b.orderId, 60);
  if (name.length < 3 || !/^\+?[0-9 ()-]{9,20}$/.test(phone) || address.length < 5 || !id ||
      !Array.isArray(b.items) || !b.items.length || b.items.length > 40) return res.status(400).json({ ok: false });
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || req.headers.host;
  let total = 0;
  const lines = [];
  for (const x of b.items) {
    const p = D.products.find(p => p.id === Number(x?.id));
    const k = p && Object.hasOwn(D.sizes[p.type], x.size) ? D.sizes[p.type][x.size] : 0;
    if (!p || !p.stock || !k || !Number.isInteger(x.qty) || x.qty < 1 || x.qty > 99) return res.status(400).json({ ok: false });
    const one = Math.round(p.price * k / 1000) * 1000;
    total += one * x.qty;
    lines.push(`- ${p.name.uz}\n  Rasm: https://${host}/${p.image}\n  O‘lchami: ${x.size} sm\n  Soni: ${x.qty}\n  Bir dona: ${one} so‘m\n  Umumiy: ${one * x.qty} so‘m`);
  }
  if (!token || !chat) return res.status(500).json({ ok: false });
  if (sent.has(id)) return res.json({ ok: true });
  sent.add(id);
  const text = `🎄 YANGIYIL — YANGI BUYURTMA\n№ ${id}\n\n👤 Xaridor: ${name}\n📞 Telefon: ${phone}\n📍 Manzil: ${address}\n📝 Izoh: ${s(b.note, 300) || '-'}\n\n🛒 Mahsulotlar:\n${lines.join('\n')}\n\n💰 Jami summa: ${total} so‘m\n🕒 Vaqt: ${new Date().toLocaleString('ru-RU', { timeZone: 'Asia/Tashkent' })}`;
  try {
    for (let i = 0; i < text.length; i += 4000) {
      const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chat, text: text.slice(i, i + 4000) }),
        signal: AbortSignal.timeout(8000)
      });
      if (!(await r.json()).ok) throw new Error('telegram');
    }
    res.json({ ok: true });
  } catch {
    sent.delete(id);
    res.status(502).json({ ok: false });
  }
});
module.exports = app;
