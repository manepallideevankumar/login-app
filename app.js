// ── DOM refs ──────────────────────────────────────
const form          = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const usernameField = document.getElementById('usernameField');
const passwordField = document.getElementById('passwordField');
const togglePw      = document.getElementById('togglePw');
const eyeIcon       = document.getElementById('eyeIcon');
const successMsg    = document.getElementById('successMsg');

// ── Password visibility toggle ─────────────────────
togglePw.addEventListener('click', () => {
  const isHidden = passwordInput.type === 'password';
  passwordInput.type = isHidden ? 'text' : 'password';

  // swap eye icon
  eyeIcon.innerHTML = isHidden
    ? `<path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C5 20 1 12 1 12a18.1 18.1 0 0 1 5.06-6.06M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.1 18.1 0 0 1-2.16 3.19M1 1l22 22"/>
       <circle cx="12" cy="12" r="3"/>`
    : `<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/>
       <circle cx="12" cy="12" r="3"/>`;
});

// ── Clear error on typing ──────────────────────────
usernameInput.addEventListener('input', () => clearError(usernameField));
passwordInput.addEventListener('input', () => clearError(passwordField));

// ── Validation helpers ─────────────────────────────
function clearError(field) {
  field.classList.remove('has-error');
}

function showError(field) {
  field.classList.add('has-error');
}

function validate() {
  let valid = true;

  if (!usernameInput.value.trim()) {
    showError(usernameField);
    valid = false;
  } else {
    clearError(usernameField);
  }

  if (!passwordInput.value.trim()) {
    showError(passwordField);
    valid = false;
  } else {
    clearError(passwordField);
  }

  return valid;
}

// ── Form submit ────────────────────────────────────
form.addEventListener('submit', (e) => {
  e.preventDefault();
  successMsg.style.display = 'none';

  if (!validate()) return;

  // Simulate login
  const btn = document.getElementById('loginBtn');
  btn.disabled = true;
  btn.querySelector('.btn-text').textContent = 'Signing in…';

  setTimeout(() => {
    btn.disabled = false;
    btn.querySelector('.btn-text').textContent = 'Sign In';
    successMsg.style.display = 'block';

    // Reset form after short delay
    setTimeout(() => {
      form.reset();
      successMsg.style.display = 'none';
    }, 2500);
  }, 1200);
});
