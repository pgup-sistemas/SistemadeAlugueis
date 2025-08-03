# Contratos de API - Sistema de Gestão de Aluguéis

## 1. ENDPOINTS DE AUTENTICAÇÃO

### POST /api/auth/register
```json
{
  "nome": "string",
  "email": "string", 
  "senha": "string",
  "tipo": "admin|locador|locatario",
  "telefone": "string",
  "cpf": "string"
}
```

### POST /api/auth/login
```json
{
  "email": "string",
  "senha": "string"
}
```
**Response:** JWT token + user data

## 2. ENDPOINTS DE USUÁRIOS

### GET /api/users/me
**Auth Required**
**Response:** Current user data

### PUT /api/users/me
**Auth Required**
Update user profile

## 3. ENDPOINTS DE CATEGORIAS

### GET /api/categories
List all active categories

### POST /api/categories
**Auth Required (Admin)**
Create new category

### PUT /api/categories/{id}
**Auth Required (Admin)**
Update category

## 4. ENDPOINTS DE ITENS

### GET /api/items
List items with filters (category, status, search, price)

### GET /api/items/{id}
Get item details

### POST /api/items
**Auth Required (Locador/Admin)**
Create new item with multiple photos

### PUT /api/items/{id}
**Auth Required (Owner/Admin)**
Update item

### DELETE /api/items/{id}
**Auth Required (Owner/Admin)**
Delete item

### GET /api/items/user/{userId}
Get items by user (for dashboard)

## 5. ENDPOINTS DE CONTRATOS

### GET /api/contracts
**Auth Required**
Get contracts by user (filtered by role)

### POST /api/contracts
**Auth Required (Locatario)**
Create rental request

### PUT /api/contracts/{id}
**Auth Required (Locador/Admin)**
Update contract status (approve/cancel)

### GET /api/contracts/{id}
**Auth Required**
Get contract details

## 6. ENDPOINTS DE UPLOAD

### POST /api/upload/images
**Auth Required**
Upload multiple images for items
**Response:** Array of image URLs

---

## DADOS MOCK A SEREM SUBSTITUÍDOS

### mockData.js - currentUser
- **Substituir por:** JWT authentication com localStorage
- **Localização:** `/frontend/src/data/mockData.js`

### mockUsers
- **Substituir por:** API calls para `/api/users`
- **Onde:** Login, Register, Dashboard Admin

### mockCategories  
- **Substituir por:** API calls para `/api/categories`
- **Onde:** HomePage, CatalogPage, Dashboard Admin

### mockItems
- **Substituir por:** API calls para `/api/items`
- **Onde:** HomePage, CatalogPage, ItemDetailPage, Dashboards

### mockContratos
- **Substituir por:** API calls para `/api/contracts`  
- **Onde:** All Dashboard pages, ItemDetailPage

---

## IMPLEMENTAÇÃO BACKEND

### Models (MongoDB)
1. **User**: id, nome, email, senhaHash, tipo, telefone, cpf, createdAt
2. **Category**: id, nome, descricao, icone, ativo, createdAt
3. **Item**: id, nome, categoria, descricao, valorDiaria, status, usuarioId, fotos[], caracteristicas[], endereco, createdAt
4. **Contract**: id, itemId, locadorId, locatarioId, dataInicio, dataFim, valorTotal, status, observacoes, createdAt

### Security
- JWT authentication
- Password hashing (bcrypt)
- Route protection middleware
- Input validation (Pydantic)
- CORS configuration

### File Upload
- Multiple image upload
- File validation (type, size)
- Store in persistent location
- Return public URLs

---

## INTEGRAÇÃO FRONTEND-BACKEND

### Authentication Context
Replace mock authentication with:
- JWT token storage
- Auth context provider
- Automatic token refresh
- Protected routes with real auth

### API Service Layer
Create `/frontend/src/services/api.js`:
- Axios configuration
- Token handling
- Error handling
- Base URL from environment

### Data Fetching
Replace mock data imports with:
- React Query/SWR for caching
- Loading states
- Error states  
- Optimistic updates

### Form Handling
Update forms to:
- Submit to real endpoints
- Handle validation errors
- Show loading states
- Success/error feedback

---

## TESTING STRATEGY

### Backend Testing
1. User registration/login flow
2. CRUD operations for all entities
3. File upload functionality
4. Authorization middleware
5. Data validation

### Frontend Integration
1. Authentication flow
2. Data fetching/caching
3. Form submissions
4. Error handling
5. Loading states

### End-to-End Testing
1. Complete user journey (register → login → create item → rent)
2. Admin functionality
3. Locador dashboard operations
4. Locatario rental process
5. Mobile responsiveness