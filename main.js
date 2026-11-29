document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile navigation toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Live call timer & rotating sign-to-text preview on index.html
  const timerEl = document.getElementById('callTimer');
  const captionEl = document.getElementById('liveCaption');

  if (timerEl && captionEl) {
    let totalSeconds = 4 * 60 + 12; // Starts at 04:12
    const sampleCaptions = [
      'Hi! Nice to meet you.',
      'Can you see my signs clearly?',
      'Let’s review the project notes together.',
      'Thank you for joining the call!'
    ];
    let phraseIndex = 0;

    setInterval(() => {
      totalSeconds += 1;
      const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
      const secs = String(totalSeconds % 60).padStart(2, '0');
      timerEl.textContent = `LIVE ${mins}:${secs}`;

      if (totalSeconds % 5 === 0) {
        phraseIndex = (phraseIndex + 1) % sampleCaptions.length;
        captionEl.textContent = sampleCaptions[phraseIndex];
      }
    }, 1000);
  }

  // 3. Waitlist form handling on reserve.html
  const waitlistForm = document.getElementById('waitlistForm');
  const emailInput = document.getElementById('emailInput');
  const formFeedback = document.getElementById('formFeedback');

  if (waitlistForm && emailInput && formFeedback) {
    waitlistForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      formFeedback.className = 'form-feedback';

      if (!isValidEmail) {
        formFeedback.textContent = 'Please enter a valid email address.';
        formFeedback.classList.add('error');
        emailInput.focus();
        return;
      }

      formFeedback.textContent = `You're on the list! Updates will be sent to ${email}.`;
      formFeedback.classList.add('success');
      waitlistForm.reset();
    });
  }
});