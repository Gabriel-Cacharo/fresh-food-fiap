import "./Restaurants.css";

import RestaurantHeroImage from "../../assets/restaurant-hero.jpg";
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

const mockRestaurants = [
  {
    id: 1,
    name: "Cantina Bella Italia",
    description:
      "Massas artesanais e culinária italiana tradicional com ingredientes frescos",
    location: "São Paulo, SP - 2.1 km",
    category: "Italiana",
    image: RestaurantHeroImage,
    rating: 4.9,
    verified: true,
  },
  {
    id: 2,
    name: "Sabores da Rua",
    description:
      "Pratos brasileiros, PFs e lanches feitos na hora com tempero caseiro",
    location: "São Paulo, SP - 3.5 km",
    category: "Brasileira",
    image: RestaurantHeroImage,
    rating: 4.8,
    verified: true,
  },
  {
    id: 3,
    name: "Green Bowl",
    description:
      "Opções saudáveis, bowls, saladas e refeições equilibradas para o dia a dia",
    location: "São Paulo, SP - 4.2 km",
    category: "Saudável",
    image: RestaurantHeroImage,
    rating: 4.7,
    verified: true,
  },
  {
    id: 4,
    name: "Burger Station",
    description:
      "Hambúrgueres artesanais, smash burgers e acompanhamentos especiais",
    location: "São Paulo, SP - 5.8 km",
    category: "Hamburgueria",
    image: RestaurantHeroImage,
    rating: 4.6,
    verified: true,
  },
  {
    id: 5,
    name: "Sushi Mori",
    description:
      "Comida japonesa com peixes frescos, combinados e pratos autorais",
    location: "São Paulo, SP - 6.3 km",
    category: "Japonesa",
    image: RestaurantHeroImage,
    rating: 4.9,
    verified: true,
  },
  {
    id: 6,
    name: "Taco Loco",
    description: "Tacos, burritos e pratos típicos mexicanos com muito sabor",
    location: "São Paulo, SP - 7.1 km",
    category: "Mexicana",
    image: RestaurantHeroImage,
    rating: 4.5,
    verified: true,
  },
];

export default function Restaurants() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRestaurants = mockRestaurants.filter((restaurant) => {
    const matchesSearch =
      restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      restaurant.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

  return (
    <div>
      <Header />

      <main className="restaurants-main">
        {/* Header */}
        <section className="restaurants-header">
          <div className="restaurants-header-container">
            <div className="restaurants-header-content">
              <h1 className="restaurants-title">Produtores Próximos de Você</h1>
              <p className="restaurants-subtitle">
                Encontre organizações locais para comprar comidas
              </p>
            </div>

            {/* Search and Filters */}
            <div className="restaurants-search-section">
              <div className="restaurants-search-bar">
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

        {/* ONGs Grid */}
        <section className="restaurants-grid-section">
          <div className="restaurants-container">
            <div className="restaurants-results-header">
              <h2 className="results-title">
                {filteredRestaurants.length} produtores encontrados
              </h2>
              <p className="results-subtitle">Ordenados por proximidade</p>
            </div>

            <div className="restaurants-grid">
              {filteredRestaurants.map((ong) => (
                <div key={ong.id} className="restaurants-card">
                  <div className="restaurants-image-container">
                    <img
                      src={ong.image}
                      alt={ong.name}
                      className="restaurants-image"
                    />
                    {ong.verified && (
                      <div className="verified-badge">
                        <Award size={12} />
                        Verificado
                      </div>
                    )}
                  </div>

                  <div className="restaurants-content">
                    <div className="restaurants-header-card">
                      <h3 className="restaurants-name">{ong.name}</h3>
                      <div className="restaurants-rating">
                        <Star size={14} fill="currentColor" />
                        <span>{ong.rating}</span>
                      </div>
                    </div>

                    <p className="restaurants-description">{ong.description}</p>

                    <div className="restaurants-location">
                      <MapPin size={14} />
                      <span>{ong.location}</span>
                    </div>

                    <div className="restaurants-actions">
                      <button
                        variant="outline"
                        className="restaurants-action-button"
                      >
                        Ver cardápio
                      </button>
                      <button className="restaurants-donate-button">
                        <ShoppingCart size={16} />
                        Comprar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredRestaurants.length === 0 && (
              <div className="no-results">
                <Heart size={48} />
                <h3>Nenhum restaurante encontrada</h3>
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
