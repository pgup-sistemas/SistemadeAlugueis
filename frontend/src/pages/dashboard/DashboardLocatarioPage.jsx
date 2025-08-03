import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { 
  getCurrentUser,
  mockItems,
  mockContratos,
  getContractsByUser,
  getUserById,
  getItemById,
  getCategoryById
} from '../../data/mockData';
import { 
  Search,
  Calendar,
  Heart,
  Clock,
  CheckCircle,
  XCircle,
  Star,
  MapPin
} from 'lucide-react';

const DashboardLocatarioPage = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const currentUser = getCurrentUser();
  
  const userContracts = getContractsByUser(currentUser?.id || '', 'locatario');
  const contractsWithDetails = userContracts.map(contrato => {
    const item = getItemById(contrato.itemId);
    const locador = getUserById(contrato.locadorId);
    const category = getCategoryById(item?.categoria);
    return { ...contrato, item, locador, category };
  });

  const stats = [
    {
      title: 'Aluguéis Realizados',
      value: userContracts.length,
      icon: Calendar,
      color: 'text-blue-600'
    },
    {
      title: 'Contratos Ativos',
      value: userContracts.filter(c => c.status === 'ativo').length,
      icon: CheckCircle,
      color: 'text-green-600'
    },
    {
      title: 'Aguardando Aprovação',
      value: userContracts.filter(c => c.status === 'pendente').length,
      icon: Clock,
      color: 'text-yellow-600'
    },
    {
      title: 'Total Gasto',
      value: `R$ ${userContracts.reduce((sum, c) => sum + c.valorTotal, 0).toFixed(2)}`,
      icon: Star,
      color: 'text-purple-600'
    }
  ];

  const activeContracts = contractsWithDetails.filter(c => c.status === 'ativo');
  const pendingContracts = contractsWithDetails.filter(c => c.status === 'pendente');
  const completedContracts = contractsWithDetails.filter(c => c.status === 'concluido');
  const availableItems = mockItems.filter(item => item.status === 'disponivel').slice(0, 6);

  const getStatusColor = (status) => {
    switch (status) {
      case 'ativo':
        return 'bg-green-100 text-green-800';
      case 'pendente':
        return 'bg-yellow-100 text-yellow-800';
      case 'concluido':
        return 'bg-gray-100 text-gray-800';
      case 'cancelado':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Painel do Locatário
          </h1>
          <p className="text-gray-600 mt-2">
            Bem-vindo, {currentUser?.nome}. Gerencie seus aluguéis e encontre novos itens.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`p-3 rounded-lg bg-gray-50 ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="active">Ativos</TabsTrigger>
            <TabsTrigger value="pending">Pendentes</TabsTrigger>
            <TabsTrigger value="history">Histórico</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Active Rentals */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    Aluguéis Ativos
                    {activeContracts.length > 0 && (
                      <Badge>{activeContracts.length}</Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {activeContracts.length > 0 ? (
                      activeContracts.slice(0, 3).map((contrato) => (
                        <div key={contrato.id} className="flex items-center space-x-4 p-3 border rounded-lg">
                          <img
                            src={contrato.item?.fotos?.[0]}
                            alt={contrato.item?.nome}
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">
                              {contrato.item?.nome}
                            </h4>
                            <p className="text-sm text-gray-600">
                              Até {formatDate(contrato.dataFim)}
                            </p>
                          </div>
                          <Badge className={getStatusColor(contrato.status)}>
                            Ativo
                          </Badge>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-4">
                        <Calendar className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                        <p className="text-gray-600 text-sm">Nenhum aluguel ativo</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Recommendations */}
              <Card>
                <CardHeader>
                  <CardTitle>Itens Recomendados</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {availableItems.slice(0, 3).map((item) => {
                      const category = getCategoryById(item.categoria);
                      return (
                        <Link key={item.id} to={`/item/${item.id}`}>
                          <div className="flex items-center space-x-4 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                            <img
                              src={item.fotos[0]}
                              alt={item.nome}
                              className="w-12 h-12 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900">
                                {item.nome}
                              </h4>
                              <p className="text-sm text-gray-600">
                                {category?.nome} • R$ {item.valorDiaria}/dia
                              </p>
                            </div>
                            <Button size="sm" variant="outline">
                              Ver
                            </Button>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="mt-4">
                    <Link to="/catalog">
                      <Button variant="outline" className="w-full">
                        <Search className="h-4 w-4 mr-2" />
                        Explorar Mais Itens
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Stats */}
            {pendingContracts.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Solicitações Pendentes</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {pendingContracts.map((contrato) => (
                      <div key={contrato.id} className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Clock className="h-5 w-5 text-yellow-600" />
                          <div>
                            <p className="font-medium text-gray-900">
                              {contrato.item?.nome}
                            </p>
                            <p className="text-sm text-gray-600">
                              Aguardando aprovação do locador
                            </p>
                          </div>
                        </div>
                        <Badge className={getStatusColor('pendente')}>
                          Pendente
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="active" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Contratos Ativos ({activeContracts.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeContracts.length > 0 ? (
                    activeContracts.map((contrato) => (
                      <div key={contrato.id} className="p-4 border rounded-lg">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-4">
                            <img
                              src={contrato.item?.fotos?.[0]}
                              alt={contrato.item?.nome}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                            <div>
                              <h4 className="font-medium text-gray-900">
                                {contrato.item?.nome}
                              </h4>
                              <p className="text-sm text-gray-600">
                                {contrato.category?.nome}
                              </p>
                              <p className="text-sm text-gray-600">
                                Locador: {contrato.locador?.nome}
                              </p>
                            </div>
                          </div>
                          <Badge className={getStatusColor(contrato.status)}>
                            Ativo
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600">Início</p>
                            <p className="font-medium">{formatDate(contrato.dataInicio)}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Fim</p>
                            <p className="font-medium">{formatDate(contrato.dataFim)}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Valor Total</p>
                            <p className="font-medium text-green-600">R$ {contrato.valorTotal}</p>
                          </div>
                          <div>
                            <Link to={`/item/${contrato.item?.id}`}>
                              <Button size="sm" variant="outline" className="w-full">
                                Ver Item
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <CheckCircle className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-600">Nenhum contrato ativo no momento</p>
                      <Link to="/catalog">
                        <Button className="mt-4">
                          <Search className="h-4 w-4 mr-2" />
                          Encontrar Itens
                        </Button>
                      </Link>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pending" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Solicitações Pendentes ({pendingContracts.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingContracts.length > 0 ? (
                    pendingContracts.map((contrato) => (
                      <div key={contrato.id} className="p-4 border border-yellow-200 bg-yellow-50 rounded-lg">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-4">
                            <img
                              src={contrato.item?.fotos?.[0]}
                              alt={contrato.item?.nome}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                            <div>
                              <h4 className="font-medium text-gray-900">
                                {contrato.item?.nome}
                              </h4>
                              <p className="text-sm text-gray-600">
                                {contrato.category?.nome}
                              </p>
                              <p className="text-sm text-gray-600">
                                Locador: {contrato.locador?.nome}
                              </p>
                            </div>
                          </div>
                          <Badge className={getStatusColor(contrato.status)}>
                            Aguardando
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600">Período Solicitado</p>
                            <p className="font-medium">
                              {formatDate(contrato.dataInicio)} até {formatDate(contrato.dataFim)}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-600">Valor Total</p>
                            <p className="font-medium text-blue-600">R$ {contrato.valorTotal}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Solicitado em</p>
                            <p className="font-medium">{formatDate(contrato.createdAt)}</p>
                          </div>
                        </div>
                        
                        {contrato.observacoes && (
                          <div className="mt-3 p-2 bg-white rounded border">
                            <p className="text-sm">
                              <strong>Suas observações:</strong> {contrato.observacoes}
                            </p>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <Clock className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-600">Nenhuma solicitação pendente</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Histórico de Aluguéis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {userContracts.length > 0 ? (
                    userContracts.map((contrato) => {
                      const item = getItemById(contrato.itemId);
                      const locador = getUserById(contrato.locadorId);
                      const category = getCategoryById(item?.categoria);
                      
                      return (
                        <div key={contrato.id} className="p-4 border rounded-lg">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center space-x-4">
                              <img
                                src={item?.fotos?.[0]}
                                alt={item?.nome}
                                className="w-16 h-16 object-cover rounded-lg"
                              />
                              <div>
                                <h4 className="font-medium text-gray-900">
                                  {item?.nome}
                                </h4>
                                <p className="text-sm text-gray-600">
                                  {category?.nome}
                                </p>
                                <p className="text-sm text-gray-600">
                                  Locador: {locador?.nome}
                                </p>
                              </div>
                            </div>
                            <Badge className={getStatusColor(contrato.status)}>
                              {contrato.status === 'ativo' ? 'Ativo' :
                               contrato.status === 'pendente' ? 'Pendente' :
                               contrato.status === 'concluido' ? 'Concluído' : 'Cancelado'}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-gray-600">Período</p>
                              <p className="font-medium">
                                {formatDate(contrato.dataInicio)} - {formatDate(contrato.dataFim)}
                              </p>
                            </div>
                            <div>
                              <p className="text-gray-600">Valor Total</p>
                              <p className="font-medium text-blue-600">R$ {contrato.valorTotal}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Data da Solicitação</p>
                              <p className="font-medium">{formatDate(contrato.createdAt)}</p>
                            </div>
                            <div>
                              <Link to={`/item/${item?.id}`}>
                                <Button size="sm" variant="outline" className="w-full">
                                  Ver Item
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center py-12">
                      <Calendar className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-600 mb-4">Nenhum aluguel realizado ainda</p>
                      <Link to="/catalog">
                        <Button>
                          <Search className="h-4 w-4 mr-2" />
                          Explorar Catálogo
                        </Button>
                      </Link>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DashboardLocatarioPage;