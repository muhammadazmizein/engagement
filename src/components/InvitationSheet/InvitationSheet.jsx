import { useEffect, useRef, useState } from 'react';
import { INVITATION, calendarUrl, invitationText } from '../../data/invitation';
import { useFitScale } from '../../hooks/useFitScale';
import { CalendarIcon, PinIcon, ReplayIcon, ShareIcon } from '../Icons/Icons';
import Countdown from './Countdown';
import './InvitationSheet.css';

function giftText(count, total) {
  return count === total
    ? 'Semua seserahan lengkap. Terima kasih sudah membantu!'
    : `Kamu membawa ${count} dari ${total} seserahan.`;
}

/** Bagikan lewat menu bawaan HP; kalau tidak ada, salin teks undangan. */
function useShare() {
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (status === 'idle') return;
    const timer = setTimeout(() => setStatus('idle'), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const share = async () => {
    const text = invitationText();
    if (navigator.share) {
      try {
        await navigator.share({ title: `Lamaran ${INVITATION.groom} & ${INVITATION.bride}`, text, url: location.href });
      } catch {
        /* dibatalkan pengguna */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(`${text}\n${location.href}`);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  const label = { idle: 'Bagikan', copied: 'Tersalin!', failed: 'Gagal' }[status];
  return { share, label };
}

/**
 * Kartu undangan setelah sampai di rumah.
 * Tidak pernah perlu di-scroll: jika layar terlalu pendek, kartu diperkecil agar muat.
 */
export default function InvitationSheet({ giftCount, totalGifts, onReplay }) {
  const { share, label: shareLabel } = useShare();
  const backdropRef = useRef(null);
  const sheetRef = useRef(null);
  const scale = useFitScale(backdropRef, sheetRef);

  return (
    <div className="sheet-backdrop" ref={backdropRef}>
      <section
        ref={sheetRef}
        className="sheet"
        style={{ scale: String(scale) }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
      >
        <div className="sheet__intro">
          <p className="sheet__tag">Dengan penuh syukur, kami mengundang Anda</p>
          <h2 id="sheet-title" className="sheet__names">
            <span>{INVITATION.groomFullName}</span>
            <span>
              <span className="sheet__amp">&amp;</span> {INVITATION.brideFullName}
            </span>
          </h2>
          <p className="sheet__sub">untuk hadir di acara lamaran kami</p>
          <Countdown target={INVITATION.dateISO} />
        </div>

        <div className="sheet__info">
          <ul className="sheet__details">
            <li>
              <span className="sheet__icon">
                <CalendarIcon />
              </span>
              <span>
                <strong>{INVITATION.day}</strong>
                <span className="sheet__muted">{INVITATION.time}</span>
              </span>
            </li>
            <li>
              <span className="sheet__icon">
                <PinIcon />
              </span>
              <span>
                <strong>{INVITATION.place}</strong>
                <span className="sheet__muted sheet__address">
                  {INVITATION.addressLines.map((line) => (
                    <span key={line} className="sheet__line">
                      {line.replaceAll('-', '\u2011') /* tanda hubung yang tidak memutus baris */}
                    </span>
                  ))}
                </span>
              </span>
            </li>
          </ul>

          <p className="sheet__gifts">{giftText(giftCount, totalGifts)}</p>

          <div className="sheet__actions">
            <a className="btn" href={INVITATION.mapsUrl} target="_blank" rel="noopener noreferrer">
              <PinIcon /> Peta
            </a>
            <a className="btn btn--soft" href={calendarUrl()} target="_blank" rel="noopener noreferrer">
              <CalendarIcon /> Simpan
            </a>
            <button type="button" className="btn btn--soft" onClick={share}>
              <ShareIcon /> {shareLabel}
            </button>
            <button type="button" className="sheet__replay" onClick={onReplay}>
              <ReplayIcon /> Main lagi
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
