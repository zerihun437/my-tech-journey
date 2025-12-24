
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
});


const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !password || !message) {
    alert('Please fill in all fields.');
    e.preventDefault(); 
    return;
  }

  if (!validateEmail(email)) {
    alert('Please enter a valid email address.');
    e.preventDefault();
    return;
  }

  if (password.length < 6) {
    alert('Password must be at least 6 characters long.');
    e.preventDefault();
    return;
  }


  alert('Form submitted successfully!');
});

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}