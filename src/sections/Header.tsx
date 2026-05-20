export function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#" className="logo">
          PrepBoard
        </a>
        <nav className="nav-links" aria-label="Navegación principal">
          <a href="#producto">Producto</a>
          <a href="#problema">Problema</a>
          <a href="#funciones">Funciones</a>
          <a href="#reserva">Reserva</a>
        </nav>
        <a href="#reserva" className="button button-primary header-cta">
          Reservar ahora
        </a>
      </div>
    </header>
  )
}

