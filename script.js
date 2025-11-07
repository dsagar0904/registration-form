// Elements
const loginForm = document.getElementById('loginForm');
const loginSection = document.getElementById('login-section');
const eventSection = document.getElementById('event-section');
const welcome = document.getElementById('welcome');
const eventForm = document.getElementById('eventForm');
const logoutBtn = document.getElementById('logoutBtn');

// Login handler
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const role = document.getElementById('role').value;
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  if (!role || !username || !password) {
    alert('⚠️ Please fill all login fields!');
    return;
  }

  // Demo access, you can add real auth later
  loginSection.classList.add('hidden');
  eventSection.classList.remove('hidden');
  welcome.textContent = `Welcome ${role.toUpperCase()} ${username}! 🎉 Select your event below.`;
});

// Event registration handler
eventForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const eventType = document.getElementById('eventType').value;
  const eventDate = document.getElementById('eventDate').value;
  const participantName = document.getElementById('participantName').value.trim();

  if (!eventType || !eventDate || !participantName) {
    alert('⚠️ Please fill all event fields!');
    return;
  }

  alert(`✅ Registration Successful!\nEvent: ${eventType}\nDate: ${eventDate}\nParticipant: ${participantName}`);
  eventForm.reset();
});

// Logout handler
logoutBtn.addEventListener('click', () => {
  eventSection.classList.add('hidden');
  loginSection.classList.remove('hidden');
  loginForm.reset();
});
