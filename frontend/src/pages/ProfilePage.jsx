import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { getCurrentUser, setCurrentUser } from '../data/mockData';
import { 
  User, 
  Mail, 
  Phone, 
  CreditCard, 
  Shield, 
  Settings, 
  Bell,
  Lock,
  Edit,
  Save,
  X
} from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(getCurrentUser() || {});
  const { toast } = useToast();

  const currentUser = getCurrentUser();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const formatCPF = (value) => {
    const cleaned = value.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{3})(\d{2})$/);
    if (match) {
      return `${match[1]}.${match[2]}.${match[3]}-${match[4]}`;
    }
    return value;
  };

  const formatPhone = (value) => {
    const cleaned = value.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{2})(\d{5})(\d{4})$/);
    if (match) {
      return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return value;
  };

  const handleCPFChange = (e) => {
    const formatted = formatCPF(e.target.value);
    setFormData({ ...formData, cpf: formatted });
  };

  const handlePhoneChange = (e) => {
    const formatted = formatPhone(e.target.value);
    setFormData({ ...formData, telefone: formatted });
  };

  const handleSave = () => {
    setCurrentUser(formData);
    setIsEditing(false);
    toast({
      title: "Perfil atualizado!",
      description: "Suas informações foram salvas com sucesso."
    });
  };

  const handleCancel = () => {
    setFormData(getCurrentUser() || {});
    setIsEditing(false);
  };

  const getUserTypeLabel = (tipo) => {
    switch (tipo) {
      case 'admin':
        return 'Administrador';
      case 'locador':
        return 'Locador';
      case 'locatario':
        return 'Locatário';
      default:
        return tipo;
    }
  };

  const getUserTypeColor = (tipo) => {
    switch (tipo) {
      case 'admin':
        return 'bg-purple-100 text-purple-800';
      case 'locador':
        return 'bg-blue-100 text-blue-800';
      case 'locatario':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getUserInitials = (nome) => {
    return nome ? nome.split(' ').map(n => n[0]).join('').toUpperCase() : 'U';
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Usuário não encontrado</h2>
          <Button onClick={() => window.history.back()}>Voltar</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
            <div className="flex items-center space-x-6">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="bg-blue-100 text-blue-600 text-2xl font-bold">
                  {getUserInitials(currentUser.nome)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {currentUser.nome}
                </h1>
                <div className="flex items-center space-x-3 mt-2">
                  <Badge className={getUserTypeColor(currentUser.tipo)}>
                    {getUserTypeLabel(currentUser.tipo)}
                  </Badge>
                  <span className="text-sm text-gray-500">
                    Membro desde {new Date(currentUser.createdAt).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>
            
            {!isEditing && (
              <Button onClick={() => setIsEditing(true)} className="mt-4 sm:mt-0">
                <Edit className="h-4 w-4 mr-2" />
                Editar Perfil
              </Button>
            )}
          </div>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profile">Perfil</TabsTrigger>
            <TabsTrigger value="security">Segurança</TabsTrigger>
            <TabsTrigger value="preferences">Preferências</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Informações Pessoais</CardTitle>
                {isEditing && (
                  <div className="flex space-x-2">
                    <Button size="sm" onClick={handleSave}>
                      <Save className="h-4 w-4 mr-1" />
                      Salvar
                    </Button>
                    <Button size="sm" variant="outline" onClick={handleCancel}>
                      <X className="h-4 w-4 mr-1" />
                      Cancelar
                    </Button>
                  </div>
                )}
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="nome">Nome Completo</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="nome"
                        name="nome"
                        value={formData.nome || ''}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email || ''}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="telefone">Telefone</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="telefone"
                        name="telefone"
                        value={formData.telefone || ''}
                        onChange={handlePhoneChange}
                        disabled={!isEditing}
                        className="pl-10"
                        maxLength={15}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cpf">CPF</Label>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="cpf"
                        name="cpf"
                        value={formData.cpf || ''}
                        onChange={handleCPFChange}
                        disabled={!isEditing}
                        className="pl-10"
                        maxLength={14}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t">
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Shield className="h-4 w-4 mr-1 text-green-500" />
                      <span>Perfil verificado</span>
                    </div>
                    <div>
                      <span>Última atualização: {new Date().toLocaleDateString('pt-BR')}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Account Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Estatísticas da Conta</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {currentUser.tipo === 'locador' ? '4' : '2'}
                    </div>
                    <div className="text-sm text-gray-600">
                      {currentUser.tipo === 'locador' ? 'Itens Cadastrados' : 'Aluguéis Realizados'}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">4.8</div>
                    <div className="text-sm text-gray-600">Avaliação Média</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      {currentUser.tipo === 'locador' ? 'R$ 2.375' : 'R$ 1.200'}
                    </div>
                    <div className="text-sm text-gray-600">
                      {currentUser.tipo === 'locador' ? 'Receita Total' : 'Total Gasto'}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">12</div>
                    <div className="text-sm text-gray-600">Transações</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Lock className="h-5 w-5 mr-2" />
                  Segurança da Conta
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">Senha</h4>
                      <p className="text-sm text-gray-600">Última alteração há 30 dias</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Alterar Senha
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">Autenticação de Dois Fatores</h4>
                      <p className="text-sm text-gray-600">Adicione uma camada extra de segurança</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Configurar
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">Sessões Ativas</h4>
                      <p className="text-sm text-gray-600">Gerencie dispositivos conectados</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Gerenciar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Atividade Recente</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-3 border rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Login realizado</p>
                      <p className="text-xs text-gray-600">Hoje às 14:30</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-3 border rounded-lg">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Perfil atualizado</p>
                      <p className="text-xs text-gray-600">Ontem às 16:45</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preferences" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="h-5 w-5 mr-2" />
                  Notificações
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Novos aluguéis</h4>
                      <p className="text-sm text-gray-600">Receba notificações sobre novos pedidos</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Ativado
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Lembretes de devolução</h4>
                      <p className="text-sm text-gray-600">Seja lembrado antes do prazo</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Ativado
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Newsletter</h4>
                      <p className="text-sm text-gray-600">Novidades e promoções</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Desativado
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="h-5 w-5 mr-2" />
                  Configurações Gerais
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Tema</h4>
                      <p className="text-sm text-gray-600">Escolha entre claro e escuro</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Claro
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Idioma</h4>
                      <p className="text-sm text-gray-600">Selecione seu idioma preferido</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Português
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">Localização</h4>
                      <p className="text-sm text-gray-600">Para buscar itens próximos</p>
                    </div>
                    <Button variant="outline" size="sm">
                      São Paulo, SP
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ProfilePage;