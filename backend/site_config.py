from pydantic import BaseModel, Field, EmailStr, HttpUrl
from typing import Optional

class SiteConfigModel(BaseModel):
    nome_empresa: str = Field(..., min_length=2, max_length=100, example="AI Vibe")
    descricao: str = Field(..., max_length=300, example="Conectando locadores e locatários através de uma plataforma moderna e segura para aluguel de imóveis, veículos, equipamentos e muito mais.")
    email: EmailStr = Field(..., example="contato@aivibecode.com")
    telefone: str = Field(..., example="(11) 9999-9999")
    endereco: str = Field(..., example="São Paulo, SP, Brasil")
    facebook: Optional[HttpUrl] = None
    twitter: Optional[HttpUrl] = None
    instagram: Optional[HttpUrl] = None
    linkedin: Optional[HttpUrl] = None
    copyright: str = Field(..., example="© 2024 AI Vibe Code. Todos os direitos reservados.")
