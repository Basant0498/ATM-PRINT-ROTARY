const loginPage = document.querySelector('#loginPage');
const appShell = document.querySelector('#appShell');
const loginForm = document.querySelector('#loginForm');
const loginButton = document.querySelector('#loginButton');
const loginError = document.querySelector('#loginError');
const logoutButton = document.querySelector('#logoutButton');
const productLinks = document.querySelectorAll('.product-link');
const printingView = document.querySelector('#printingView');
const wipView = document.querySelector('#wipView');
const pageTitle = document.querySelector('#pageTitle');
const wipEyebrow = document.querySelector('#wipEyebrow');
const greetingName = document.querySelector('#greetingName');
const profileName = document.querySelector('#profileName');
const profileRole = document.querySelector('#profileRole');

// Demo users. Add another object here to create another login.
// This is frontend-only; use a backend/database for production authentication.
const USERS = [
  { username: 'admin', password: 'admin123', name: 'Basant Kumar', role: 'Administrator' },
  { username: 'operator1', password: 'print123', name: 'Printing Operator', role: 'Operator' }
];
const views = { foil: { label: 'FOIL FMS', title: 'Foil FMS Dashboard' }, rf: { label: 'RF FMS', title: 'RF FMS Dashboard' } };

function showApp() {
  loginPage.classList.add('hidden');
  appShell.classList.remove('hidden');
  const user = JSON.parse(sessionStorage.getItem('atmUser') || 'null');
  if (user) {
    const firstName = user.name.split(' ')[0];
    greetingName.textContent = firstName;
    profileName.textContent = user.name;
    profileRole.textContent = user.role;
  }
}

function showLogin() {
  appShell.classList.add('hidden');
  loginPage.classList.remove('hidden');
  loginForm.reset();
}

if (sessionStorage.getItem('atmLoggedIn') === 'true') showApp();

function attemptLogin() {
  const username = document.querySelector('#username').value.trim();
  const password = document.querySelector('#password').value;
  const user = USERS.find((item) => item.username === username && item.password === password);
  if (user) {
    sessionStorage.setItem('atmUser', JSON.stringify({ username: user.username, name: user.name, role: user.role }));
    sessionStorage.setItem('atmLoggedIn', 'true');
    loginError.textContent = '';
    showApp();
  } else {
    loginError.textContent = 'Incorrect username or password.';
  }
}

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  attemptLogin();
});

loginButton.addEventListener('click', (event) => {
  event.preventDefault();
  attemptLogin();
});

logoutButton.addEventListener('click', () => {
  sessionStorage.removeItem('atmLoggedIn');
  showLogin();
});

productLinks.forEach((link) => link.addEventListener('click', () => {
  const view = link.dataset.view;
  productLinks.forEach((item) => item.classList.toggle('active', item === link));
  const isPrinting = view === 'printing';
  printingView.classList.toggle('hidden', !isPrinting);
  wipView.classList.toggle('hidden', isPrinting);
  pageTitle.textContent = isPrinting ? 'Printing & Rotary Dashboard' : views[view].title;
  if (!isPrinting) wipEyebrow.textContent = views[view].label;
}));
