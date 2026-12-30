const loginPage = document.querySelector('#loginPage');
const appShell = document.querySelector('#appShell');
const loginForm = document.querySelector('#loginForm');
const loginButton = document.querySelector('#loginButton');
const loginError = document.querySelector('#loginError');
const logoutButton = document.querySelector('#logoutButton');
const productLinks = document.querySelectorAll('.product-link');
const printingView = document.querySelector('#printingView');
const productionBillingView = document.querySelector('#productionBillingView');
const foilView = document.querySelector('#foilView');
const wipView = document.querySelector('#wipView');
const pageTitle = document.querySelector('#pageTitle');
const wipEyebrow = document.querySelector('#wipEyebrow');
const greetingName = document.querySelector('#greetingName');
const profileName = document.querySelector('#profileName');
const profileRole = document.querySelector('#profileRole');
const currentDate = document.querySelector('#currentDate');
const greetingText = document.querySelector('#greetingText');
const sidebarToggle = document.querySelector('#sidebarToggle');
const appShellElement = document.querySelector('#appShell');

// Demo users. Add another object here to create another login.
// This is frontend-only; use a backend/database for production authentication.
const USERS = [
  { username: 'admin', password: 'admin123', name: 'Basant Kumar', role: 'Administrator' },
  { username: 'operator1', password: 'print123', name: 'Printing Operator', role: 'Operator' }
];
const views = { productionBilling: { label: 'PRODUCTION & BILLING', title: 'Production & Billing Dashboard' }, foil: { label: 'FOIL FMS', title: 'Foil FMS Workspace' }, rf: { label: 'RF FMS', title: 'RF FMS Dashboard' } };

function updateTimeGreeting() {
  const now = new Date();
  const hour = Number(new Intl.DateTimeFormat('en-IN', { hour: 'numeric', hour12: false, timeZone: 'Asia/Kolkata' }).format(now));
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : hour < 21 ? 'Good evening' : 'Good night';
  const formattedDate = new Intl.DateTimeFormat('en-IN', {
    weekday: 'long', day: '2-digit', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata'
  }).format(now).toUpperCase();
  greetingText.textContent = greeting;
  currentDate.textContent = formattedDate;
}

updateTimeGreeting();
setInterval(updateTimeGreeting, 60000);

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

sidebarToggle.addEventListener('click', () => {
  const isCollapsed = appShellElement.classList.toggle('sidebar-collapsed');
  sidebarToggle.setAttribute('aria-expanded', String(!isCollapsed));
  sidebarToggle.setAttribute('aria-label', isCollapsed ? 'Show sidebar' : 'Hide sidebar');
});

productLinks.forEach((link) => link.addEventListener('click', () => {
  const view = link.dataset.view;
  productLinks.forEach((item) => item.classList.toggle('active', item === link));
  const isPrinting = view === 'printing';
  const isProductionBilling = view === 'productionBilling';
  const isFoil = view === 'foil';
  printingView.classList.toggle('hidden', !isPrinting);
  productionBillingView.classList.toggle('hidden', !isProductionBilling);
  foilView.classList.toggle('hidden', !isFoil);
  wipView.classList.toggle('hidden', isPrinting || isProductionBilling || isFoil);
  pageTitle.textContent = isPrinting ? 'Printing & Rotary Dashboard' : views[view].title;
  if (!isPrinting && !isProductionBilling && !isFoil) wipEyebrow.textContent = views[view].label;
}));
