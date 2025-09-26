import "./App.css";
import Header from "../../components/Header/Header";

import HeroFoodImage from "../../assets/hero-food-network.jpg";
import Footer from "../../components/Footer/Footer";
import {
  Gift,
  Heart,
  Leaf,
  ShieldCheck,
  Star,
  TrendingUp,
  Trophy,
  Truck,
  Users,
} from "lucide-react";

function App() {
  return (
    <>
      <Header />

      <section className="hero">
        <div className="hero-container">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="hero-text">
                <h1 className="hero-title">
                  MARKETPLACE DE
                  <br />
                  <span className="hero-title-highlight">COMIDA LOCAL</span>
                  <br />
                  COM IMPACTO SOCIAL
                </h1>
                <p className="hero-description">
                  Una-se a mais de <strong>10.000 vendedores</strong> e faça
                  parte do movimento que conecta comida fresca de produtores,
                  restaurantes e feirantes locais, ajudando ONGs pelo caminho!
                </p>
              </div>

              <div className="hero-stats">
                <div className="hero-stat">
                  <div className="hero-stat-number">10K+</div>
                  <div className="hero-stat-label">Vendedores</div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-number">50K+</div>
                  <div className="hero-stat-label">Compradores</div>
                </div>
                <div className="hero-stat">
                  <div className="hero-stat-number">200+</div>
                  <div className="hero-stat-label">ONGs Parceiras</div>
                </div>
              </div>
            </div>

            <div className="hero-image-container">
              <div className="hero-image-wrapper">
                <img
                  src={HeroFoodImage}
                  alt="Conexão de alimentos frescos"
                  className="hero-image"
                />
                <div className="hero-image-overlay"></div>
              </div>

              <div className="hero-impact-card">
                <div className="hero-impact-content">
                  <div className="hero-impact-icon">
                    <Heart height={24} width={24} style={{ color: "white" }} />
                  </div>
                  <div>
                    <div className="hero-impact-text">Impacto Social</div>
                    <div className="hero-impact-subtext">
                      +50 toneladas doadas
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="features-container">
          <div className="features-header">
            <h2 className="features-title">Para Cada Tipo de Vendedor</h2>
            <p className="features-description">
              Nossa plataforma conecta vendedores de comida local com
              consumidores, beneficiando todos
            </p>
          </div>

          <div className="features-grid">
            {/* Vendedores */}
            <div className="feature-card producers">
              <div className="feature-icon producers">
                <Truck height={32} width={32} />
              </div>
              <h3 className="feature-title">Produtores & Feirantes</h3>
              <p className="feature-description">
                Venda seus produtos frescos diretamente aos consumidores locais.
              </p>
              <ul className="feature-list">
                <li className="feature-list-item">
                  <TrendingUp height={24} width={24} />
                  Preços justos garantidos
                </li>
                <li className="feature-list-item">
                  <ShieldCheck height={24} width={24} />
                  Selo de verificação por doações
                </li>
                <li className="feature-list-item">
                  <Gift height={24} width={24} />
                  Pontos por cada doação
                </li>
              </ul>
              <button variant="outline" className="w-full">
                Quero vender
              </button>
            </div>

            {/* Restaurantes */}
            <div className="feature-card restaurants">
              <div className="feature-icon restaurants">
                <Users height={32} width={32} />
              </div>
              <h3 className="feature-title">Restaurantes & Comerciantes</h3>
              <p className="feature-description">
                Venda suas comidas prontas e especiais para clientes próximos.
              </p>
              <ul className="feature-list">
                <li className="feature-list-item">
                  <TrendingUp height={24} width={24} />
                  Maior alcance local
                </li>
                <li className="feature-list-item">
                  <Star height={24} width={24} />
                  Destaque por qualidade
                </li>
                <li className="feature-list-item">
                  <Trophy height={24} width={24} />
                  Ranking de sustentabilidade
                </li>
              </ul>
              <button variant="outline" className="w-full">
                Quero vender
              </button>
            </div>

            {/* ONGs */}
            <div className="feature-card ongs">
              <div className="feature-icon ongs">
                <Heart height={32} width={32} />
              </div>
              <h3 className="feature-title">ONGs Parceiras</h3>
              <p className="feature-description">
                Receba doações de alimentos e dinheiro da nossa comunidade
                engajada.
              </p>
              <ul className="feature-list">
                <li className="feature-list-item">
                  <Heart height={24} width={24} />
                  Doações regulares garantidas
                </li>
                <li className="feature-list-item">
                  <ShieldCheck height={24} width={24} />
                  Transparência total
                </li>
                <li className="feature-list-item">
                  <Users height={24} width={24} />
                  Comunidade engajada
                </li>
              </ul>
              <button variant="success" className="w-full">
                Seja parceira
              </button>
            </div>
          </div>

          {/* Sistema de Pontos */}
          <div className="rewards-section">
            <Trophy className="rewards-icon" />
            <h3 className="rewards-title">Sistema de Pontos & Recompensas</h3>
            <p className="rewards-description">
              Doe para ONGs e ganhe pontos para trocar por produtos, descontos e
              experiências exclusivas. Produtores e restaurantes que doam ganham
              selo de verificação e destaque na plataforma.
            </p>
            <button>Saiba mais sobre pontos</button>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="stats-container">
          <div className="stats-header">
            <h2 className="stats-title">Nosso Impacto em Números</h2>
            <p className="stats-description">
              Juntos estamos transformando a forma como conectamos produtores,
              consumidores e causas sociais
            </p>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon primary">
                <TrendingUp height={32} width={32} />
              </div>
              <div className="stat-number primary">R$ 2,5M</div>
              <div className="stat-label">
                Economia gerada para restaurantes
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon success">
                <Users height={32} width={32} />
              </div>
              <div className="stat-number success">15.000+</div>
              <div className="stat-label">Usuários ativos na plataforma</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon warning">
                <Heart height={32} width={32} />
              </div>
              <div className="stat-number warning">50 ton</div>
              <div className="stat-label">Alimentos doados para ONGs</div>
            </div>

            <div className="stat-card">
              <div className="stat-icon primary-light">
                <Leaf height={32} width={32} />
              </div>
              <div className="stat-number primary-light">30%</div>
              <div className="stat-label">Redução no desperdício alimentar</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default App;
