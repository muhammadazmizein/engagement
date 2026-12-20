import './GameStage.css';

/** Panggung layar penuh: canvas di belakang, tekstur kertas, lalu UI (children). */
export default function GameStage({ canvasRef, children }) {
  return (
    <main className="stage">
      <canvas ref={canvasRef} className="stage__canvas" aria-label="Game undangan lamaran" />
      <div className="stage__grain" aria-hidden="true" />
      {children}
    </main>
  );
}
