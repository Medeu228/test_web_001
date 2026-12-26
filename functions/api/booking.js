export async function onRequestPost({ request, env }) {
  let data;
  try {
    data = await request.json();
  } catch {
    return new Response('Bad request', { status: 400 });
  }

  // скрытое поле заполняют только боты
  if (data?.company) return Response.json({ ok: true });

  const clean = (v) => String(v ?? '').trim().slice(0, 60);
  const [name, phone, service, date] = ['name', 'phone', 'service', 'date'].map((k) => clean(data?.[k]));
  if (!name || phone.replace(/\D/g, '').length < 10 || !service || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return new Response('Bad request', { status: 400 });
  }

  const text = `Новая заявка\nИмя: ${name}\nТелефон: ${phone}\nУслуга: ${service}\nДата: ${date}`;
  const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: env.CHAT_ID, text }),
  });

  return res.ok ? Response.json({ ok: true }) : new Response('Telegram error', { status: 502 });
}
