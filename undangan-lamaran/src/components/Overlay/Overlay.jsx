import './Overlay.css';

/** Lapisan semi-transparan di atas game, berisi kartu di tengah. */
export default function Overlay({ tag, title, children }) {
  return (
    <div className="overlay">
      <div className="overlay__card" role="dialog" aria-label={title}>
        {tag && <span className="overlay__tag">{tag}</span>}
        <h2 className="overlay__title">{title}</h2>
        {children}
      </div>
    </div>
  );
}

export function ButtonRow({ children }) {
  return <div className="overlay__row">{children}</div>;
}
