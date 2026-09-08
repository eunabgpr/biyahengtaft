export default function Navbar() {
  return (
    <header className="navbar">
      <a className="brand" href="#top" aria-label="Biyaheng Taft home">
        <span>BIYAHENG</span>
        <strong>TAFT</strong>
        <i aria-hidden="true">◆</i>
      </a>

      <nav className="desktop-nav" aria-label="Primary navigation">
        <a href="#history">HISTORY</a>
        <a href="#events">EVENTS</a>
        <a href="#theme">THEME</a>
        <a href="#testimonies">TESTIMONIES</a>
      </nav>

      <button className="menu-button" aria-label="Open navigation menu" type="button">
        <span></span><span></span><span></span>
      </button>
    </header>
  )
}
