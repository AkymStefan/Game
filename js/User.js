const openOptions = document.getElementById('Open-Options');
const userOptions = document.getElementById('Options');
const back = document.querySelector('.User__Arrow');

openOptions.addEventListener('click', () => {
    userOptions.classList.add('active-options');
});

back.addEventListener('click', () => {
    userOptions.classList.remove('active-options');
});