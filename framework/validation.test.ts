import { test, expect } from 'vitest';
import { checkEmail, checkPassword, checkLogin } from './validation';

test('Правильная почта', () => {
    expect(checkEmail('yana@example.com')).toBe(true);
});

test('Неправильная почта', () => {
    expect(checkEmail('yanaexample.com')).toBe(false);
});

test('Достаточная длина пароля', () => {
    expect(checkPassword('Yana2026')).toBe(true);
});

test('Короткий пароль', () => {
    expect(checkPassword('123')).toBe(false);
});

test('Правильные данные для входа', () => {
    expect(checkLogin('yana@example.com', 'Yana2026')).toBe(true);
});

test('Неправильные данные для входа', () => {
    expect(checkLogin('yana@example.com', '12345678')).toBe(false);
});
