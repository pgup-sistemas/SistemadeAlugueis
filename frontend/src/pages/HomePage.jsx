import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockCategories, mockItems, getCategoryById } from '../data/mockData';
import { 
  Search, 
  Shield, 
  Clock, 
  Users, 
  Star,
  Building2,
  Car,
  Wrench,
  Laptop,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const HomePage = () => {
  const getIconForCategory = (iconName) => {
    const icons = {
      building: Building2,
      car: Car,
      wrench: Wrench,
      laptop: Laptop
    };
    const Icon = icons[iconName] || Building2;
    return <Icon className="h-8 w-8" />;
  };

  const featuredItems = mockItems.filter(item => item.status === 'disponivel').slice(0, 3);

  const features = [
    {
      icon: Search,
      title: "Busca Inteligente",
      description: "Encontre exatamente o que precisa com filtros avançados e busca por localização."
    },
    {
      icon: Shield,
      title: "Segurança Garantida", 
      description: "Contratos digitais, verificação de usuários e suporte dedicado para sua proteção."
    },
    {
      icon: Clock,
      title: "Disponibilidade 24/7",
      description: "Gerencie seus aluguéis a qualquer hora, com notificações em tempo real."
    },
    {
      icon: Users,
      title: "Comunidade Confiável",
      description: "Rede de locadores e locatários verificados com sistema de avaliações."
    }
  ];

  const stats = [
    { number: "1000+", label: "Itens Cadastrados" },
    { number: "500+", label: "Usuários Ativos" },
    { number: "2000+", label: "Aluguéis Realizados" },
    { number: "4.8", label: "Avaliação Média" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Alugue Qualquer Coisa,
              <span className="text-blue-600 block">Em Qualquer Lugar</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Conectamos locadores e locatários em uma plataforma segura e moderna. 
              De imóveis a equipamentos, encontre ou disponibilize tudo que você precisa.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/catalog">
                <Button size="lg" className="px-8 py-3 text-lg">
                  Explorar Catálogo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" size="lg" className="px-8 py-3 text-lg">
                  Começar a Alugar
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Categorias Principais
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore nossa ampla variedade de itens disponíveis para aluguel
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockCategories.map((category) => (
              <Link key={category.id} to={`/catalog?category=${category.id}`}>
                <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer border-0 bg-white">
                  <CardContent className="p-8 text-center">
                    <div className="text-blue-600 mb-4 flex justify-center">
                      {getIconForCategory(category.icone)}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {category.nome}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {category.descricao}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Items */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Itens em Destaque
            </h2>
            <p className="text-lg text-gray-600">
              Confira alguns dos itens mais populares da nossa plataforma
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredItems.map((item) => {
              const category = getCategoryById(item.categoria);
              return (
                <Link key={item.id} to={`/item/${item.id}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                    <div className="aspect-w-16 aspect-h-12 bg-gray-200">
                      <img
                        src={item.fotos[0]}
                        alt={item.nome}
                        className="w-full h-48 object-cover"
                      />
                    </div>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <Badge variant="secondary" className="text-xs">
                          {category?.nome}
                        </Badge>
                        <div className="text-lg font-bold text-blue-600">
                          R$ {item.valorDiaria}/dia
                        </div>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {item.nome}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-2">
                        {item.descricao}
                      </p>
                      <div className="flex items-center mt-4">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm text-gray-600 ml-1">4.8</span>
                        </div>
                        <Badge variant="outline" className="ml-auto text-green-600 border-green-200">
                          Disponível
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
          
          <div className="text-center mt-8">
            <Link to="/catalog">
              <Button variant="outline" size="lg">
                Ver Todos os Itens
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Por que escolher o AI Vibe?
            </h2>
            <p className="text-lg text-gray-600">
              A melhor experiência em aluguel de itens do Brasil
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Pronto para começar?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Cadastre-se gratuitamente e comece a alugar ou disponibilizar seus itens hoje mesmo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" variant="secondary" className="px-8 py-3 text-lg">
                Criar Conta Gratuita
              </Button>
            </Link>
            <Link to="/about">
              <Button size="lg" variant="outline" className="px-8 py-3 text-lg border-white text-white hover:bg-white hover:text-blue-600">
                Saiba Mais
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;