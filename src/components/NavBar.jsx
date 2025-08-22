import CartWidget from "./CartWidget";

function NavBar() {
  return (
    <nav className="navbar">
      <h1 className="logo">JUINCANAT</h1>

      <div className="nav-links">
        <a href="#">Panela pulverizada</a>
        <a href="#">Panela en pilones</a>
        <a href="#">Panela en bloque</a>
      </div>

      <CartWidget />
    </nav>
  );
}

export default NavBar;