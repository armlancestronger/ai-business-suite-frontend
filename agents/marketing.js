function callMarketing() {
  const inputEl = document.getElementById('marketingInput');
  const outputEl = document.getElementById('marketingOutput');
  const message = inputEl ? inputEl.value : '';

  sendViaSocial('Campaign Demo', message, {})
    .then(data => {
      if (outputEl) outputEl.textContent = JSON.stringify(data, null, 2);
    })
    .catch(err => {
      console.error('Marketing error:', err);
      if (outputEl) outputEl.textContent = 'Error talking to backend.';
    });
}
