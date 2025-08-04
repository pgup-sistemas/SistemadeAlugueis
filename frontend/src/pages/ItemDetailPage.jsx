import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Calendar } from '../components/ui/calendar';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { 
  getItemById, 
  getCategoryById, 
  getUserById, 
  getCurrentUser,
  mockContratos
} from '../data/mockData';
import { 
  ArrowLeft, 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar as CalendarIcon,
  Heart,
  Share2,
  Shield,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const ItemDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedDates, setSelectedDates] = useState({ from: null, to: null });
  const [observacoes, setObservacoes] = useState('');
  const [isReserving, setIsReserving] = useState(false);

  const item = getItemById(id);
  const category = getCategoryById(item?.categoria);
  const owner = getUserById(item?.usuarioId);
  const currentUser = getCurrentUser();

  if (!item) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Item não encontrado</h2>
          <Link to="/catalog">
            <Button>Voltar ao catálogo</Button>
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === item.fotos.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? item.fotos.length - 1 : prev - 1
    );
  };

  const calculateTotal = () => {
    if (selectedDates.from && selectedDates.to) {
      const diffTime = Math.abs(selectedDates.to - selectedDates.from);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      return diffDays * item.valorDiaria;
    }
    return 0;
  };

  const handleReservation = async () => {
    if (!currentUser) {
      toast({
        title: "Faça login",
        description: "Você precisa estar logado para fazer uma reserva",
        variant: "destructive"
      });
      navigate('/login');
      return;
    }

    if (!selectedDates.from || !selectedDates.to) {
      toast({
        title: "Selecione as datas",
        description: "Por favor, selecione a data de início e fim do aluguel",
        variant: "destructive"
      });
      return;
    }

    setIsReserving(true);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      const newContract = {
        id: Date.now().toString(),
        itemId: item.id,
        locadorId: item.usuarioId,
        locatarioId: currentUser.id,
        dataInicio: selectedDates.from ? selectedDates.from.toISOString().split('T')[0] : '',
        dataFim: selectedDates.to ? selectedDates.to.toISOString().split('T')[0] : '',
        valorTotal: calculateTotal(),
        status: 'pendente',
        observacoes: observacoes || 'Sem observações',
        createdAt: new Date().toISOString().split('T')[0]
      };

      mockContratos.push(newContract);

      toast({
        title: "Reserva solicitada!",
        description: "Sua solicitação foi enviada para o locador. Você receberá uma confirmação em breve."
      });

      navigate(`/dashboard/${currentUser.tipo}`);
    } catch (error) {
      toast({
        title: "Erro ao fazer reserva",
        description: "Ocorreu um erro. Tente novamente.",
        variant: "destructive"
      });
    } finally {
      setIsReserving(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'disponivel':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'alugado':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'reservado':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link 
            to="/catalog" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar ao catálogo
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card className="overflow-hidden">
              <div className="relative">
                <img
                  src={item.fotos[currentImageIndex]}
                  alt={item.nome}
                  className="w-full h-96 object-cover"
                />
                {item.fotos.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-opacity"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-opacity"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {item.fotos.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentImageIndex ? 'bg-white' : 'bg-white bg-opacity-50'
                      }`}
                    />
                  ))}
                </div>
              </div>
              
              {item.fotos.length > 1 && (
                <div className="p-4">
                  <div className="flex space-x-2 overflow-x-auto">
                    {item.fotos.map((foto, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                          index === currentImageIndex 
                            ? 'border-blue-500' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <img
                          src={foto}
                          alt={`${item.nome} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </Card>

            {/* Item Details */}
            <Card>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <Badge variant="secondary" className="mb-2">
                      {category?.nome}
                    </Badge>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                      {item.nome}
                    </h1>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                        4.8 (24 avaliações)
                      </div>
                      {item.endereco && (
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {item.endereco}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      R$ {item.valorDiaria}<span className="text-lg text-gray-600">/dia</span>
                    </div>
                    <Badge className={getStatusColor(item.status)}>
                      {item.status === 'disponivel' ? 'Disponível' : 
                       item.status === 'alugado' ? 'Alugado' : 'Reservado'}
                    </Badge>
                  </div>
                </div>

                <div className="flex space-x-4 mb-6">
                  <Button variant="outline" size="sm">
                    <Heart className="h-4 w-4 mr-2" />
                    Favoritar
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4 mr-2" />
                    Compartilhar
                  </Button>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Descrição</h3>
                    <p className="text-gray-700 leading-relaxed">
                      {item.descricao}
                    </p>
                  </div>

                  {item.caracteristicas && item.caracteristicas.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Características</h3>
                      <div className="flex flex-wrap gap-2">
                        {item.caracteristicas.map((caracteristica, index) => (
                          <Badge key={index} variant="outline">
                            {caracteristica}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Owner Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-5 w-5 mr-2 text-blue-600" />
                  Informações do Locador
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4">
                  <Avatar className="h-16 w-16">
                    <AvatarFallback className="bg-blue-100 text-blue-600 text-lg">
                      {owner?.nome?.split(' ').map(n => n[0]).join('') || 'L'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {owner?.nome}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                        4.9 (156 avaliações)
                      </div>
                      <span>Membro desde 2024</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mt-2">
                      <div className="flex items-center">
                        <Mail className="h-4 w-4 mr-1" />
                        {owner?.email}
                      </div>
                      {owner?.telefone && (
                        <div className="flex items-center">
                          <Phone className="h-4 w-4 mr-1" />
                          {owner.telefone}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Booking */}
          <div className="space-y-6">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CalendarIcon className="h-5 w-5 mr-2" />
                  Fazer Reserva
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {item.status !== 'disponivel' ? (
                  <div className="text-center py-4">
                    <p className="text-gray-600 mb-4">
                      Este item não está disponível no momento
                    </p>
                    <Badge variant="outline" className="text-red-600 border-red-200">
                      {item.status === 'alugado' ? 'Alugado' : 'Reservado'}
                    </Badge>
                  </div>
                ) : (
                  <>
                    <div>
                      <Label className="text-sm font-medium">Selecione as datas</Label>
                      <Calendar
                        mode="range"
                        selected={selectedDates}
                        onSelect={setSelectedDates}
                        disabled={(date) => date < new Date()}
                        className="rounded-md border mt-2"
                      />
                    </div>

                    <div>
                      <Label htmlFor="observacoes" className="text-sm font-medium">
                        Observações (opcional)
                      </Label>
                      <Textarea
                        id="observacoes"
                        placeholder="Alguma informação adicional sobre o aluguel..."
                        value={observacoes}
                        onChange={(e) => setObservacoes(e.target.value)}
                        className="mt-1"
                      />
                    </div>

                    {selectedDates.from && selectedDates.to && (
                      <div className="border-t pt-4">
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Período:</span>
                            <span>
                              {Math.ceil(Math.abs(selectedDates.to - selectedDates.from) / (1000 * 60 * 60 * 24)) + 1} dias
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Valor por dia:</span>
                            <span>R$ {item.valorDiaria}</span>
                          </div>
                          <div className="flex justify-between font-semibold text-lg">
                            <span>Total:</span>
                            <span>R$ {calculateTotal()}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    <Button 
                      onClick={handleReservation}
                      className="w-full"
                      disabled={!selectedDates.from || !selectedDates.to || isReserving}
                    >
                      {isReserving ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                          Processando...
                        </div>
                      ) : (
                        'Solicitar Reserva'
                      )}
                    </Button>

                    <p className="text-xs text-gray-500 text-center">
                      Ao solicitar a reserva, você concorda com nossos termos de uso
                    </p>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetailPage;