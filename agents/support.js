function callSupport() {
  const inputEl = document.getElementById('supportInput');
  const outputEl = document.getElementById('supportOutput');
  const message = inputEl ? inputEl.value : '';

  // Route via WhatsApp channel for demo
  sendViaWhatsApp('Support Demo', message, {})
    .then(data => {
      if (outputEl) outputEl.textContent = JSON.stringify(data, null, 2);
    })
    .catch(err => {
      console.error('Support error:', err);
      if (outputEl) outputEl.textContent = 'Error talking to backend.';
    });
}
