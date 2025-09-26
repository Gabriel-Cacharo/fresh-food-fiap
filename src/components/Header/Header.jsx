import { Leaf } from "lucide-react";
import "./styles.css";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <nav className="navigation">
      <div className="navigation-container">
        <div className="navigation-content">
          <div className="navigation-logo">
            <div className="navigation-logo-icon">
              <Leaf size={24} width={24} color="white" />
            </div>
            <span className="navigation-brand">FreshConnect</span>
          </div>

          <div className="navigation-menu">
            {/* <a href="#como-funciona" className="navigation-link">
              Como funciona
            </a> */}
            {/* <a href="#produtores" className="navigation-link">
              Produtores
            </a>
            <a href="#restaurantes" className="navigation-link">
              Restaurantes
            </a> */}
            <Link to="/" className="navigation-link">
              Home
            </Link>
            <Link to="/ongs" className="navigation-link">
              ONGs
            </Link>
            {/* <a href="#contato" className="navigation-link">
              Contato
            </a> */}
          </div>

          <div className="navigation-actions">
            <button variant="outline" size="sm">
              Entrar
            </button>
            <button variant="hero" size="sm">
              Cadastrar
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
