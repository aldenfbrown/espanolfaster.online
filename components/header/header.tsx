import './styles/header.css';

export default function Header() {
  return (
    <header className="wrap nav">
      <div className="nav-inner">
        <a href="#" className="brand">
          <b>¡</b> español / <em>faster</em>
        </a>
        <a href="#plan">Daily plan ↗</a>
      </div>
    </header>
  );
}
