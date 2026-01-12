function sendViaEmail(context, message, extra) {
  const payload = {
    message,
    prospect: (extra && extra.prospect) || context || 'Prospect'
  };

  return fetch(`${BACKEND_URL}/api/sales-email`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }).then(r => r.json());
}
