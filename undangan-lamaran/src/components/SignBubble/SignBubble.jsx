import { useEffect, useState } from 'react';
import './SignBubble.css';

const VISIBLE_MS = 5500;

/** Gelembung teks saat pemain melewati papan. Hilang sendiri setelah beberapa detik. */
export default function SignBubble({ sign }) {
  const [hiddenKey, setHiddenKey] = useState(null);
  const visible = sign != null && sign.key !== hiddenKey;

  useEffect(() => {
    if (!sign) return;
    const timer = setTimeout(() => setHiddenKey(sign.key), VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [sign]);

  return (
    <div className={`sign-bubble${visible ? ' is-visible' : ''}`} aria-live="polite">
      <b className="sign-bubble__title">{sign?.title}</b>
      <span>{sign?.text}</span>
    </div>
  );
}
