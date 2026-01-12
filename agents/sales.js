function callSalesEmail() {
  const inputEl = document.getElementById('salesEmailInput');
  const outputEl = document.getElementById('salesEmailOutput');
  const message = inputEl ? inputEl.value : '';

  sendViaEmail('Demo Prospect', message, {})
    .then(data => {
      if (outputEl) outputEl.textContent = JSON.stringify(data, null, 2);
    })
    .catch(err => {
      console.error('Sales email error:', err);
      if (outputEl) outputEl.textContent = 'Error talking to backend.';
    });
}

function callSalesChat() {
  const inputEl = document.getElementById('salesChatInput');
  const outputEl = document.getElementById('salesChatOutput');
  const message = inputEl ? inputEl.value : '';

  sendViaMessenger('Demo Visitor', message, {})
    .then(data => {
      if (outputEl) outputEl.textContent = JSON.stringify(data, null, 2);
    })
    .catch(err => {
      console.error('Sales chat error:', err);
      if (outputEl) outputEl.textContent = 'Error talking to backend.';
    });
}
