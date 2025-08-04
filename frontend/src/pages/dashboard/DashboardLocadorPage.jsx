import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
// import { getCurrentUser } from '../../data/mockData';
import { getItems, createItem, updateItem } from '../../services/itemApi';
import { getCurrentUser } from '../../data/mockData';
import { useCategories } from './useCategories';
import { useContracts } from './useContracts';
import { 
  Package,
  Plus,
  TrendingUp,
  Calendar,
  DollarSign,
  Edit,
  Eye,
  Upload,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';
import { useToast } from '../../hooks/use-toast';

const DashboardLocadorPage = () => {
  const [showEditItemModal, setShowEditItemModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddItemModal, setShowAddItemModal] = useState(false);
  const [newItem, setNewItem] = useState({
    nome: '',
    categoria: '',
    descricao: '',
    valorDiaria: '',
    caracteristicas: '',
    endereco: '',
    imagens: []
  });
  
  const currentUser = getCurrentUser();
  const { toast } = useToast();
  const [userItems, setUserItems] = useState([]);
  const [loadingItems, setLoadingItems] = useState(true);
  const { categories, loading: loadingCategories, error: errorCategories } = useCategories();

  // Carrega itens do backend ao montar
  React.useEffect(() => {
    async function fetchItems() {
      setLoadingItems(true);
      try {
        const token = localStorage.getItem('token');
        const items = await getItems(token);
        setUserItems(items.filter(i => i.usuario_id === currentUser.id));
      } catch (e) {
        toast({ title: 'Erro ao carregar itens', description: e.message, variant: 'destructive' });
      } finally {
        setLoadingItems(false);
      }
    }
    fetchItems();
  }, [toast]);

  const { contracts, loading: loadingContracts, error: errorContracts } = useContracts();
  // Filtra contratos do locador logado
  const userContracts = contracts.filter(c => c.locador_id === null); // Remove a referência a currentUser.id

  const stats = [
    {
      title: 'Itens Cadastrados',
      value: userItems.length,
      icon: Package,
      color: 'text-blue-600'
    },
    {
      title: 'Contratos Ativos',
      value: userContracts.filter(c => c.status === 'ativo').length,
      icon: Calendar,
      color: 'text-green-600'
    },
    {
      title: 'Receita Total',
      value: `R$ ${userContracts.reduce((sum, c) => sum + c.valorTotal, 0).toFixed(2)}`,
      icon: DollarSign,
      color: 'text-purple-600'
    },
    {
      title: 'Taxa de Ocupação',
      value: `${Math.round((userContracts.filter(c => c.status === 'ativo').length / Math.max(userItems.length, 1)) * 100)}%`,
      icon: TrendingUp,
      color: 'text-orange-600'
    }
  ];

  // contractsWithDetails: inclui nome do item e do locatário
  const contractsWithDetails = userContracts.map(contrato => {
    const item = userItems.find(i => i.id === contrato.item_id);
    // Para nome do locatário, seria ideal um hook de usuários, mas pode ser exibido apenas o id por enquanto
    return { ...contrato, item, locatarioNome: contrato.locatario_id };
  });

  const handleAddItem = async (e) => {
    e.preventDefault();
    const padraoSVG = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iODAiIGhlaWdodD0iODAiIHJ4PSIxNSIgZmlsbD0iI0ZGRkYiIHN0cm9rZT0iI0NDQyIgc3Ryb2tlLXdpZHRoPSIyIi8+PHBhdGggZD0iTTI1IDQ1QzI1IDM3LjI3MzEgMzEuMjczMSAzMSAyNSA0NUMxOC43MjY5IDMxIDI1IDM3LjI3MzEgMjUgNDVaIiBmaWxsPSIjQ0NDIi8+PGNpcmNsZSBjeD0iNDAiIGN5PSIzMiIgcj0iNyIgZmlsbD0iI0NDQyIvPjwvc3ZnPg==';
    const fotos = newItem.imagens.length > 0 ? newItem.imagens : [padraoSVG];
    const item = {
      nome: newItem.nome,
      categoria: newItem.categoria,
      descricao: newItem.descricao,
      valor_diaria: parseFloat(newItem.valorDiaria),
      fotos,
      caracteristicas: newItem.caracteristicas.split(',').map(c => c.trim()),
      endereco: newItem.endereco,
    };
    try {
      const token = localStorage.getItem('token');
      await createItem(item, token);
      toast({ title: 'Item cadastrado com sucesso!', description: 'Seu item já está disponível para aluguel.' });
      setShowAddItemModal(false);
      setNewItem({ nome: '', categoria: '', descricao: '', valorDiaria: '', caracteristicas: '', endereco: '', imagens: [] });
      // Recarrega itens
      const items = await getItems(token);
      setUserItems(items);
    } catch (e) {
      toast({ title: 'Erro ao cadastrar item', description: e.message, variant: 'destructive' });
    }
  };

  const handleContractAction = async (contractId, action) => {
    try {
      const token = localStorage.getItem('token');
      const status = action === 'approve' ? 'ativo' : 'cancelado';
      await import('../../services/contractApi').then(({ updateContract }) =>
        updateContract(contractId, { status }, token)
      );
      toast({
        title: status === 'ativo' ? 'Contrato aprovado!' : 'Contrato cancelado',
        description: status === 'ativo' ? 'O locatário foi notificado.' : 'O locatário foi informado sobre o cancelamento.'
      });
      // Recarrega contratos
      if (typeof window !== 'undefined') window.location.reload();
    } catch (e) {
      toast({ title: 'Erro ao atualizar contrato', description: e.message, variant: 'destructive' });
    }
  };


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

  const getItemStatusColor = (status) => {
    switch (status) {
      case 'disponivel':
        return 'bg-green-100 text-green-800';
      case 'alugado':
        return 'bg-red-100 text-red-800';
      case 'reservado':
        return 'bg-yellow-100 text-yellow-800';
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
            Painel do Locador
          </h1>
          <p className="text-gray-600 mt-2">
            Bem-vindo. Gerencie seus itens e aluguéis.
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
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="items">Meus Itens</TabsTrigger>
            <TabsTrigger value="contracts">Contratos</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Atividade Recente</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {contractsWithDetails.slice(0, 3).map((contrato) => (
                      <div key={contrato.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900">
                            {contrato.item?.nome}
                          </h4>
                          <p className="text-sm text-gray-600">
                            Solicitado por: {contrato.locatario?.nome}
                          </p>
                        </div>
                        <Badge className={getStatusColor(contrato.status)}>
                          {contrato.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Ações Rápidas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button 
                    onClick={() => setShowAddItemModal(true)}
                    className="w-full justify-start"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Cadastrar Novo Item
                  </Button>
                  <Link to="/catalog">
                    <Button variant="outline" className="w-full justify-start">
                      <Eye className="h-4 w-4 mr-2" />
                      Ver Catálogo Público
                    </Button>
                  </Link>
                  <Button variant="outline" className="w-full justify-start">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Relatórios
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="items" className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Meus Itens ({userItems.length})</CardTitle>
                <Button onClick={() => setShowAddItemModal(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Item
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {userItems.map((item) => {
                    const category = categories.find(c => c.id === item.categoria);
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
                              {category?.nome} | R$ {item.valorDiaria}/dia
                            </p>
                            <p className="text-xs text-gray-500">
                              Cadastrado em: {item.createdAt}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <Badge className={getItemStatusColor(item.status)}>
                            {item.status === 'disponivel' ? 'Disponível' : 
                             item.status === 'alugado' ? 'Alugado' : 'Reservado'}
                          </Badge>
                          <div className="flex space-x-1">
                            <Link to={`/item/${item.id}`}>
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                            </Link>
                            <Button variant="ghost" size="sm" onClick={() => {
                                 setEditItem(item);
                                 setShowEditItemModal(true);
                               }}>
                                 <Edit className="h-4 w-4" />
                               </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  
                  {userItems.length === 0 && (
                    <div className="text-center py-12">
                      <Package className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        Nenhum item cadastrado
                      </h3>
                      <p className="text-gray-600 mb-4">
                        Comece cadastrando seu primeiro item para aluguel
                      </p>
                      <Button onClick={() => setShowAddItemModal(true)}>
                        <Plus className="h-4 w-4 mr-2" />
                        Cadastrar Primeiro Item
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contracts" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Solicitações de Aluguel</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {loadingContracts && <div className="text-gray-500">Carregando contratos...</div>}
                  {errorContracts && <div className="text-red-500">Erro ao carregar contratos: {errorContracts}</div>}
                  {!loadingContracts && !errorContracts && contractsWithDetails.map((contrato) => (
                    <div key={contrato.id} className="p-4 border rounded-lg mb-3">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">
                            {contrato.item?.nome}
                          </h4>
                          <p className="text-sm text-gray-600">
                            Solicitado por: {contrato.locatarioNome}
                          </p>
                          <p className="text-sm text-gray-600">
                            Período: {contrato.data_inicio} até {contrato.data_fim}
                          </p>
                          <p className="text-sm font-medium text-green-600">
                            Valor Total: R$ {contrato.valor_total}
                          </p>
                        </div>
                        <Badge className={getStatusColor(contrato.status)}>
                          {contrato.status}
                        </Badge>
                      </div>
                      {contrato.observacoes && (
                        <div className="mb-3">
                          <p className="text-sm text-gray-600">
                            <strong>Observações:</strong> {contrato.observacoes}
                          </p>
                        </div>
                      )}
                      {contrato.status === 'pendente' && (
                        <div className="flex space-x-2">
                          <Button 
                            size="sm"
                            onClick={() => handleContractAction(contrato.id, 'approve')}
                          >
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Aprovar
                          </Button>
                          <Button 
                            variant="destructive"
                            size="sm"
                            onClick={() => handleContractAction(contrato.id, 'cancel')}
                          >
                            <XCircle className="h-4 w-4 mr-1" />
                            Recusar
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                  
                  {contractsWithDetails.length === 0 && (
                    <div className="text-center py-8">
                      <Clock className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-600">Nenhuma solicitação de aluguel ainda</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Item Modal */}
        {showAddItemModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-2xl m-4">
              <CardHeader>
                <CardTitle>Cadastrar Novo Item</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddItem} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="nome">Nome do Item</Label>
                      <Input
                        id="nome"
                        value={newItem.nome}
                        onChange={(e) => setNewItem({...newItem, nome: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="categoria">Categoria</Label>
                      <Select 
                        value={newItem.categoria} 
                        onValueChange={(value) => setNewItem({...newItem, categoria: value})}
                        disabled={loadingCategories || !!errorCategories}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder={loadingCategories ? "Carregando..." : errorCategories ? "Erro ao carregar" : "Selecione uma categoria"} />
                        </SelectTrigger>
                        <SelectContent>
                          {loadingCategories && <div className="p-2 text-sm text-gray-500">Carregando...</div>}
                          {errorCategories && <div className="p-2 text-sm text-red-500">Erro ao carregar categorias</div>}
                          {!loadingCategories && !errorCategories && categories.map(category => (
                            <SelectItem key={category.id} value={category.id}>
                              {category.nome}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="descricao">Descrição</Label>
                    <Textarea
                      id="descricao"
                      value={newItem.descricao}
                      onChange={(e) => setNewItem({...newItem, descricao: e.target.value})}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="valorDiaria">Valor por Dia (R$)</Label>
                      <Input
                        id="valorDiaria"
                        type="number"
                        step="0.01"
                        value={newItem.valorDiaria}
                        onChange={(e) => setNewItem({...newItem, valorDiaria: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="endereco">Localização</Label>
                      <Input
                        id="endereco"
                        value={newItem.endereco}
                        onChange={(e) => setNewItem({...newItem, endereco: e.target.value})}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="caracteristicas">Características (separadas por vírgula)</Label>
                    <Input
                      id="caracteristicas"
                      value={newItem.caracteristicas}
                      onChange={(e) => setNewItem({...newItem, caracteristicas: e.target.value})}
                      placeholder="Ex: Novo, Garantia, Entrega inclusa"
                    />
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button 
                      type="button" 
                      variant="outline"
                      onClick={() => setShowAddItemModal(false)}
                    >
                      Cancelar
                    </Button>
                    <Button type="submit">
                      Cadastrar Item
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
      {/* Modal de edição de item */}
      {showEditItemModal && editItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl m-4">
            {/* Salvar edição */}
            <form className="space-y-4" onSubmit={async (e) => {
              e.preventDefault();
              setSavingEdit(true);
              try {
                const token = localStorage.getItem('token');
                const body = {
                  nome: editItem.nome,
                  categoria: editItem.categoria,
                  descricao: editItem.descricao,
                  valor_diaria: parseFloat(editItem.valorDiaria),
                  fotos: editItem.fotos,
                  caracteristicas: editItem.caracteristicas,
                  endereco: editItem.endereco,
                  status: editItem.status,
                };
                await updateItem(editItem.id, body, token);
                toast({ title: 'Item atualizado!', description: 'Alterações salvas.' });
                setShowEditItemModal(false);
              } catch (e) {
                toast({ title: 'Erro ao atualizar item', description: e.message, variant: 'destructive' });
              } finally {
                setSavingEdit(false);
              }
            }}>
              <CardHeader>
                <CardTitle>Editar Item</CardTitle>
              </CardHeader>
              <CardContent>
  <>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <Label htmlFor="edit-nome">Nome do Item</Label>
        <Input id="edit-nome" value={editItem.nome} onChange={e => setEditItem({...editItem, nome: e.target.value})} required />
      </div>
      <div>
        <Label htmlFor="edit-categoria">Categoria</Label>
        <Select value={editItem.categoria} onValueChange={value => setEditItem({...editItem, categoria: value})} disabled={loadingCategories || !!errorCategories}>
          <SelectTrigger>
            <SelectValue placeholder={loadingCategories ? "Carregando..." : errorCategories ? "Erro ao carregar" : "Selecione uma categoria"} />
          </SelectTrigger>
          <SelectContent>
            {loadingCategories && <div className="p-2 text-sm text-gray-500">Carregando...</div>}
            {errorCategories && <div className="p-2 text-sm text-red-500">Erro ao carregar categorias</div>}
            {!loadingCategories && !errorCategories && categories.map(category => (
              <SelectItem key={category.id} value={category.id}>{category.nome}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
    <div>
      <Label htmlFor="edit-descricao">Descrição</Label>
      <Textarea id="edit-descricao" value={editItem.descricao} onChange={e => setEditItem({...editItem, descricao: e.target.value})} required />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <Label htmlFor="edit-valorDiaria">Valor por Dia (R$)</Label>
        <Input id="edit-valorDiaria" type="number" step="0.01" value={editItem.valorDiaria} onChange={e => setEditItem({...editItem, valorDiaria: e.target.value})} required />
      </div>
      <div>
        <Label htmlFor="edit-endereco">Localização</Label>
        <Input id="edit-endereco" value={editItem.endereco} onChange={e => setEditItem({...editItem, endereco: e.target.value})} />
      </div>
    </div>
    <div>
      <Label htmlFor="edit-caracteristicas">Características (separadas por vírgula)</Label>
      <Input id="edit-caracteristicas" value={editItem.caracteristicas} onChange={e => setEditItem({...editItem, caracteristicas: e.target.value})} placeholder="Ex: Novo, Garantia, Entrega inclusa" />
    </div>
    <div>
      <Label htmlFor="edit-imagens">Fotos do Produto (até 5)</Label>
      <Input id="edit-imagens" type="file" accept="image/*" multiple onChange={async (e) => {
        const files = Array.from(e.target.files).slice(0,5);
        const readers = files.map(file => {
          return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(file);
          });
        });
        const imagens = await Promise.all(readers);
        setEditItem(prev => ({ ...prev, fotos: imagens.length > 0 ? imagens : prev.fotos }));
      }} />
      <div className="flex flex-wrap gap-2 mt-2">
        {editItem.fotos && editItem.fotos.map((img, idx) => (
          <img key={idx} src={img} alt={`Preview ${idx+1}`} className="w-16 h-16 object-cover rounded" />
        ))}
        {editItem.fotos && editItem.fotos.length >= 5 && (
          <span className="text-xs text-red-500">Limite de 5 imagens atingido</span>
        )}
      </div>
    </div>
    <div className="flex justify-end space-x-2">
      <Button type="button" variant="outline" onClick={() => { setShowEditItemModal(false); setEditItem(null); }}>Cancelar</Button>
      <Button type="submit">Salvar Alterações</Button>
    </div>
  </>
</CardContent>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
};

export default DashboardLocadorPage;