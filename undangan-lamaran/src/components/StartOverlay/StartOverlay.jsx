import Overlay, { ButtonRow } from '../Overlay/Overlay';
import { INVITATION } from '../../data/invitation';
import './StartOverlay.css';

export default function StartOverlay({ onStart }) {
  return (
    <Overlay tag="Kamu diundang!" title={`Perjalanan menuju rumah ${INVITATION.bride}`}>
      <p>
        Temani {INVITATION.groom} dan si anak ayam menyusuri padang rumput. Kumpulkan seserahan dan baca
        papan di sepanjang jalan untuk melihat detail acaranya.
      </p>
      <ButtonRow>
        <button type="button" className="btn" onClick={onStart} autoFocus>
          Mulai petualangan
        </button>
      </ButtonRow>
      <p className="start__keys">
        Keyboard: panah kiri/kanan untuk jalan, spasi untuk lompat. Di HP: pakai tombol di bawah, atau
        ketuk layar untuk lompat.
      </p>
    </Overlay>
  );
}
