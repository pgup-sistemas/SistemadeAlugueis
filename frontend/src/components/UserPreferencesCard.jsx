import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Bell, Settings } from 'lucide-react';
import { Button } from './ui/button';

const UserPreferencesCard = () => (
  <>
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
            <Button variant="outline" size="sm" disabled>Ativado</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Lembretes de devolução</h4>
              <p className="text-sm text-gray-600">Seja lembrado antes do prazo</p>
            </div>
            <Button variant="outline" size="sm" disabled>Ativado</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Newsletter</h4>
              <p className="text-sm text-gray-600">Novidades e promoções</p>
            </div>
            <Button variant="outline" size="sm" disabled>Desativado</Button>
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
            <Button variant="outline" size="sm" disabled>Claro</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Idioma</h4>
              <p className="text-sm text-gray-600">Selecione seu idioma preferido</p>
            </div>
            <Button variant="outline" size="sm" disabled>Português</Button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Localização</h4>
              <p className="text-sm text-gray-600">Para buscar itens próximos</p>
            </div>
            <Button variant="outline" size="sm" disabled>São Paulo, SP</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  </>
);

export default UserPreferencesCard;
