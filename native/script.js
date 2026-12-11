const form = document.getElementById('login-form');
const email = document.getElementById('email');
const password = document.getElementById('password');
const remember = document.getElementById('remember');
const message = document.getElementById('message');
const show = document.getElementById('show');

function checkEmail(value) {
    const at = value.indexOf('@');
    const dot = value.lastIndexOf('.');

    return at > 0 && dot > at + 1 &&
        dot < value.length - 1 &&
        at === value.lastIndexOf('@') &&
        !value.includes(' ');
}

const checkPassword = (value) => value.length >= 8;

form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!checkEmail(email.value)) {
        message.textContent = 'Введите корректную почту';
        message.style.color = 'red';
        return;
    }

    if (!checkPassword(password.value)) {
        message.textContent = 'Пароль должен содержать не менее 8 символов';
        message.style.color = 'red';
        return;
    }

    if (email.value !== 'yana@example.com' || password.value !== 'Yana2026') {
        message.textContent = 'Неверная почта или пароль';
        message.style.color = 'red';
        return;
    }

    localStorage.removeItem('email');
    sessionStorage.removeItem('email');

    if (remember.checked) {
        localStorage.setItem('email', email.value);
    } else {
        sessionStorage.setItem('email', email.value);
    }

    message.textContent = 'Вход выполнен успешно';
    message.style.color = 'green';
    password.value = '';
});

show.addEventListener('click', () => {
    if (password.type === 'password') {
        password.type = 'text';
        show.textContent = 'Скрыть';
    } else {
        password.type = 'password';
        show.textContent = 'Показать';
    }
});

const savedEmail = localStorage.getItem('email');
const sessionEmail = sessionStorage.getItem('email');

if (savedEmail || sessionEmail) {
    email.value = savedEmail || sessionEmail;
    remember.checked = Boolean(savedEmail);
    message.textContent = 'Сессия восстановлена';
    message.style.color = 'green';
}
const snow = document.getElementById('snow');

for (let i = 0; i < 25; i++) {
    const flake = document.createElement('span');

    flake.className = 'snowflake';
    flake.textContent = '❄';
    flake.style.left = Math.random() * 100 + '%';
    flake.style.animationDelay = -Math.random() * 8 + 's';

    snow.appendChild(flake);
}

const snowButton = document.getElementById('snow-button');

snowButton.addEventListener('click', () => {
    if (snow.style.display === 'none') {
        snow.style.display = 'block';
        snowButton.textContent = 'Отключить снег';
    } else {
        snow.style.display = 'none';
        snowButton.textContent = 'Включить снег';
    }
});