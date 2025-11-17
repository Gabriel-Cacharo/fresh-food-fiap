import "./Producers.css";

import RuralProducerHeroImage from "../../assets/producers-hero.jpeg";
import { useState } from "react";
import {
  Award,
  Badge,
  Clock,
  Filter,
  Heart,
  MapPin,
  Search,
  ShoppingCart,
  Star,
  Users,
} from "lucide-react";
import Footer from "../../components/Footer/Footer";
import Header from "../../components/Header/Header";

const mockProducers = [
  {
    id: 1,
    name: "Sítio Vale Verde",
    description:
      "Produção de hortaliças frescas, orgânicas e cultivadas sem agrotóxicos",
    location: "São Paulo, SP - 2.1 km",
    category: "Hortaliças",
    image: RuralProducerHeroImage,
    rating: 4.9,
    verified: true,
  },
  {
    id: 2,
    name: "Fazenda Boa Terra",
    description:
      "Produtos artesanais, como queijos, leite fresco e itens direto da fazenda",
    location: "São Paulo, SP - 3.5 km",
    category: "Laticínios",
    image: RuralProducerHeroImage,
    rating: 4.8,
    verified: true,
  },
  {
    id: 3,
    name: "Colheita Natural",
    description:
      "Frutas da estação, cultivadas com manejo sustentável e colheita semanal",
    location: "São Paulo, SP - 4.2 km",
    category: "Fruticultura",
    image: RuralProducerHeroImage,
    rating: 4.7,
    verified: true,
  },
  {
    id: 4,
    name: "Granja do Sol",
    description: "Ovos caipiras, mel e produtos derivados de criação livre",
    location: "São Paulo, SP - 5.8 km",
    category: "Granja",
    image: RuralProducerHeroImage,
    rating: 4.6,
    verified: true,
  },
  {
    id: 5,
    name: "Campo Vivo",
    description:
      "Legumes, raízes e verduras produzidos com técnicas agroecológicas",
    location: "São Paulo, SP - 6.3 km",
    category: "Agroecologia",
    image: RuralProducerHeroImage,
    rating: 4.9,
    verified: true,
  },
  {
    id: 6,
    name: "Rancho Santa Maria",
    description:
      "Carnes frescas, embutidos artesanais e produtos de pecuária sustentável",
    location: "São Paulo, SP - 7.1 km",
    category: "Pecuária",
    image: RuralProducerHeroImage,
    rating: 4.5,
    verified: true,
  },
];

export default function Producers() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducers = mockProducers.filter((producer) => {
    const matchesSearch =
      producer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      producer.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

  return (
    <div>
      <Header />

      <main className="producers-main">
        <section className="producers-header">
          <div className="producers-header-container">
            <div className="producers-header-content">
              <h1 className="producers-title">Produtores Próximos de Você</h1>
              <p className="producers-subtitle">
                Encontre organizações locais para comprar comidas
              </p>
            </div>

            <div className="producers-search-section">
              <div className="producers-search-bar">
                <Search className="search-icon" />
                <input
                  type="text"
                  placeholder="Buscar produtores por nome..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="producers-grid-section">
          <div className="producers-container">
            <div className="producers-results-header">
              <h2 className="results-title">
                {filteredProducers.length} produtores encontrados
              </h2>
              <p className="results-subtitle">Ordenados por proximidade</p>
            </div>

            <div className="producers-grid">
              {filteredProducers.map((producer) => (
                <div key={producer.id} className="producers-card">
                  <div className="producers-image-container">
                    <img
                      src={producer.image}
                      alt={producer.name}
                      className="producers-image"
                    />
                    {producer.verified && (
                      <div className="verified-badge">
                        <Award size={12} />
                        Verificado
                      </div>
                    )}
                  </div>

                  <div className="producers-content">
                    <div className="producers-header-card">
                      <h3 className="producers-name">{producer.name}</h3>
                      <div className="producers-rating">
                        <Star size={14} fill="currentColor" />
                        <span>{producer.rating}</span>
                      </div>
                    </div>

                    <p className="producers-description">
                      {producer.description}
                    </p>

                    <div className="producers-location">
                      <MapPin size={14} />
                      <span>{producer.location}</span>
                    </div>

                    <div className="producers-actions">
                      <button
                        variant="outline"
                        className="producers-action-button"
                      >
                        Ver cardápio
                      </button>
                      <button className="producers-donate-button">
                        <ShoppingCart size={16} />
                        Comprar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredProducers.length === 0 && (
              <div className="no-results">
                <Heart size={48} />
                <h3>Nenhum produtor encontrado</h3>
                <p>Tente ajustar os filtros ou termos de busca</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
