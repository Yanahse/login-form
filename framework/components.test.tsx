import { test, expect } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { SocialButton, Message } from './components';

test('Кнопка Google', () => {
    render(<SocialButton text="Войти через Google" />);
    expect(screen.getByRole('button').textContent).toBe('Войти через Google');
    cleanup();
});

test('Кнопка Apple', () => {
    render(<SocialButton text="Войти через Apple" />);
    expect(screen.getByRole('button').textContent).toBe('Войти через Apple');
    cleanup();
});

test('Сообщение об ошибке', () => {
    render(<Message text="Неверная почта или пароль" color="red" />);
    expect(screen.getByText('Неверная почта или пароль').style.color).toBe('red');
    cleanup();
});

test('Сообщение об успешном входе', () => {
    render(<Message text="Вход выполнен успешно" color="green" />);
    expect(screen.getByText('Вход выполнен успешно').style.color).toBe('green');
    cleanup();
});
