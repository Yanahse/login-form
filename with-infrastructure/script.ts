import { checkEmail, checkPassword, checkLogin } from './validation';

const form = document.getElementById('login-form') as HTMLFormElement;
const email = document.getElementById('email') as HTMLInputElement;
const password = document.getElementById('password') as HTMLInputElement;
const remember = document.getElementById('remember') as HTMLInputElement;
const message = document.getElementById('message') as HTMLElement;
const show = document.getElementById('show') as HTMLButtonElement;

interface LoginData {
    email: string;
    password: string;
    remember: boolean;
}

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const data: LoginData = {
        email: email.value,
        password: password.value,
        remember: remember.checked,
    };

    if (!checkEmail(data.email)) {
        message.textContent = 'Введите корректную почту';
        message.style.color = 'red';
        return;
    }

    if (!checkPassword(data.password)) {
        message.textContent = 'Пароль должен содержать не менее 8 символов';
        message.style.color = 'red';
        return;
    }

    if (!checkLogin(data.email, data.password)) {
        message.textContent = 'Неверная почта или пароль';
        message.style.color = 'red';
        return;
    }

    localStorage.removeItem('email');
    sessionStorage.removeItem('email');

    if (data.remember) {
        localStorage.setItem('email', data.email);
    } else {
        sessionStorage.setItem('email', data.email);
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
    email.value = savedEmail || sessionEmail || '';
    remember.checked = Boolean(savedEmail);
    message.textContent = 'Сессия восстановлена';
    message.style.color = 'green';
}

const snow = document.getElementById('snow') as HTMLElement;

for (let i = 0; i < 25; i++) {
    const flake = document.createElement('span');

    flake.className = 'snowflake';
    flake.textContent = '❄';
    flake.style.left = Math.random() * 100 + '%';
    flake.style.animationDelay = -Math.random() * 8 + 's';

    snow.appendChild(flake);
}

const snowButton = document.getElementById('snow-button') as HTMLButtonElement;

snowButton.addEventListener('click', () => {
    if (snow.style.display === 'none') {
        snow.style.display = 'block';
        snowButton.textContent = 'Отключить снег';
    } else {
        snow.style.display = 'none';
        snowButton.textContent = 'Включить снег';
    }
});
