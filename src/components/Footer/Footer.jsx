import { Facebook, Instagram, Leaf, Linkedin, Twitter } from "lucide-react";
import "./styles.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-icon">
                <Leaf height={24} width={24} />
              </div>
              <span className="footer-brand-name">FreshConnect</span>
            </div>
            <p className="footer-description">
              Conectando produtores, restaurantes e causas sociais para um
              futuro mais sustentável.
            </p>
            <div className="footer-social">
              <button
                variant="outline"
                size="icon"
                className="border-white/30 text-white hover:bg-white/10"
              >
                <Facebook height={24} width={24} />
              </button>
              <button
                variant="outline"
                size="icon"
                className="border-white/30 text-white hover:bg-white/10"
              >
                <Instagram height={24} width={24} />
              </button>
              <button
                variant="outline"
                size="icon"
                className="border-white/30 text-white hover:bg-white/10"
              >
                <Twitter height={24} width={24} />
              </button>
              <button
                variant="outline"
                size="icon"
                className="border-white/30 text-white hover:bg-white/10"
              >
                <Linkedin height={24} width={24} />
              </button>
            </div>
          </div>

          <div className="footer-section">
            <h3>Para Vendedores</h3>
            <ul className="footer-links">
              <li>
                <a href="#">Como vender</a>
              </li>
              <li>
                <a href="#">Preços justos</a>
              </li>
              <li>
                <a href="#">Sistema de doações</a>
              </li>
              <li>
                <a href="#">Selo de verificação</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Para Compradores</h3>
            <ul className="footer-links">
              <li>
                <a href="#">Como comprar</a>
              </li>
              <li>
                <a href="#">Comida fresca local</a>
              </li>
              <li>
                <a href="#">Programa de pontos</a>
              </li>
              <li>
                <a href="#">Sustentabilidade</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Impacto Social</h3>
            <ul className="footer-links">
              <li>
                <a href="#">ONGs parceiras</a>
              </li>
              <li>
                <a href="#">Como doar</a>
              </li>
              <li>
                <a href="#">Relatórios de impacto</a>
              </li>
              <li>
                <a href="#">Seja voluntário</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2025 FreshConnect. Todos os direitos reservados.
          </p>
          <div className="footer-legal">
            <a href="#">Privacidade</a>
            <a href="#">Termos</a>
            <a href="#">Suporte</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
