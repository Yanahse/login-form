interface ButtonProps {
    text: string;
}

export function SocialButton({ text }: ButtonProps) {
    return <button type="button">{text}</button>;
}

interface MessageProps {
    text: string;
    color: string;
}

export function Message({ text, color }: MessageProps) {
    return (
        <p id="message" aria-live="polite" style={{ color }}>
            {text}
        </p>
    );
}
