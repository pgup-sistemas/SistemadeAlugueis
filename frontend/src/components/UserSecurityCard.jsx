import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Lock } from 'lucide-react';
import { Button } from './ui/button';

const UserSecurityCard = () => (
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
          <Button variant="outline" size="sm" disabled>Alterar Senha</Button>
        </div>
        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <h4 className="font-medium text-gray-900">Autenticação de Dois Fatores</h4>
            <p className="text-sm text-gray-600">Adicione uma camada extra de segurança</p>
          </div>
          <Button variant="outline" size="sm" disabled>Configurar</Button>
        </div>
        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <h4 className="font-medium text-gray-900">Sessões Ativas</h4>
            <p className="text-sm text-gray-600">Gerencie dispositivos conectados</p>
          </div>
          <Button variant="outline" size="sm" disabled>Gerenciar</Button>
        </div>
      </div>
    </CardContent>
  </Card>
);

export default UserSecurityCard;
