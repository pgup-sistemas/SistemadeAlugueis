import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { 
  mockUsers, 
  mockItems, 
  mockCategories, 
  mockContratos,
  getCurrentUser,
  getCategoryById,
  getUserById,
  getItemById
} from '../../data/mockData';
import { 
  Users, 
  Package, 
  FileText, 
  TrendingUp, 
  Plus,
  Edit,
  Trash2,
  MoreVertical
} from 'lucide-react';

const DashboardAdminPage = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const currentUser = getCurrentUser();

  const stats = [
    {
      title: 'Total de Usuários',
      value: mockUsers.length,
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'Itens Cadastrados',
      value: mockItems.length,
      icon: Package,
      color: 'text-green-600'
    },
    {
      title: 'Contratos Ativos',
      value: mockContratos.filter(c => c.status === 'ativo').length,
      icon: FileText,
      color: 'text-orange-600'
    },
    {
      title: 'Receita Total',
      value: `R$ ${mockContratos.reduce((sum, c) => sum + c.valorTotal, 0).toFixed(2)}`,
      icon: TrendingUp,
      color: 'text-purple-600'
    }
  ];

  const recentContracts = mockContratos.slice(0, 5).map(contrato => {
    const item = getItemById(contrato.itemId);
    const locador = getUserById(contrato.locadorId);
    const locatario = getUserById(contrato.locatarioId);
    return { ...contrato, item, locador, locatario };
  });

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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Painel Administrativo
          </h1>
          <p className="text-gray-600 mt-2">
            Bem-vindo, {currentUser?.nome}. Gerencie todo o sistema de aqui.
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
            <TabsTrigger value="users">Usuários</TabsTrigger>
            <TabsTrigger value="items">Itens</TabsTrigger>
            <TabsTrigger value="categories">Categorias</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Recent Contracts */}
            <Card>
              <CardHeader>
                <CardTitle>Contratos Recentes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentContracts.map((contrato) => (
                    <div key={contrato.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">
                          {contrato.item?.nome}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {contrato.locador?.nome} → {contrato.locatario?.nome}
                        </p>
                        <p className="text-xs text-gray-500">
                          {contrato.dataInicio} até {contrato.dataFim}
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(contrato.status)}>
                          {contrato.status}
                        </Badge>
                        <p className="text-sm font-medium text-gray-900 mt-1">
                          R$ {contrato.valorTotal}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Gerenciar Usuários</CardTitle>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Usuário
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{user.nome}</h4>
                        <p className="text-sm text-gray-600">{user.email}</p>
                        <p className="text-xs text-gray-500">
                          Cadastrado em: {user.createdAt}
                        </p>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Badge variant={user.tipo === 'admin' ? 'default' : 'secondary'}>
                          {user.tipo}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="items" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Gerenciar Itens</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockItems.map((item) => {
                    const category = getCategoryById(item.categoria);
                    const owner = getUserById(item.usuarioId);
                    return (
                      <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <img
                            src={item.fotos[0]}
                            alt={item.nome}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{item.nome}</h4>
                            <p className="text-sm text-gray-600">
                              Categoria: {category?.nome} | Locador: {owner?.nome}
                            </p>
                            <p className="text-sm text-blue-600">R$ {item.valorDiaria}/dia</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <Badge variant={item.status === 'disponivel' ? 'default' : 'secondary'}>
                            {item.status}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="categories" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Gerenciar Categorias</CardTitle>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Nova Categoria
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mockCategories.map((category) => (
                    <Card key={category.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-900">{category.nome}</h4>
                          <div className="flex space-x-1">
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{category.descricao}</p>
                        <Badge variant={category.ativo ? 'default' : 'secondary'}>
                          {category.ativo ? 'Ativa' : 'Inativa'}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DashboardAdminPage;