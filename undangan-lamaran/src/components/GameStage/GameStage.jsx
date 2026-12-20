import './GameStage.css';

/** Bingkai game: canvas di belakang, HUD & overlay (children) di atasnya. */
export default function GameStage({ canvasRef, children }) {
  return (
    <div className="stage">
      <canvas ref={canvasRef} className="stage__canvas" aria-label="Game undangan lamaran" />
      {children}
    </div>
  );
}
