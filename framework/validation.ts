export function checkEmail(value: string): boolean {
    const at = value.indexOf('@');
    const dot = value.lastIndexOf('.');
    return (
        at > 0 &&
        dot > at + 1 &&
        dot < value.length - 1 &&
        at === value.lastIndexOf('@') &&
        !value.includes(' ')
    );
}

export const checkPassword = (value: string): boolean => value.length >= 8;

export function checkLogin(email: string, password: string): boolean {
    return email === 'yana@example.com' && password === 'Yana2026';
}
