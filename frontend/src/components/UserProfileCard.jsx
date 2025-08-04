import React from 'react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';

const getUserTypeLabel = (tipo) => {
  switch (tipo) {
    case 'admin': return 'Administrador';
    case 'locador': return 'Locador';
    case 'locatario': return 'Locatário';
    default: return tipo;
  }
};

const getUserTypeColor = (tipo) => {
  switch (tipo) {
    case 'admin': return 'bg-purple-100 text-purple-800';
    case 'locador': return 'bg-blue-100 text-blue-800';
    case 'locatario': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getUserInitials = (nome) => {
  return nome ? nome.split(' ').map(n => n[0]).join('').toUpperCase() : 'U';
};

const UserProfileCard = ({ user, rightActions }) => {
  if (!user) return null;
  return (
    <div className="flex items-center space-x-6">
      <Avatar className="h-20 w-20">
        <AvatarFallback className="bg-blue-100 text-blue-600 text-2xl font-bold">
          {getUserInitials(user.nome)}
        </AvatarFallback>
      </Avatar>
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{user.nome}</h1>
        <div className="flex items-center space-x-3 mt-2">
          <Badge className={getUserTypeColor(user.tipo)}>{getUserTypeLabel(user.tipo)}</Badge>
          <span className="text-sm text-gray-500">
            Membro desde {user.createdAt ? new Date(user.createdAt).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }) : '-'}
          </span>
        </div>
      </div>
      {rightActions && <div className="ml-auto">{rightActions}</div>}
    </div>
  );
};

export default UserProfileCard;
