import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import UserProfileCard from '../components/UserProfileCard';
import UserStatsCard from '../components/UserStatsCard';
import UserSecurityCard from '../components/UserSecurityCard';
import UserPreferencesCard from '../components/UserPreferencesCard';
import { Button } from '../components/ui/button';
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
  const currentUser = getCurrentUser();

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Usuário não encontrado</h2>
        </div>
      </div>
    );
  }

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
        <UserProfileCard user={currentUser} rightActions={
          <Button variant="outline" onClick={() => window.location.href = '/settings'}>
            Editar Perfil
          </Button>
        } />
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6 mt-8">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profile">Perfil</TabsTrigger>
            <TabsTrigger value="security">Segurança</TabsTrigger>
            <TabsTrigger value="preferences">Preferências</TabsTrigger>
          </TabsList>
          <TabsContent value="profile" className="space-y-6">
            <UserStatsCard user={currentUser} />
          </TabsContent>
          <TabsContent value="security" className="space-y-6">
            <UserSecurityCard />
          </TabsContent>
          <TabsContent value="preferences" className="space-y-6">
            <UserPreferencesCard />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ProfilePage;