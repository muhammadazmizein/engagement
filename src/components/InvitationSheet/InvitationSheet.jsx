import { useEffect, useState } from 'react';
import { INVITATION, calendarUrl, invitationText } from '../../data/invitation';
import { CalendarIcon, ClockIcon, PinIcon, ReplayIcon, ShareIcon } from '../Icons/Icons';
import Countdown from './Countdown';
import './InvitationSheet.css';

const DETAILS = [
  { Icon: CalendarIcon, label: 'Hari & tanggal', value: INVITATION.day },
  { Icon: ClockIcon, label: 'Waktu', value: INVITATION.time },
  {
    Icon: PinIcon,
    label: INVITATION.place,
    value: INVITATION.addressLines.map((line) => (
      <span key={line} className="sheet__line">
        {line.replaceAll('-', '\u2011') /* tanda hubung yang tidak memutus baris */}
      </span>
    )),
  },
];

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

  const label = { idle: 'Bagikan', copied: 'Tersalin!', failed: 'Gagal menyalin' }[status];
  return { share, label };
}

/** Kartu undangan yang naik dari bawah setelah sampai di rumah. */
export default function InvitationSheet({ giftCount, totalGifts, onReplay }) {
  const { share, label: shareLabel } = useShare();

  return (
    <div className="sheet-backdrop">
      <section className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title">
        <span className="sheet__handle" aria-hidden="true" />

        <div className="sheet__intro">
          <p className="sheet__tag">Dengan penuh syukur, kami mengundang Anda</p>
        <h2 id="sheet-title" className="sheet__names">
          {INVITATION.groomFullName}
          <span className="sheet__amp">&amp;</span>
          {INVITATION.brideFullName}
        </h2>
        <p className="sheet__sub">untuk hadir di acara lamaran kami</p>

          <Countdown target={INVITATION.dateISO} />
        </div>

        <div className="sheet__info">
        <ul className="sheet__details">
          {DETAILS.map(({ Icon, label, value }) => (
            <li key={label}>
              <span className="sheet__icon">
                <Icon />
              </span>
              <span>
                <small>{label}</small>
                <strong>{value}</strong>
              </span>
            </li>
          ))}
        </ul>

        <p className="sheet__gifts">{giftText(giftCount, totalGifts)}</p>

        <div className="sheet__actions">
          <a className="btn sheet__primary" href={INVITATION.mapsUrl} target="_blank" rel="noopener noreferrer">
            <PinIcon /> Buka peta
          </a>
          <a className="btn btn--soft" href={calendarUrl()} target="_blank" rel="noopener noreferrer">
            <CalendarIcon /> Simpan
          </a>
          <button type="button" className="btn btn--soft" onClick={share}>
            <ShareIcon /> {shareLabel}
          </button>
          <button type="button" className="btn btn--ghost sheet__replay" onClick={onReplay}>
            <ReplayIcon /> Main lagi
          </button>
        </div>
        </div>
      </section>
    </div>
  );
}
