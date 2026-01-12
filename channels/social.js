function sendViaSocial(context, message, extra) {
  const payload = {
    message,
    channel: 'social',
    ...(extra || {})
  };

  return fetch(`${BACKEND_URL}/api/marketing`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }).then(r => r.json());
}
