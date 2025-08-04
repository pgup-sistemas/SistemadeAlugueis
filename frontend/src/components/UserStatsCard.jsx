import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';

const UserStatsCard = ({ user }) => {
  if (!user) return null;
  return (
    <Card>
      <CardHeader>
        <CardTitle>Estatísticas da Conta</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {user.tipo === 'locador' ? '4' : '2'}
            </div>
            <div className="text-sm text-gray-600">
              {user.tipo === 'locador' ? 'Itens Cadastrados' : 'Aluguéis Realizados'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">4.8</div>
            <div className="text-sm text-gray-600">Avaliação Média</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {user.tipo === 'locador' ? 'R$ 2.375' : 'R$ 1.200'}
            </div>
            <div className="text-sm text-gray-600">
              {user.tipo === 'locador' ? 'Receita Total' : 'Total Gasto'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">12</div>
            <div className="text-sm text-gray-600">Transações</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default UserStatsCard;
