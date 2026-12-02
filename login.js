const loginSection = document.getElementById('login');
const registerSection = document.getElementById('register');

function showMode() {
    const isRegister = location.hash === '#register';
    loginSection.hidden = isRegister;
    registerSection.hidden = !isRegister;
}

window.addEventListener('hashchange', showMode);
showMode();