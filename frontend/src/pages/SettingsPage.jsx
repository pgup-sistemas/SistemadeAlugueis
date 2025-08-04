import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import UserProfileCard from '../components/UserProfileCard';
import UserProfileForm from '../components/UserProfileForm';
import UserSecurityCard from '../components/UserSecurityCard';
import UserPreferencesCard from '../components/UserPreferencesCard';
import { Button } from '../components/ui/button';
import { getCurrentUser, setCurrentUser } from '../data/mockData'; // Remover após integração
import { getCurrentUser as fetchCurrentUser, updateCurrentUser } from '../services/userApi';
import { useToast } from '../hooks/use-toast';

const SettingsPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('account');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Obter token JWT do localStorage
  const token = localStorage.getItem('token');

  React.useEffect(() => {
    async function fetchUser() {
      try {
        const user = await fetchCurrentUser(token);
        setFormData(user);
      } catch (err) {
        setFormData(null);
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, [token]);

  if (loading) {
    return <div className="flex justify-center items-center h-96 text-lg">Carregando...</div>;
  }
  if (!formData) {
    return (
      <div className="flex justify-center items-center h-96">
        <Card className="max-w-md w-full p-6 text-center">
          <CardTitle>Você precisa estar logado para acessar as configurações.</CardTitle>
        </Card>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await updateCurrentUser(formData, token);
      setFormData(updated);
      setIsEditing(false);
      toast({ title: 'Configurações salvas!', description: 'Suas informações foram atualizadas.' });
    } catch (err) {
      toast({ title: 'Erro ao salvar', description: err?.response?.data?.detail || 'Erro inesperado ao atualizar usuário.', variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <UserProfileCard user={formData} rightActions={
        !isEditing ? (
          <Button type="button" onClick={() => setIsEditing(true)} variant="outline">Editar</Button>
        ) : (
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => { setIsEditing(false); }}>
              Cancelar
            </Button>
            <Button type="button" onClick={handleSave} disabled={saving}>{saving ? 'Salvando...' : 'Salvar'}</Button>
          </div>
        )
      } />
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full mt-8">
        <TabsList className="mb-4">
          <TabsTrigger value="account">Conta</TabsTrigger>
          <TabsTrigger value="security">Segurança</TabsTrigger>
          <TabsTrigger value="preferences">Preferências</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          <form className="space-y-6" onSubmit={e => { e.preventDefault(); handleSave(); }}>
            <UserProfileForm formData={formData} setFormData={setFormData} isEditing={isEditing} showCPF={false} />
          </form>
        </TabsContent>
        <TabsContent value="security">
          <UserSecurityCard />
        </TabsContent>
        <TabsContent value="preferences">
          <UserPreferencesCard />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SettingsPage;
