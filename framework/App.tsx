import { SocialButton, Message } from './components';
import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { checkEmail, checkPassword, checkLogin } from './validation';

export default function App() {
    const savedEmail = localStorage.getItem('email');
    const sessionEmail = sessionStorage.getItem('email');

    const [email, setEmail] = useState(savedEmail || sessionEmail || '');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(Boolean(savedEmail));
    const [show, setShow] = useState(false);
    const [message, setMessage] = useState(
        savedEmail || sessionEmail ? 'Сессия восстановлена' : '',
    );
    const [color, setColor] = useState('green');
    const [snow, setSnow] = useState(true);

    const [flakes] = useState(() => {
        const arr = [];
        for (let i = 0; i < 25; i++) {
            arr.push({ left: Math.random() * 100 + '%', delay: -Math.random() * 8 + 's' });
        }
        return arr;
    });

    function login(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!checkEmail(email)) {
            setMessage('Введите корректную почту');
            setColor('red');
            return;
        }

        if (!checkPassword(password)) {
            setMessage('Пароль должен содержать не менее 8 символов');
            setColor('red');
            return;
        }

        if (!checkLogin(email, password)) {
            setMessage('Неверная почта или пароль');
            setColor('red');
            return;
        }

        localStorage.removeItem('email');
        sessionStorage.removeItem('email');

        if (remember) {
            localStorage.setItem('email', email);
        } else {
            sessionStorage.setItem('email', email);
        }

        setMessage('Вход выполнен успешно');
        setColor('green');
        setPassword('');
    }

    return (
        <>
            <header>
                <a className="logo" href="#">
                    Login
                </a>
                <button type="button" id="snow-button" onClick={() => setSnow(!snow)}>
                    {snow ? 'Отключить снег' : 'Включить снег'}
                </button>
            </header>

            <main>
                <section className="card">
                    <h1>Вход</h1>

                    <div className="social">
                        <SocialButton text="Войти через Google" />
                        <SocialButton text="Войти через Apple" />
                    </div>

                    <div className="divider">или</div>

                    <form id="login-form" onSubmit={login} noValidate>
                        <label htmlFor="email">Электронная почта</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Электронная почта"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <label htmlFor="password">Пароль</label>
                        <div className="password">
                            <input
                                type={show ? 'text' : 'password'}
                                id="password"
                                name="password"
                                placeholder="Пароль"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <button type="button" id="show" onClick={() => setShow(!show)}>
                                {show ? 'Скрыть' : 'Показать'}
                            </button>
                        </div>

                        <a href="#">Забыли пароль?</a>

                        <label className="remember">
                            <input
                                type="checkbox"
                                id="remember"
                                checked={remember}
                                onChange={(e) => setRemember(e.target.checked)}
                            />
                            Запомнить меня
                        </label>

                        <button type="submit" className="submit">
                            Войти
                        </button>
                        <Message text={message} color={color} />
                    </form>
                </section>

                <p className="register">
                    Нет аккаунта? <a href="#">Зарегистрироваться</a>
                </p>
            </main>

            <footer>
                <span>Login &copy; 2026</span>
                <a href="#">Пользовательское соглашение</a>
                <a href="#">Политика конфиденциальности</a>
            </footer>

            {snow && (
                <div id="snow" aria-hidden="true">
                    {flakes.map((flake, i) => (
                        <span
                            key={i}
                            className="snowflake"
                            style={{ left: flake.left, animationDelay: flake.delay }}
                        >
                            ❄
                        </span>
                    ))}
                </div>
            )}
        </>
    );
}
