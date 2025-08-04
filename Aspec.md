# 📄 Documento ASPec – AI Vibe Code

## 1. Nome do Projeto
AI Vibe Code – Sistema de Gestão de Aluguéis

---

## 2. Objetivo Geral
Desenvolver um sistema web para controle, gerenciamento e locação de imóveis, veículos, equipamentos e outros itens alugáveis. A aplicação deve conectar locadores e locatários com funcionalidades de cadastro, contratos, pagamentos e controle de disponibilidade.

---

## 3. Escopo Inicial (MVP)

### 3.1 Funcionalidades principais
- Cadastro de usuários (admin, locador, locatário)
- Login e autenticação
- Cadastro de itens para aluguel (tipo, descrição, fotos, valor, disponibilidade)
- Criação de contratos de aluguel
- Consulta e reserva de itens disponíveis
- Painel de gerenciamento para admin e locadores
- Visualização de aluguéis em andamento, futuros e encerrados

### 3.2 Entidades principais
- Usuário
- Item
- Categoria
- Contrato
- Pagamento (futuro)

---

## 4. Arquitetura

### 4.1 Tecnologias
- Back-end: Python 3.12+, Flask
- Front-end: HTML + Tailwind CSS
- Banco de dados: SQLite (desenvolvimento), PostgreSQL (produção)
- ORM: SQLAlchemy
- Autenticação: Flask-Login
- Formulários: Flask-WTF
- Templates: Jinja2
- Uploads: Flask-Uploads ou Flask-Images

---

## 5. Estrutura de Pastas

ai_vibe_code/
│
├── app/
│   ├── __init__.py
│   ├── models/
│   │   └── user.py
│   │   └── item.py
│   │   └── contract.py
│   ├── routes/
│   │   └── auth.py
│   │   └── dashboard.py
│   │   └── items.py
│   │   └── contracts.py
│   ├── forms/
│   │   └── login_form.py
│   │   └── register_form.py
│   ├── templates/
│   │   └── base.html
│   │   └── login.html
│   │   └── dashboard.html
│   ├── static/
│       └── css/
│           └── tailwind.css
│
├── migrations/
├── instance/
│   └── config.py
├── venv/
├── config.py
├── run.py
├── requirements.txt
└── README.md

---

## 6. Modelagem de Dados (resumo)

### 6.1 Usuário
- id
- nome
- email
- senha_hash
- tipo (admin, locador, locatário)

### 6.2 Item
- id
- nome
- categoria
- descricao
- valor_diaria
- status (disponível, reservado, alugado)
- usuario_id

### 6.3 Contrato
- id
- item_id
- locador_id
- locatario_id
- data_inicio
- data_fim
- valor_total
- status (ativo, concluído, cancelado)

---

## 7. Segurança
- Senhas criptografadas com Werkzeug
- CSRF protection via Flask-WTF
- Autorização por perfis de usuário

---

## 8. UI/UX
- Interface moderna com Tailwind CSS
- Responsivo para dispositivos móveis
- Layout separado por tipo de usuário
- Dashboard com tabelas, cards e filtros

---

## 9. Fluxo do Sistema

1. Usuário se registra e faz login
2. Locador cadastra item e define disponibilidade
3. Locatário navega pelo catálogo e reserva
4. Contrato é gerado automaticamente
5. Locador confirma e aluguel inicia
6. Sistema exibe histórico de locações por usuário

---

## 10. Roadmap Inicial

| Etapa | Descrição                            | Status      |
|-------|--------------------------------------|-------------|
| 1     | Estrutura base com Flask + Tailwind | Em andamento|
| 2     | Cadastro/Login de usuário            | A fazer     |
| 3     | Cadastro e listagem de itens         | A fazer     |
| 4     | Módulo de contratos                  | A fazer     |
| 5     | Painel de administração              | A fazer     |
| 6     | Filtros e busca                      | A fazer     |
| 7     | Relatórios e exportações             | A fazer     |

---

## 11. Observações Finais

- O sistema será expansível para incluir:
  - Pagamentos online (Pix, boleto, cartão)
  - Geolocal

