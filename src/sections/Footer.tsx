export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-layout">
        <div>
          <a href="#" className="logo footer-logo">
            PrepBoard
          </a>
          <p className="footer-tagline">Cocina mejor organizada, cada día.</p>
          <p className="footer-copy">© 2024 PrepBoard. Todos los derechos reservados.</p>
        </div>

        <nav className="footer-nav" aria-label="Navegación del pie">
          <p>NAVEGACIÓN</p>
          <a href="#producto">Producto</a>
          <a href="#problema">Problema</a>
          <a href="#funciones">Funciones</a>
          <a href="#reserva">Reserva</a>
        </nav>

        <div className="footer-social" aria-label="Síguenos">
          <p>SÍGUENOS</p>
          <div className="footer-social__icons">
            <span>◎</span>
            <span>◍</span>
          </div>
        </div>

        <div className="footer-contact">
          <p>CONTACTO</p>
          <a href="mailto:hola@prepboard.com">hola@prepboard.com</a>
        </div>
      </div>
    </footer>
  )
}
