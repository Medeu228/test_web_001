const form = document.getElementById('form');
const status = document.getElementById('status');

// нельзя выбрать прошедшую дату
const now = new Date();
form.date.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const button = form.querySelector('button');
  button.disabled = true;
  status.textContent = 'Отправляем…';
  try {
    const res = await fetch('/api/booking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    if (!res.ok) throw new Error();
    form.reset();
    status.textContent = 'Заявка отправлена. Мы свяжемся с вами.';
  } catch {
    status.textContent = 'Не удалось отправить. Попробуйте ещё раз.';
  } finally {
    button.disabled = false;
  }
});
