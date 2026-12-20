import { useEffect, useState } from 'react';
import Overlay, { ButtonRow } from '../Overlay/Overlay';
import { INVITATION, daysUntilEvent, invitationText } from '../../data/invitation';
import './EndOverlay.css';

const COPY_LABEL = { idle: 'Salin detail', copied: 'Tersalin!', failed: 'Gagal menyalin' };

function countdownText(days) {
  if (days > 0) return `${days} hari lagi menuju hari bahagia`;
  if (days === 0) return 'Acaranya hari ini!';
  return '';
}

function giftText(count, total) {
  return count === total
    ? 'Semua seserahan lengkap. Terima kasih sudah membantu!'
    : `Kamu membawa ${count} dari ${total} seserahan.`;
}

/** Kartu undangan lengkap yang muncul setelah sampai di rumah. */
export default function EndOverlay({ giftCount, totalGifts, onReplay }) {
  const [days] = useState(() => daysUntilEvent());
  const [copyState, setCopyState] = useState('idle');

  useEffect(() => {
    if (copyState === 'idle') return;
    const timer = setTimeout(() => setCopyState('idle'), 1800);
    return () => clearTimeout(timer);
  }, [copyState]);

  const copyDetails = async () => {
    try {
      await navigator.clipboard.writeText(invitationText());
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  };

  return (
    <Overlay
      tag="Dengan penuh syukur, kami mengundang Anda"
      title={`Lamaran ${INVITATION.groomFullName} & ${INVITATION.brideFullName}`}
    >
      <dl className="end__details">
        <div>
          <dt>Hari &amp; tanggal</dt>
          <dd>
            <strong>{INVITATION.day}</strong>
          </dd>
        </div>
        <div>
          <dt>Waktu</dt>
          <dd>
            <strong>{INVITATION.time}</strong>
          </dd>
        </div>
        <div>
          <dt>Tempat</dt>
          <dd>
            <strong>{INVITATION.place}</strong>
            <br />
            {INVITATION.address}
          </dd>
        </div>
      </dl>

      <p className="end__countdown">{countdownText(days)}</p>
      <p className="end__gifts">{giftText(giftCount, totalGifts)}</p>

      <ButtonRow>
        <a className="btn" href={INVITATION.mapsUrl} target="_blank" rel="noopener noreferrer">
          Buka peta
        </a>
        <button type="button" className="btn btn--alt" onClick={copyDetails}>
          {COPY_LABEL[copyState]}
        </button>
        <button type="button" className="btn btn--alt" onClick={onReplay}>
          Main lagi
        </button>
      </ButtonRow>
    </Overlay>
  );
}
