import Header from './components/Header/Header';
import GameStage from './components/GameStage/GameStage';
import Hud from './components/Hud/Hud';
import SignBubble from './components/SignBubble/SignBubble';
import StartOverlay from './components/StartOverlay/StartOverlay';
import EndOverlay from './components/EndOverlay/EndOverlay';
import ControlPad from './components/ControlPad/ControlPad';
import Footer from './components/Footer/Footer';
import { useGame } from './hooks/useGame';
import { TOTAL_GIFTS } from './game/constants';

export default function App() {
  const game = useGame();

  return (
    <>
      <Header />

      <GameStage canvasRef={game.canvasRef}>
        <Hud
          giftCount={game.giftCount}
          totalGifts={TOTAL_GIFTS}
          progress={game.progress}
          musicOn={game.musicOn}
          onToggleMusic={game.toggleMusic}
        />
        <SignBubble sign={game.sign} />
        {game.status === 'intro' && <StartOverlay onStart={game.start} />}
        {game.status === 'finished' && (
          <EndOverlay giftCount={game.giftCount} totalGifts={TOTAL_GIFTS} onReplay={game.restart} />
        )}
      </GameStage>

      <ControlPad controls={game.controls} />
      <Footer />
    </>
  );
}
