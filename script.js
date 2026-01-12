// BACKEND_URL is defined inline in each HTML file

function submitTrial(e) {
  e.preventDefault();
  const nameEl = document.getElementById('trialName');
  const emailEl = document.getElementById('trialEmail');
  const companyEl = document.getElementById('trialCompany');
  const useCaseEl = document.getElementById('trialUseCase');
  const outputEl = document.getElementById('trialOutput');

  const payload = {
    name: nameEl.value,
    email: emailEl.value,
    company: companyEl.value,
    useCase: useCaseEl.value
  };

  fetch(`${BACKEND_URL}/api/trial`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
    .then(r => r.json())
    .then(data => {
      if (outputEl) outputEl.textContent = JSON.stringify(data, null, 2);
    })
    .catch(err => {
      console.error('Trial error:', err);
      if (outputEl) outputEl.textContent = 'Error submitting trial.';
    });
}

// Optional: brand fetch for index
document.addEventListener('DOMContentLoaded', () => {
  const taglineEl = document.getElementById('brandTagline');
  if (!taglineEl || typeof BACKEND_URL === 'undefined') return;

  fetch(`${BACKEND_URL}/api/brand`)
    .then(r => r.json())
    .then(brand => {
      if (brand.tagline) taglineEl.textContent = brand.tagline;
    })
    .catch(() => {});
});
