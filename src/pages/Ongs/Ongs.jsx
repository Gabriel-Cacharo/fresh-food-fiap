import "./Ongs.css";

import OngsHeroImage from "../../assets/ongs-hero.jpg";
import { useState } from "react";
import {
  Award,
  Badge,
  Clock,
  Filter,
  Heart,
  MapPin,
  Search,
  Star,
  Users,
} from "lucide-react";
import Footer from "../../components/Footer/Footer";
import Header from "../../components/Header/Header";

const mockONGs = [
  {
    id: 1,
    name: "Instituto Alimentar",
    description:
      "Combate à fome e insegurança alimentar em comunidades vulneráveis",
    location: "São Paulo, SP - 2.1 km",
    category: "Combate à Fome",
    image: OngsHeroImage,
    rating: 4.9,
    totalDonations: "R$ 45.200",
    beneficiaries: 850,
    established: 2018,
    causes: ["Alimentação", "Crianças", "Idosos"],
    verified: true,
    urgent: "Precisa de 500kg de alimentos básicos",
  },
  {
    id: 2,
    name: "Mãos que Alimentam",
    description:
      "Distribuição de marmitas e cestas básicas para pessoas em situação de rua",
    location: "São Paulo, SP - 3.5 km",
    category: "Assistência Social",
    image: OngsHeroImage,
    rating: 4.8,
    totalDonations: "R$ 32.800",
    beneficiaries: 420,
    established: 2015,
    causes: ["Moradores de Rua", "Alimentação"],
    verified: true,
    urgent: null,
  },
  {
    id: 3,
    name: "Projeto Prato Cheio",
    description:
      "Educação nutricional e hortas comunitárias em escolas públicas",
    location: "São Paulo, SP - 4.2 km",
    category: "Educação",
    image: OngsHeroImage,
    rating: 4.7,
    totalDonations: "R$ 28.500",
    beneficiaries: 650,
    established: 2020,
    causes: ["Educação", "Crianças", "Sustentabilidade"],
    verified: true,
    urgent: "Sementes para horta escolar",
  },
  {
    id: 4,
    name: "Cozinha Solidária",
    description:
      "Preparo e distribuição de refeições gratuitas em comunidades carentes",
    location: "São Paulo, SP - 5.8 km",
    category: "Combate à Fome",
    image: OngsHeroImage,
    rating: 4.6,
    totalDonations: "R$ 51.200",
    beneficiaries: 920,
    established: 2012,
    causes: ["Alimentação", "Comunidades"],
    verified: true,
    urgent: null,
  },
  {
    id: 5,
    name: "Mesa Brasil SESC",
    description: "Coleta e redistribuição de alimentos em bom estado para ONGs",
    location: "São Paulo, SP - 6.3 km",
    category: "Sustentabilidade",
    image: OngsHeroImage,
    rating: 4.9,
    totalDonations: "R$ 78.900",
    beneficiaries: 1200,
    established: 1999,
    causes: ["Sustentabilidade", "Alimentação", "Rede"],
    verified: true,
    urgent: "Voluntários para coleta",
  },
  {
    id: 6,
    name: "Banco de Alimentos",
    description:
      "Arrecadação e distribuição de doações alimentares para famílias necessitadas",
    location: "São Paulo, SP - 7.1 km",
    category: "Combate à Fome",
    image: OngsHeroImage,
    rating: 4.5,
    totalDonations: "R$ 41.600",
    beneficiaries: 680,
    established: 2010,
    causes: ["Alimentação", "Famílias"],
    verified: true,
    urgent: null,
  },
];

export default function Ongs() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredONGs = mockONGs.filter((ong) => {
    const matchesSearch =
      ong.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ong.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

  return (
    <div>
      <Header />

      <main className="ongs-main">
        {/* Header */}
        <section className="ongs-header">
          <div className="ongs-header-container">
            <div className="ongs-header-content">
              <h1 className="ongs-title">ONGs Próximas de Você</h1>
              <p className="ongs-subtitle">
                Encontre organizações locais para fazer sua doação e ajudar quem
                mais precisa
              </p>
            </div>

            {/* Search and Filters */}
            <div className="ongs-search-section">
              <div className="ongs-search-bar">
                <Search className="search-icon" />
                <input
                  type="text"
                  placeholder="Buscar ONGs por nome ou causa..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ONGs Grid */}
        <section className="ongs-grid-section">
          <div className="ongs-container">
            <div className="ongs-results-header">
              <h2 className="results-title">
                {filteredONGs.length} ONGs encontradas
              </h2>
              <p className="results-subtitle">Ordenadas por proximidade</p>
            </div>

            <div className="ongs-grid">
              {filteredONGs.map((ong) => (
                <div key={ong.id} className="ong-card">
                  {ong.urgent && (
                    <div className="urgent-banner">
                      <Clock size={14} />
                      Urgente: {ong.urgent}
                    </div>
                  )}

                  <div className="ong-image-container">
                    <img src={ong.image} alt={ong.name} className="ong-image" />
                    {ong.verified && (
                      <div className="verified-badge">
                        <Award size={12} />
                        Verificada
                      </div>
                    )}
                  </div>

                  <div className="ong-content">
                    <div className="ong-header">
                      <h3 className="ong-name">{ong.name}</h3>
                      <div className="ong-rating">
                        <Star size={14} fill="currentColor" />
                        <span>{ong.rating}</span>
                      </div>
                    </div>

                    <p className="ong-description">{ong.description}</p>

                    <div className="ong-location">
                      <MapPin size={14} />
                      <span>{ong.location}</span>
                    </div>

                    <div className="ong-causes">
                      {ong.causes.map((cause) => (
                        <div
                          key={cause}
                          variant="secondary"
                          className="cause-badge"
                        >
                          {cause}
                        </div>
                      ))}
                    </div>

                    <div className="ong-stats">
                      <div className="stat">
                        <Users size={16} />
                        <span>{ong.beneficiaries} beneficiados</span>
                      </div>
                      <div className="stat">
                        <Heart size={16} />
                        <span>{ong.totalDonations} arrecadados</span>
                      </div>
                    </div>

                    <div className="ong-actions">
                      <button variant="outline" className="ong-action-button">
                        Ver detalhes
                      </button>
                      <button className="ong-donate-button">
                        <Heart size={16} />
                        Doar agora
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredONGs.length === 0 && (
              <div className="no-results">
                <Heart size={48} />
                <h3>Nenhuma ONG encontrada</h3>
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
