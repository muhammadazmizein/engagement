import GameStage from './components/GameStage/GameStage';
import Hud from './components/Hud/Hud';
import SignBubble from './components/SignBubble/SignBubble';
import TitleScreen from './components/TitleScreen/TitleScreen';
import InvitationSheet from './components/InvitationSheet/InvitationSheet';
import TouchControls from './components/TouchControls/TouchControls';
import { useGame } from './hooks/useGame';
import { useFullscreen } from './hooks/useFullscreen';
import { TOTAL_GIFTS } from './game/constants';

const isTouch = () => window.matchMedia?.('(pointer: coarse)').matches;

export default function App() {
  const game = useGame();
  const fullscreen = useFullscreen();

  const start = () => {
    if (fullscreen.supported && isTouch()) fullscreen.enter();
    game.start();
  };

  return (
    <GameStage canvasRef={game.canvasRef}>
      {game.status !== 'intro' && (
        <Hud
          giftCount={game.giftCount}
          totalGifts={TOTAL_GIFTS}
          progress={game.progress}
          musicOn={game.musicOn}
          onToggleMusic={game.toggleMusic}
          fullscreen={fullscreen}
          minimal={game.status === 'finished'}
        />
      )}
      <SignBubble sign={game.sign} />
      {game.status === 'playing' && <TouchControls controls={game.controls} />}
      {game.status === 'intro' && <TitleScreen onStart={start} />}
      {game.status === 'finished' && (
        <InvitationSheet giftCount={game.giftCount} totalGifts={TOTAL_GIFTS} onReplay={game.restart} />
      )}
    </GameStage>
  );
}
