const frontPage = document.querySelector('#frontPage');
const dashboardPage = document.querySelector('#dashboardPage');
const openDashboard = document.querySelector('#openDashboard');
const backHome = document.querySelector('#backHome');

openDashboard?.addEventListener('click', () => {
  frontPage.classList.add('hidden');
  dashboardPage.classList.remove('hidden');
});

backHome?.addEventListener('click', () => {
  dashboardPage.classList.add('hidden');
  frontPage.classList.remove('hidden');
});
