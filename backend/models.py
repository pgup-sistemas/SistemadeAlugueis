from pydantic import BaseModel, Field, EmailStr, validator
from typing import List, Optional
from datetime import datetime
from enum import Enum
import uuid

class UserType(str, Enum):
    ADMIN = "admin"
    LOCADOR = "locador"
    LOCATARIO = "locatario"

class ItemStatus(str, Enum):
    DISPONIVEL = "disponivel"
    ALUGADO = "alugado"
    RESERVADO = "reservado"

class ContractStatus(str, Enum):
    PENDENTE = "pendente"
    ATIVO = "ativo"
    CONCLUIDO = "concluido"
    CANCELADO = "cancelado"

# User Models
class UserCreate(BaseModel):
    nome: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    senha: str = Field(..., min_length=6)
    tipo: UserType
    telefone: str = Field(..., pattern=r'^\(\d{2}\)\s\d{5}-\d{4}$')
    cpf: str = Field(..., pattern=r'^\d{3}\.\d{3}\.\d{3}-\d{2}$')

class UserLogin(BaseModel):
    email: EmailStr
    senha: str

class UserUpdate(BaseModel):
    nome: Optional[str] = Field(None, min_length=2, max_length=100)
    telefone: Optional[str] = Field(None, pattern=r'^\(\d{2}\)\s\d{5}-\d{4}$')
    cpf: Optional[str] = Field(None, pattern=r'^\d{3}\.\d{3}\.\d{3}-\d{2}$')

class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    nome: str
    email: EmailStr
    senha_hash: str
    tipo: UserType
    telefone: str
    cpf: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class UserResponse(BaseModel):
    id: str
    nome: str
    email: EmailStr
    tipo: UserType
    telefone: str
    cpf: str
    created_at: datetime

# Category Models
class CategoryCreate(BaseModel):
    nome: str = Field(..., min_length=2, max_length=50)
    descricao: str = Field(..., max_length=200)
    icone: str = Field(..., max_length=50)

class CategoryUpdate(BaseModel):
    nome: Optional[str] = Field(None, min_length=2, max_length=50)
    descricao: Optional[str] = Field(None, max_length=200)
    icone: Optional[str] = Field(None, max_length=50)
    ativo: Optional[bool] = None

class Category(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    nome: str
    descricao: str
    icone: str
    ativo: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

# Item Models
class ItemCreate(BaseModel):
    nome: str = Field(..., min_length=2, max_length=100)
    categoria: str
    descricao: str = Field(..., min_length=10, max_length=1000)
    valor_diaria: float = Field(..., gt=0)
    caracteristicas: List[str] = Field(default=[])
    endereco: Optional[str] = None
    fotos: List[str] = Field(default=[], max_items=5, description="Até 5 imagens base64")

    @validator('fotos')
    def max_5_fotos(cls, v):
        if len(v) > 5:
            raise ValueError('Máximo de 5 imagens permitidas')
        return v

class ItemUpdate(BaseModel):
    nome: Optional[str] = Field(None, min_length=2, max_length=100)
    categoria: Optional[str] = None
    descricao: Optional[str] = Field(None, min_length=10, max_length=1000)
    valor_diaria: Optional[float] = Field(None, gt=0)
    caracteristicas: Optional[List[str]] = None
    endereco: Optional[str] = None
    status: Optional[ItemStatus] = None
    fotos: Optional[List[str]] = Field(default=None, max_items=5, description="Até 5 imagens base64")

    @validator('fotos')
    def max_5_fotos(cls, v):
        if v and len(v) > 5:
            raise ValueError('Máximo de 5 imagens permitidas')
        return v

class Item(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    nome: str
    categoria: str  # Category ID
    descricao: str
    valor_diaria: float
    status: ItemStatus = ItemStatus.DISPONIVEL
    usuario_id: str  # Owner ID
    fotos: List[str] = Field(default=[])
    caracteristicas: List[str] = Field(default=[])
    endereco: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

# Contract Models
class ContractCreate(BaseModel):
    item_id: str
    data_inicio: datetime
    data_fim: datetime
    observacoes: Optional[str] = None

    @validator('data_fim')
    def validate_dates(cls, v, values):
        if 'data_inicio' in values and v <= values['data_inicio']:
            raise ValueError('Data fim deve ser posterior à data início')
        return v

class ContractUpdate(BaseModel):
    status: ContractStatus
    observacoes: Optional[str] = None

class Contract(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    item_id: str
    locador_id: str
    locatario_id: str
    data_inicio: datetime
    data_fim: datetime
    valor_total: float
    status: ContractStatus = ContractStatus.PENDENTE
    observacoes: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

# Response Models
class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

class ItemWithDetails(Item):
    categoria_nome: Optional[str] = None
    usuario_nome: Optional[str] = None

class ContractWithDetails(Contract):
    item_nome: Optional[str] = None
    locador_nome: Optional[str] = None
    locatario_nome: Optional[str] = None