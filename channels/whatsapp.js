function sendViaWhatsApp(context, message, extra) {
  const payload = {
    message,
    channel: 'whatsapp',
    ...(extra || {})
  };

  return fetch(`${BACKEND_URL}/api/support`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }).then(r => r.json());
}
