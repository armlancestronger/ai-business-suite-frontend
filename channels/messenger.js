function sendViaMessenger(context, message, extra) {
  const payload = {
    message,
    prospect: (extra && extra.prospect) || context || 'Visitor'
  };

  return fetch(`${BACKEND_URL}/api/sales-chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }).then(r => r.json());
}
