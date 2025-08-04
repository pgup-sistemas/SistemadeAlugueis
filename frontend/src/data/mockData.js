// Mock data for the rental management system

export const mockUsers = [
  {
    id: "1",
    nome: "Admin Sistema",
    email: "admin@aivibecode.com",
    senha: "admin123",
    tipo: "admin",
    telefone: "(11) 99999-9999",
    cpf: "123.456.789-00",
    createdAt: "2024-01-15"
  },
  {
    id: "2", 
    nome: "Carlos Silva",
    email: "carlos@email.com",
    senha: "123456",
    tipo: "locador",
    telefone: "(11) 98888-8888",
    cpf: "987.654.321-00",
    createdAt: "2024-02-10"
  },
  {
    id: "3",
    nome: "Maria Santos",
    email: "maria@email.com", 
    senha: "123456",
    tipo: "locatario",
    telefone: "(11) 97777-7777",
    cpf: "456.789.123-00",
    createdAt: "2024-02-15"
  }
];

export const mockCategories = [
  {
    id: "1",
    nome: "Imóveis",
    descricao: "Casas, apartamentos, salas comerciais",
    icone: "building",
    ativo: true,
    createdAt: "2024-01-01"
  },
  {
    id: "2",
    nome: "Veículos",
    descricao: "Carros, motos, caminhões",
    icone: "car",
    ativo: true,
    createdAt: "2024-01-01"
  },
  {
    id: "3",
    nome: "Equipamentos",
    descricao: "Ferramentas, máquinas, equipamentos especializados",
    icone: "wrench",
    ativo: true,
    createdAt: "2024-01-01"
  },
  {
    id: "4",
    nome: "Eletrônicos",
    descricao: "Notebooks, projetores, equipamentos de som",
    icone: "laptop",
    ativo: true,
    createdAt: "2024-01-01"
  }
];

export const mockItems = [
  {
    id: "1",
    nome: "Apartamento 2 quartos - Centro",
    categoria: "1",
    descricao: "Apartamento mobiliado no centro da cidade, próximo ao metrô",
    valorDiaria: 150.00,
    status: "disponivel",
    usuarioId: "2",
    fotos: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560447090-3a5a4d9b2c63?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?w=800&h=600&fit=crop"
    ],
    caracteristicas: ["Mobiliado", "Wi-Fi", "Ar condicionado", "Garagem"],
    endereco: "Rua das Flores, 123 - Centro",
    createdAt: "2024-03-01"
  },
  {
    id: "2",
    nome: "Honda Civic 2020",
    categoria: "2", 
    descricao: "Carro sedan automático, ar condicionado, direção hidráulica",
    valorDiaria: 80.00,
    status: "disponivel",
    usuarioId: "2",
    fotos: [
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1546768292-fb12f6c92568?w=800&h=600&fit=crop"
    ],
    caracteristicas: ["Automático", "Ar condicionado", "Direção hidráulica", "4 portas"],
    createdAt: "2024-03-05"
  },
  {
    id: "3",
    nome: "Furadeira Profissional Bosch",
    categoria: "3",
    descricao: "Furadeira de impacto profissional com maleta e brocas",
    valorDiaria: 25.00,
    status: "alugado",
    usuarioId: "2", 
    fotos: [
      "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=800&h=600&fit=crop"
    ],
    caracteristicas: ["Impacto", "Maleta incluída", "Kit de brocas", "110V/220V"],
    createdAt: "2024-03-10"
  },
  {
    id: "4",
    nome: "Notebook Dell i7 16GB",
    categoria: "4",
    descricao: "Notebook para trabalho e apresentações, alta performance",
    valorDiaria: 45.00,
    status: "disponivel",
    usuarioId: "2",
    fotos: [
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop"
    ],
    caracteristicas: ["Intel i7", "16GB RAM", "SSD 512GB", "Tela 15.6''"],
    createdAt: "2024-03-12"
  }
];

export const mockContratos = [
  {
    id: "1",
    itemId: "3",
    locadorId: "2",
    locatarioId: "3",
    dataInicio: "2024-03-15",
    dataFim: "2024-03-20",
    valorTotal: 125.00,
    status: "ativo",
    observacoes: "Retirada às 9h, devolução às 18h",
    createdAt: "2024-03-14"
  },
  {
    id: "2",
    itemId: "1", 
    locadorId: "2",
    locatarioId: "3",
    dataInicio: "2024-04-01",
    dataFim: "2024-04-15", 
    valorTotal: 2250.00,
    status: "pendente",
    observacoes: "Aguardando confirmação do locador",
    createdAt: "2024-03-20"
  }
];

// Current user session (mocking authentication)
export let currentUser = null;

export const setCurrentUser = (user) => {
  currentUser = user;
  localStorage.setItem('currentUser', JSON.stringify(user));
};

export const getCurrentUser = () => {
  // Primeiro tenta pegar do backend real
  const user = localStorage.getItem('user');
  if (user) return JSON.parse(user);

  // Fallback para mock antigo (currentUser)
  if (typeof currentUser !== 'undefined' && currentUser) return currentUser;
  const stored = localStorage.getItem('currentUser');
  if (stored) {
    currentUser = JSON.parse(stored);
    return currentUser;
  }
  return null;
};

export const logout = () => {
  currentUser = null;
  localStorage.removeItem('currentUser');
};

// Helper functions
export const getUserById = (id) => mockUsers.find(user => user.id === id);
export const getCategoryById = (id) => mockCategories.find(cat => cat.id === id);
export const getItemById = (id) => mockItems.find(item => item.id === id);
export const getItemsByUser = (userId) => mockItems.filter(item => item.usuarioId === userId);
export const getContractsByUser = (userId, tipo) => {
  if (tipo === 'locador') {
    return mockContratos.filter(contrato => contrato.locadorId === userId);
  }
  return mockContratos.filter(contrato => contrato.locatarioId === userId);
};